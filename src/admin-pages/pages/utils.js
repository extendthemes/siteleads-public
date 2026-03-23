import { addQueryArgs } from '@wordpress/url';
import { parseISO, format, eachDayOfInterval, addDays } from 'date-fns';
import _ from 'lodash';
import { WIDGET_DRAFT_KEY } from '@siteleads/constants';

export const getExactGMTOffset = (timeZone) => {
	const now = new Date();

	const dtf = new Intl.DateTimeFormat('en-US', {
		timeZone,
		hour12: false,
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit',
		second: '2-digit',
	});

	const parts = dtf.formatToParts(now);
	const values = Object.fromEntries(parts.map((p) => [p.type, p.value]));

	const targetDate = new Date(
		Date.UTC(
			parseInt(values.year),
			parseInt(values.month) - 1,
			parseInt(values.day),
			parseInt(values.hour),
			parseInt(values.minute),
			parseInt(values.second)
		)
	);

	// Difference in ms between target zone and UTC
	const diffMs = targetDate.getTime() - now.getTime();

	// Round to the nearest minute, then convert to hours
	const diffMinutes = Math.round(diffMs / (1000 * 60));
	const diffHours = diffMinutes / 60;

	return diffHours;
};

export const formatDateToDDMMYYYY = (date = new Date()) => {
	const day = String(date.getDate()).padStart(2, '0');
	const month = String(date.getMonth() + 1).padStart(2, '0'); // months are 0-based
	const year = date.getFullYear();
	return `${day}.${month}.${year}`;
};

export const hoursOptions = Array.from({ length: 24 }, (_, i) => ({
	label: i.toString().padStart(2, '0'),
	value: i,
}));

export const minutesOptions = Array.from({ length: 60 }, (_, i) => ({
	label: i.toString().padStart(2, '0'),
	value: i,
}));

const triggerAdminAction = async (action, payload = {}) => {
	const data = new FormData();
	data.append('action', action);
	data.append('security', window.siteLeadsUtils.events_nonce);
	data.append('data', JSON.stringify(payload));

	const response = await fetch(window.siteLeadsUtils.ajax_url, {
		method: 'POST',
		body: data,
	});

	if (!response.ok) {
		throw new Error(`HTTP error! status: ${response.status}`);
	}
	const resData = await response.json();
	if (!resData?.success) {
		throw new Error('Server error: ' + (resData?.data || 'Unknown error'));
	}

	return true;
};

export const setPreviewData = async (pluginData) => {
	setPreviewDataDebounced.cancel();

	try {
		return await triggerAdminAction(
			'siteleads_set_preview_data',
			pluginData
		);
	} catch (error) {
		console.error('Failed to set preview data:', error);
	}

	return null;
};

export const setPreviewDataDebounced = _.debounce(setPreviewData, 1000);

export const setPreviewAgentData = async (id, settings, onSuccess = null) => {
	try {
		const response = await triggerAdminAction(
			'siteleads_set_preview_agent_data',
			{
				id,
				settings,
			}
		);

		if (onSuccess) {
			onSuccess();
		}

		return response;
	} catch (error) {
		console.error('Failed to set preview agent data:', error);
	}

	return null;
};

export const setPreviewAgentDataDebounced = _.debounce(
	setPreviewAgentData,
	1000
);

export const buildIframeURL = (rel, params = {}) => {
	// ltrim rel
	rel = rel.replace(/^\/+/, '');
	// rtrim url
	const url = window.siteLeadsUtils.siteLeadsChatbotRootUrl.replace(
		/\/+$/,
		''
	);

	return addQueryArgs(`${url}/${rel}`, {
		...params,
		websiteURL: window.siteLeadsUtils.base_url,
		apiKey: window.siteLeadsUtils.siteLeadsAIKey ?? '',
	});
};

export const stringTimeToMinutes = (timeString) => {
	const [hours, minutes] = timeString.split(':');
	return parseInt(hours) * 60 + parseInt(minutes);
};

export const isTimeIntervalValid = (startTime, endTime) => {
	if (!startTime || !endTime) {
		return false;
	}

	const startTimeMinutes = stringTimeToMinutes(startTime);
	const endTimeMinutes = stringTimeToMinutes(endTime);
	return startTimeMinutes < endTimeMinutes;
};

/**
 * Fills gaps in a time-series array dynamically.
 * @param data
 * @param startDate
 * @param endDate
 */
export const fillDateGaps = (data, startDate = null, endDate = null) => {
	if (_.isEmpty(data)) {
		return [];
	}

	if (!startDate) {
		startDate = data[0]?.date
			? format(addDays(parseISO(data[0].date), -1), 'yyyy-MM-dd')
			: null;
	}
	if (!endDate) {
		endDate = data[data.length - 1]?.date;
	}

	const dataMap = new Map(data.map((item) => [item.date, item]));

	// 1. Determine what the "empty" object should look like
	// We take the keys from the first item, excluding 'date'
	const template = data.length > 0 ? { ...data[0] } : {};
	const dataKeys = Object.keys(template).filter((key) => key !== 'date');

	const allDays = eachDayOfInterval({
		start: parseISO(startDate),
		end: parseISO(endDate),
	});

	const isSameYear =
		allDays[0]?.getFullYear() ===
		allDays[allDays.length - 1]?.getFullYear();
	const formatStr = isSameYear ? 'dd.MM' : 'dd.MM.yyyy';

	const response = allDays.map((day) => {
		const dateKey = format(day, 'yyyy-MM-dd');
		const dateStr = format(day, formatStr);

		if (dataMap.has(dateKey)) {
			return {
				...dataMap.get(dateKey),
				date: dateStr, // reformat date for output
			};
		}

		// 2. Dynamically build a zeroed object based on the keys found in your data
		const emptyEntry = { date: dateStr };
		dataKeys.forEach((key) => {
			emptyEntry[key] = 0;
		});

		return emptyEntry;
	});

	return response;
};

