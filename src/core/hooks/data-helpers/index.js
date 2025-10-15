import { createContext, useContext } from '@wordpress/element';

const DataHelperContext = createContext({
	dataHelper: null,
});

const useDataHelper = () => {
	return useContext(DataHelperContext);
};

export * from './use-data-helper-functions';
export * from './use-shop-data-helper';

export { useDataHelper, DataHelperContext };
