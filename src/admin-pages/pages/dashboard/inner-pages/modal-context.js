import {
	createContext,
	memo,
	useContext,
	useMemo,
	useState,
	useCallback,
} from '@wordpress/element';
import _ from 'lodash';

const ModalContext = createContext({});

const ModalContextWrapper = memo(({ children }) => {
	const [modalData, setModalData] = useState({});

	const setModalDataByPath = useCallback(
		(path, value) => {
			const data = _.cloneDeep(modalData);
			_.set(data, path, value);
			setModalData(data);
		},
		[modalData]
	);

	const contextValue = useMemo(() => {
		return {
			modalData,
			setModalData,
			setModalDataByPath,
		};
	}, [modalData, setModalData, setModalDataByPath]);

	return (
		<ModalContext.Provider value={contextValue}>
			{children}
		</ModalContext.Provider>
	);
});

const useModalContext = () => {
	return useContext(ModalContext);
};
export { ModalContextWrapper, useModalContext };
