import _ from 'lodash';
import sum from 'hash-sum';

class DataHelper {
	constructor(data, onChange = _.noop) {
		this.data = data || {};
		this.onChange = onChange;
		if (!this.data?.hash) {
			this.data.hash = this.generateHash();
		}
	}

	usePath(type, path, options, defaultValue) {
		return {
			value: this.get(type, path, defaultValue, options),
			onChange: (newValue) => {
				this.set(type, path, newValue, options);
			},
			onReset: (newValue) => {
				this.set(type, path, newValue, { ...options, unset: true });
			},
		};
	}
	get hash() {
		return this.data.hash;
	}

	get(type, path, defaultValue, options) {
		switch (type) {
			case 'style':
				return this.getStyle(path, defaultValue, options);
			case 'props':
				return this.getProp(path, defaultValue, options);
		}
	}

	set(type, path, newValue, options) {
		switch (type) {
			case 'style':
				return this.setStyle(path, newValue, options);
			case 'props':
				return this.setProp(path, newValue, options);
		}
	}
	getMergedOptions(options) {
		const defaultOptions = {
			styledComponent: null,
			media: 'desktop',
			state: 'normal',
			fromRoot: false,
			unset: false,
			mergeData: true,
		};
		return _.merge({}, defaultOptions, options);
	}
	getStyle(path, defaultValue, options = {}) {
		const mergedOptions = this.getMergedOptions(options);
		const absolutePath = this.getAbsoluteStylePath(path, mergedOptions);
		return this.getData(absolutePath, defaultValue, mergedOptions);
	}

	getProp(path, defaultValue, options) {
		const mergedOptions = this.getMergedOptions(options);
		const absolutePath = this.getAbsolutePropPath(path, mergedOptions);
		return this.getData(absolutePath, defaultValue, mergedOptions);
	}
	setStyle(path, newValue, options) {
		const mergedOptions = this.getMergedOptions(options);
		const absolutePath = this.getAbsoluteStylePath(path, mergedOptions);
		this.applyChanges(absolutePath, newValue, mergedOptions);
	}

	setProp(path, newValue, options) {
		const mergedOptions = this.getMergedOptions(options);
		const absolutePath = this.getAbsolutePropPath(path, mergedOptions);
		this.applyChanges(absolutePath, newValue, mergedOptions);
	}
	getAbsoluteStylePath(path, options = {}) {
		return this.getAbsolutePath(path, { ...options, prefix: 'style' });
	}

	getAbsolutePropPath(path, options = {}) {
		return this.getAbsolutePath(path, { ...options, prefix: 'props' });
	}

	getAbsolutePath(relativePath, options = {}) {
		const { prefix, media, state, styledComponent } = options;
		const paths = [prefix];

		if (styledComponent) {
			paths.push('descendants.' + styledComponent);
		}

		if (media !== 'desktop') {
			paths.push(`media.${media}`);
		}
		if (state !== 'normal') {
			paths.push(`state.${state}`);
		}
		if (relativePath) {
			paths.push(relativePath);
		}
		const joinedPaths = paths.join('.');
		return joinedPaths;
	}

	getData(path, defaultValue, options) {
		// eslint-disable-next-line no-unused-vars
		// const { fromRoot } = options;
		const source = this.data;

		//TODO add merge data;
		// if (fromRoot) {
		//     source = this.data;
		// } else {
		//     source = this.getMergedData();
		// }

		return _.get(source, path, defaultValue);
	}
	applyChanges(path, value, options) {
		const unset = _.get(options, 'unset', false);
		const mergeData = _.get(options, 'mergeData', true);
		let newAttribute;

		if (unset) {
			newAttribute = _.cloneDeep(this.data);
			_.unset(newAttribute, path);
		} else if (mergeData) {
			const changes = _.set({}, path, value);
			newAttribute = _.merge({}, this.data, changes);
		} else {
			const dataCopy = _.cloneDeep(this.data);
			_.set(dataCopy, path, value);
			newAttribute = dataCopy;
		}

		this.data = newAttribute;
		this.data.hash = this.generateHash();
		this.save();
	}

	generateHash() {
		return sum(_.omit(this.data, ['hash']));
	}

	save() {
		this.onChange(this.data);
	}
}

export { DataHelper };