let savedAuthToken = null;
export const loginWithApiKey = async () => {
	if (savedAuthToken) {
		return savedAuthToken;
	}

	if (!window.siteLeadsUtils.siteLeadsAIKey) {
		return null;
	}

	const url = `${window.siteLeadsUtils.siteLeadsChatbotRootUrl}/api/auth/login-with-key`;
	try {
		const response = await fetch(url, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				apiKey: window.siteLeadsUtils.siteLeadsAIKey,
			}),
		});

		if (!response.ok) {
			console.error('Login failed:', response.statusText);
			return null;
		}

		const data = await response.json();
		savedAuthToken = data?.token || null;

		return savedAuthToken;
	} catch (error) {
		console.error('Error during login:', error);
		return null;
	}
};

/**
 * Fetches data from the AI server with authentication.
 * @param {string}  endpoint - The API endpoint to fetch from
 * @param {Object}  data     - Optional request configuration
 * @param {boolean} skipAuth - If true, skips adding the Authorization header
 * @return {Promise<Response>} The fetch response
 */
export const fetchAIServer = async (endpoint, data = {}, skipAuth = false) => {
	const authToken = await loginWithApiKey();

	if (!authToken && !skipAuth) {
		throw new Error('Authentication failed. No token received.');
	}

	const finalData = {
		...data,
		headers: {
			...(data.headers || {}),
			Authorization: authToken ? `Bearer ${authToken}` : '',
			'Content-Type': 'application/json',
		},
	};

	endpoint = endpoint.replace(/^\//, ''); // Ensure no leading slash

	const url = `${window.siteLeadsUtils.siteLeadsChatbotRootUrl}/${endpoint}`;

	const response = await fetch(url, finalData);

	if (!response.ok) {
		const errorText = await response.text();
		throw new Error(
			`Request failed with status ${response.status}: ${errorText}`
		);
	}

	return response;
};

export const fetchAIServerAnonymous = async (endpoint, data = {}) => {
	return await fetchAIServer(endpoint, data, true);
};

export const formatCompact = (
	value,
	{
		base = 1000,
		units = ['K', 'M', 'B', 'T', 'P', 'E'],
		decimals = 1,
		minMagnitude = base,
	} = {}
) => {
	if (value === 0) {
		return '0';
	}

	// if not number, return as is
	if (isNaN(parseFloat(value))) {
		return value;
	}

	const sign = value < 0 ? '-' : '';
	const num = Math.abs(value);

	// 👇 Do not compact below threshold
	if (num < minMagnitude) {
		return sign + num.toString();
	}

	const exponent = Math.floor(Math.log(num) / Math.log(base));

	if (exponent <= 0) {
		return sign + num.toString();
	}

	const unit = units[exponent - 1];
	if (!unit) {
		return sign + num.toString();
	}

	const scaled = num / Math.pow(base, exponent);

	return sign + scaled.toFixed(decimals).replace(/\.0+$/, '') + unit;
};

export const joinObjectsArrayByField = (array1, array2, field) => {
	if (!Array.isArray(array1) || !Array.isArray(array2) || !field) {
		return [];
	}

	try {
		const map = new Map(array1.map((obj) => [obj?.[field], obj]));

		array2.forEach((obj) => {
			if (obj && map.has(obj[field])) {
				Object.assign(map.get(obj[field]), obj);
			} else if (obj) {
				map.set(obj[field], obj);
			}
		});

		const result = Array.from(map.values());

		return result;
	} catch (error) {
		console.error('Error in joinObjectsArrayByField:', error);
		return [];
	}
};

export const getContrastYIQ = (hexColor) => {
	hexColor = hexColor.replace('#', '');

	if (hexColor.length === 3) {
		hexColor = hexColor
			.split('')
			.map((char) => char + char)
			.join('');
	}

	const r = parseInt(hexColor.substring(0, 2), 16);
	const g = parseInt(hexColor.substring(2, 4), 16);
	const b = parseInt(hexColor.substring(4, 6), 16);

	const yiq = (r * 299 + g * 587 + b * 114) / 1000;

	return yiq >= 128 ? 'black' : 'white';
};

export const getWidgetDraft = () => {
	return JSON.parse(localStorage.getItem(WIDGET_DRAFT_KEY) || '{}');
};

export const setWidgetDraft = (widgetId, data) => {
	localStorage.setItem(
		WIDGET_DRAFT_KEY,
		JSON.stringify({ [widgetId]: data })
	);
};
