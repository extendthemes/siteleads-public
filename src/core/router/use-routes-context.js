import { createContext, memo, useContext, useMemo } from '@wordpress/element';

const RoutesContext = createContext({});

const RoutesContextWrapper = memo(({ children }) => {
	const currentPagePath = useMemo(() => {
		const urlParams = new URLSearchParams(window.location.search);
		const pagePath = urlParams.get('page');
		return pagePath;
	}, []);

	const contextValue = useMemo(() => {
		return {
			currentPagePath,
		};
	}, [currentPagePath]);

	return (
		<RoutesContext.Provider value={contextValue}>
			{children}
		</RoutesContext.Provider>
	);
});

const useRoutesContext = () => {
	return useContext(RoutesContext);
};
export { RoutesContextWrapper, useRoutesContext };
