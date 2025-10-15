import { useDataHelperPath, useDataHelper } from '../hooks';
import _ from 'lodash';
import { createHigherOrderComponent } from '@wordpress/compose';

const withColibriPath = createHigherOrderComponent(
	(WrappedComponent) => (ownProps) => {
		const {
			path,
			style: styledComponent,
			type = 'style',
			state,
			mergeData = true,
			mergeArrays = false,
			defaultValue,
			dataHelper: customDataHelper,
			...rest
		} = ownProps;

		let { media } = ownProps;

		// send props in desktop only by default//
		if (media === undefined && type === 'prop') {
			media = 'desktop';
		}

		//used to make getPropInMedia/setPropInMedia
		if (media === 'auto') {
			media = undefined;
		}

		const { dataHelper: currentDataHelper } = useDataHelper();
		const dataHelper = customDataHelper
			? customDataHelper
			: currentDataHelper;

		// const dataHelperDefaultOptions = useDataHelperDefaultOptionsContext();
		// const { defaultOptions: inheritedOptions } = dataHelperDefaultOptions;
		//
		// if (media === 'current') {
		//     media = inheritedOptions.media;
		// }
		const attributeConfig = null;

		let styledComponentOptions = styledComponent;
		let styledComponentComponent = styledComponent;
		if (undefined !== styledComponent) {
			styledComponentOptions = _.castArray(styledComponentOptions);
			styledComponentComponent = styledComponentOptions[0];
		}

		// const options = defaults(
		//     {
		//         styledComponent: styledComponentOptions,
		//         local,
		//         media,
		//         state,
		//         mergeData,
		//         mergeArrays,
		//         castType: null,
		//         attributeConfig,
		//         onChange: ownProps?.onChange,
		//     },
		//     inheritedOptions
		// );
		const options = {
			styledComponent: styledComponentOptions,
			media,
			state,
			mergeData,
			mergeArrays,
			castType: null,
			onChange: ownProps?.onChange,
		};

		const { value, onChange } = useDataHelperPath(
			dataHelper,
			type,
			path,
			options,
			defaultValue
		);

		return (
			<WrappedComponent
				styledComponent={styledComponentComponent}
				value={value}
				onChange={onChange}
				{...rest}
			/>
		);
	},
	'withColibriPath'
);

export { withColibriPath };
