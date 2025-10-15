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

const updateSearchParam = (name, value) => {
	if (!value) {
		return;
	}

	const params = new URLSearchParams(window.location.search);
	params.set(name, value);
	const newUrl = `${window.location.pathname}?${params.toString()}`;
	history.pushState(null, '', newUrl);
};

const getSearchParam = (name) => {
	const params = new URLSearchParams(window.location.search);
	return params.get(name);
};

const removeSearchParam = (name) => {
	const params = new URLSearchParams(window.location.search);
	params.delete(name);
	const newUrl = `${window.location.pathname}?${params.toString()}`;
	history.pushState(null, '', newUrl);
};

const arraySwapItems = (items, newIndex, oldIndex) => {
	const temp = items[oldIndex];
	const newItems = _.clone(items);
	newItems[oldIndex] = items[newIndex];
	newItems[newIndex] = temp;

	return newItems;
};

export {
	convertObjectsToArrays,
	getAssetPath,
	updateSearchParam,
	getSearchParam,
	removeSearchParam,
	arraySwapItems,
	getBackendData,
};
