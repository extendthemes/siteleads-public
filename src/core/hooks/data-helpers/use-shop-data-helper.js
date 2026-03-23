import { memo } from '@wordpress/element';
import { usePluginData } from '@siteleads/core';
import { DataHelperContext } from './index';
import { useDataHelperFunctions } from './use-data-helper-functions';
import { useDebounce, useEvent } from '@wordpress/compose';

const PluginDataHelperContextWrapper = memo(({ path, children }) => {
	const { pluginData, onChangePluginData } = usePluginData();

	const onChangeEvent = useDebounce(useEvent(onChangePluginData), 10);

	const { contextValue } = useDataHelperFunctions({
		path,
		value: pluginData,
		onChange: onChangeEvent,
	});

	return (
		<DataHelperContext.Provider value={contextValue}>
			{children}
		</DataHelperContext.Provider>
	);
});

export { PluginDataHelperContextWrapper };
