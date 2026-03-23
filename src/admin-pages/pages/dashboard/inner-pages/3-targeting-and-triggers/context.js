import {
	createContext,
	memo,
	useContext,
	useMemo,
	useState,
	useEffect,
} from '@wordpress/element';

const TargetingAndTriggersContext = createContext({});

const TargetingAndTriggersContextWrapper = memo(({ children }) => {
	const [isWcActive, setIsWcActive] = useState(false);

	const checkWcActive = async () => {
		const data = new URLSearchParams();
		data.append('action', 'check_wc_status');

		const res = await fetch(window.siteLeadsUtils.ajax_url, {
			method: 'POST',
			body: data,
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
		})
			.then((res) => {
				if (res.ok) {
					return res.json();
				}
				return null;
			})
			.then((res) => {
				if (!res.success) {
					return null;
				}

				return res.data;
			})
			.catch((err) => {
				console.log(err);
			});

		if (res && res.active) {
			setIsWcActive(true);
		}
	};

	useEffect(() => {
		checkWcActive();
	}, []);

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
