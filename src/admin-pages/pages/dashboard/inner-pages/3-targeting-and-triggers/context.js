import {
	createContext,
	memo,
	useContext,
	useMemo,
	useState,
} from '@wordpress/element';

const TargetingAndTriggersContext = createContext({});

const TargetingAndTriggersContextWrapper = memo(({ children }) => {
	// Whether WooCommerce is active comes with the admin page data (Admin::getBackendData()).
	const [isWcActive, setIsWcActive] = useState(
		!!window.siteLeadsUtils?.isWooCommerceActive
	);

	const contextValue = useMemo(() => {
		return {
			isWcActive,
			setIsWcActive,
		};
	}, [isWcActive, setIsWcActive]);

	return (
		<TargetingAndTriggersContext.Provider value={contextValue}>
			{children}
		</TargetingAndTriggersContext.Provider>
	);
});

const useTargetingAndTriggersContext = () => {
	return useContext(TargetingAndTriggersContext);
};
export { TargetingAndTriggersContextWrapper, useTargetingAndTriggersContext };
