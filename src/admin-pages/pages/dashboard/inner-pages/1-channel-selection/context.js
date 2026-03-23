import {
	createContext,
	memo,
	useContext,
	useMemo,
	useState,
	useEffect,
	useRef,
} from '@wordpress/element';
import { useDataHelper } from '@siteleads/core';

const ChannelSelectionContext = createContext({});

const ChannelSelectionContextWrapper = memo(({ children }) => {
	const { dataHelper } = useDataHelper();
	const channelsOrder = dataHelper.getProp('channelsOrder');
	const wasInitialized = useRef(null);

	const [accordionsOpened, setAccordionsOpened] = useState([]);

	useEffect(() => {
		if (!channelsOrder || wasInitialized.current) {
			return;
		}

		setAccordionsOpened([channelsOrder?.[0]] || []);
		wasInitialized.current = true;
	}, [channelsOrder]);

	const contextValue = useMemo(() => {
		return {
			accordionsOpened,
			setAccordionsOpened,
		};
	}, [accordionsOpened, setAccordionsOpened]);

	return (
		<ChannelSelectionContext.Provider value={contextValue}>
			{children}
		</ChannelSelectionContext.Provider>
	);
});

const useChannelSelectionContext = () => {
	return useContext(ChannelSelectionContext);
};
export { ChannelSelectionContextWrapper, useChannelSelectionContext };
