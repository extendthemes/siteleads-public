export const DATA_DISPLAY_ON_SCROLL = 'data-display-on-scroll';
export const DATA_INITIAL_DELAY = 'data-initial-delay';
export const SITELEADS_TRIGGERED_WIDGETS_DATA =
	'siteleads_triggered_widgets_data';

export const ajaxPromise = (args) => {
	return new Promise((resolve, reject) => {
		jQuery.ajax({
			...args,
			success(data) {
				resolve(data);
			},
			error(error) {
				console.error('Error fetching data:', error);
				reject(error);
			},
		});
	});
};

export const getScrollPercent = () => {
	const scrollTop = window.scrollY || document.documentElement.scrollTop;
	const docHeight =
		document.documentElement.scrollHeight -
		document.documentElement.clientHeight;
	return (scrollTop / docHeight) * 100;
};

export const isPreviewMode = () => {
	const urlParams = new URLSearchParams(window.location.search);
	const previewUrl = urlParams.get('siteleads-preview');
	const livePreviewUrl = urlParams.get('siteleads-live-preview');

	return previewUrl === 'true' || livePreviewUrl === 'true';
};

export const isSimplePreviewMode = () => {
	const urlParams = new URLSearchParams(window.location.search);
	const previewUrl = urlParams.get('siteleads-preview');

	return previewUrl === 'true';
};

export const isLivePreviewMode = () => {
	const urlParams = new URLSearchParams(window.location.search);
	const livePreviewUrl = urlParams.get('siteleads-live-preview');

	return livePreviewUrl === 'true';
};

export const generateUniqueId = () => {
	if (window.crypto && window.crypto.randomUUID) {
		return crypto.randomUUID();
	}

	const uuid = new Array(36);
	for (let i = 0; i < 36; i++) {
		uuid[i] = Math.floor(Math.random() * 16);
	}
	uuid[14] = 4;
	uuid[19] = uuid[19] &= ~(1 << 2);
	uuid[19] = uuid[19] |= 1 << 3;
	uuid[8] = uuid[13] = uuid[18] = uuid[23] = '-';
	return uuid.map((x) => x.toString(16)).join('');
};

export const getBrowserLocation = async (options = {}) => {
	return new Promise((resolve, reject) => {
		if (!navigator.geolocation) {
			resolve(null);
			return;
		}

		navigator.geolocation.getCurrentPosition(
			(position) => {
				const location = {
					lastUpdate: 0,
					long: position.coords.longitude,
					lat: position.coords.latitude,
				};
				resolve(location);
			},
			(error) => {
				console.error('Error getting location:', error);
				resolve(null);
			},
			{
				enableHighAccuracy: true,
				timeout: 30000,
				maximumAge: 0,
			}
		);
	});
};

export const getIConvertLocation = async (options = {}) => {
	try {
		const response = await fetch('https://geo.siteleads.ai/');
		const data = await response.json();

		const location = {
			lastUpdate: Date.now(),
			long: data?.longitude * 1,
			lat: data?.latitude * 1,
		};
		return location;
	} catch (error) {
		return null;
	}
};

export const getServiceLocation = async (service, options = {}) => {
	const storedLocation = window.localStorage.getItem(
		`siteleads_user_location_${service}`
	);
	if (storedLocation) {
		const locationData = JSON.parse(storedLocation);
		const now = Date.now();
		const cacheDuration = 24 * 60 * 60 * 1000; // 24 hours

		if (now - locationData.lastUpdate < cacheDuration) {
			return locationData;
		}
	}

	let response = null;

	switch (service) {
		case 'siteleads':
			response = await getIConvertLocation(options);
			break;
		case 'browser':
			response = await getBrowserLocation(options);
			break;
		default:
			response = null;
	}

	window.localStorage.setItem(
		'siteleads_user_location',
		JSON.stringify(response)
	);

	return response;
};

export const isLocationInBoundingBox = (location, boundingBox) => {
	const [southLat, northLat, westLng, eastLng] = boundingBox;
	const { lat, long } = location;

	return (
		lat >= southLat && lat <= northLat && long >= westLng && long <= eastLng
	);
};

const latitudeKMPerDegree = 111.32; // km
const longitudeKMPerDegree = 111.32; // km
const delta = 5; // km
const deltaLatInDegrees = delta / latitudeKMPerDegree;
const deltaLongInDegrees = delta / longitudeKMPerDegree;

export const extendBoundingBox = (bBox) => {
	let [southLat, northLat, westLng, eastLng] = bBox.map(parseFloat);

	southLat -= deltaLatInDegrees;
	northLat += deltaLatInDegrees;
	westLng -= deltaLongInDegrees;
	eastLng += deltaLongInDegrees;

	return [southLat, northLat, westLng, eastLng];
};

export const removeDisplayWidgetData = (widget) => {
	if (!widget) {
		return;
	}

	widget.removeAttribute(DATA_DISPLAY_ON_SCROLL);
	widget.removeAttribute(DATA_INITIAL_DELAY);
};

let triggerWidgetsData = {};

export const getTriggeredWidgetsData = () => {
	return triggerWidgetsData;
};

export const setTriggeredWidgetsData = (data) => {
	triggerWidgetsData = data;
};

export const isWidgetAlreadyTriggered = (widgetId, type) => {
	const data = getTriggeredWidgetsData();
	return data?.[widgetId]?.[type] ?? false;
};

export const setWidgetAsTriggeredForType = (widgetId, type) => {
	const data = getTriggeredWidgetsData();
	data[widgetId] = data[widgetId] ?? {};
	data[widgetId][type] = true;
	setTriggeredWidgetsData(data);
};

export const getDataStorage = () => {
	// const storageObject = isLivePreviewMode()
	// 	? window.sessionStorage
	// 	: window.localStorage;

	const storageObject = window.sessionStorage;

	let keyPrefix = '';
	const searchParams = new URLSearchParams(window.location.search);
	if (isLivePreviewMode() && searchParams.get('sl-preview-rand')) {
		keyPrefix = `sl_prev_${searchParams.get('sl-preview-rand')}_`;
	}

	return {
		setItem(key, value) {
			storageObject.setItem(keyPrefix + key, value);
		},
		getItem(key) {
			return storageObject.getItem(keyPrefix + key);
		},
		removeItem(key) {
			storageObject.removeItem(keyPrefix + key);
		},
	};
};
