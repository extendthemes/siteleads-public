import { useCallback, useMemo } from '@wordpress/element';
import _ from 'lodash';
import { DataHelper, useDataHelper } from '@site-leads/core';

const useDataHelperFunctions = ({ path, value, onChange }) => {
	const onChangeData = useCallback(
		(newData) => {
			const newShopData = _.cloneDeep(value);
			if (path) {
				_.set(newShopData, path, newData);
			} else {
				_.merge(newShopData, newData);
			}
			onChange(newShopData);
		},
		[path, value, onChange]
	);

	const dataHelper = useMemo(() => {
		const localData = path ? _.get(value, path) : value;
		return new DataHelper(localData, onChangeData);
	}, [value, onChangeData]);

	const { dataHelper: contextDataHelper } = useDataHelper();

	const contextValue = useMemo(() => {
		return {
			dataHelper,
			contextDataHelper,
		};
	}, [dataHelper, contextDataHelper]);

	return {
		contextValue,
	};
};

export { useDataHelperFunctions };
