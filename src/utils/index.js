import _ from 'lodash';

function convertObjectsToArrays(input) {
	if (_.isEmpty(input)) {
		return input;
	}
	if (Array.isArray(input)) {
		return input.map(convertObjectsToArrays);
	} else if (input && typeof input === 'object') {
		const keys = Object.keys(input);
		const isArrayLike = keys.every((key, i) => {
			if (_.isNumber(key)) {
				return true;
			}
			const parsedKey = parseInt(key);
			if (!isNaN(parsedKey)) {
				return true;
			}

			return false;
		});

		if (isArrayLike) {
			return keys.map((key) => convertObjectsToArrays(input[key]));
		}
		const result = {};
		for (const key in input) {
			result[key] = convertObjectsToArrays(input[key]);
		}
		return result;
	}

	return input;
}
const getBackendData = (path, fallback = null) => {
	return _.get(window.siteLeadsUtils, path, fallback);
};

const getAssetPath = (path) => {
	return `${window?.siteLeadsUtils?.plugin_url}/assets/` + path;
};

export const updateSearchParams = (params, navigate = false) => {
	const searchParams = new URLSearchParams(window.location.search);
	Object.entries(params).forEach(([key, value]) => {
		if (value === null || value === undefined) {
			searchParams.delete(key);
		} else {
			searchParams.set(key, value);
		}
	});
	const newUrl = `${window.location.pathname}?${searchParams.toString()}`;

	if (navigate) {
		window.location = newUrl;
		return;
	}

	history.pushState(null, '', newUrl);
	return newUrl;
};

const updateSearchParam = (name, value) => {
	if (!value) {
		return;
	}

	updateSearchParams({ [name]: value });
};

const removeSearchParam = (name) => {
	const params = new URLSearchParams(window.location.search);
	if (Array.isArray(name)) {
		name.forEach((param) => params.delete(param));
	} else {
		params.delete(name);
	}
	const newUrl = `${window.location.pathname}?${params.toString()}`;
	history.pushState(null, '', newUrl);
};

const getSearchParam = (name) => {
	const params = new URLSearchParams(window.location.search);
	return params.get(name);
};

const arraySwapItems = (items, newIndex, oldIndex) => {
	const temp = items[oldIndex];
	const newItems = _.clone(items);
	newItems[oldIndex] = items[newIndex];
	newItems[newIndex] = temp;

	return newItems;
};

const getAgentIds = (widgets_ = null) => {
	const widgets = widgets_ || window.siteLeadsUtils.widgets;
	const agentsData = Object.keys(widgets)
		.map((widgetId) =>
			widgets[widgetId].props.channels.aiAgent.chatbotData
				? {
						...widgets[widgetId].props.channels.aiAgent.chatbotData,
						widgetId,
				  }
				: null
		)
		.filter(Boolean);

	if (agentsData.length === 0) {
		return [];
	}

	return Array.from(new Set(agentsData.map((agent) => agent.id))).filter(
		Boolean
	);
};

const getAgentsById = () => {
	const widgets = window.siteLeadsUtils.widgets;
	const agentsData = Object.keys(window.siteLeadsUtils.widgets)
		.map((widgetId) =>
			widgets[widgetId].props.channels.aiAgent.chatbotData
				? {
						...widgets[widgetId].props.channels.aiAgent.chatbotData,
						widgetId,
				  }
				: null
		)
		.filter(Boolean);

	if (agentsData.length === 0) {
		return [];
	}

	const agentsById = {};

	agentsData.forEach((agent) => {
		if (!!agent?.id && !agentsById[agent.id]) {
			agentsById[agent.id] = agent;
		}
	});

	return agentsById;
};

const truncateText = (label, maxLength = 20) => {
	let displayLabel = label;
	const extMatch = label.match(/(\.[^\.]+)$/);
	const ext = extMatch ? extMatch[1] : '';
	const base = ext ? label.slice(0, -ext.length) : label;
	if (base.length > maxLength) {
		const len = maxLength - ext.length;
		const first = Math.ceil(len * 0.5);
		const last = Math.floor(len * 0.5);
		displayLabel =
			base.substring(0, first) +
			'...' +
			base.substring(base.length - last) +
			ext;
	}
	return displayLabel;
};

export {
	convertObjectsToArrays,
	getAssetPath,
	updateSearchParam,
	getSearchParam,
	removeSearchParam,
	arraySwapItems,
	getBackendData,
	getAgentIds,
	getAgentsById,
	truncateText,
};
