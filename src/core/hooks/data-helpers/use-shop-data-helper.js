import { memo } from '@wordpress/element';
import { usePluginData } from '@site-leads/core';
import { DataHelperContext } from './index';
import { useDataHelperFunctions } from './use-data-helper-functions';

const PluginDataHelperContextWrapper = memo(({ path, children }) => {
	const { pluginData, onChangePluginData } = usePluginData();
	const { contextValue } = useDataHelperFunctions({
		path,
		value: pluginData,
		onChange: onChangePluginData,
	});

	return (
		<DataHelperContext.Provider value={contextValue}>
			{children}
		</DataHelperContext.Provider>
	);
});

export { PluginDataHelperContextWrapper };
