import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { Modal } from '@wordpress/components';
import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from '@wordpress/element';

const modalsContext = createContext({
	message: null,
	clearMessage: () => {},
	data: null,
	addModal: (name, { modalProps = {}, render = () => {} } = {}) => {},
	removeModal: (name) => {},
});

/**
 * Post Message Modal Component
 * @param {Object}                                     props
 * @param {string}                                     props.name       - The name of the modal
 * @param {import('@wordpress/components').ModalProps} props.modalProps - The props to pass to the Modal component.
 * @param {Function}                                   props.render     - The render function for the modal content
 * @return {null}
 */
export const PostMessageModal = ({
	name,
	modalProps,
	render = (data, close) => {},
}) => {
	const { addModal, removeModal } = useContext(modalsContext);

	useEffect(() => {
		addModal(name, {
			modalProps,
			render,
		});

		return () => {
			removeModal(name);
		};
	}, [addModal, modalProps, render, name, removeModal]);

	return null;
};

export const usePostMessageModalContext = () => {
	return useContext(modalsContext);
};

export const PostMessagesProvider = ({ children }) => {
	const [message, setMessage] = useState(null);
	const [messageData, setMessageData] = useState(null);
	const [modals, setModals] = useState({});

	useEffect(() => {
		const handleMessage = (event) => {
			switch (event.data?.type) {
				case 'siteleads-open-modal':
					const { name, ...data } = event.data || {};
					setMessage(name || null);
					setMessageData(data || null);
					break;
				case 'siteleads-close-modal':
					clearMessage();
					break;
				default:
					break;
			}
		};

		window.addEventListener('message', handleMessage);

		return () => {
			window.removeEventListener('message', handleMessage);
		};
	}, []);

	const clearMessage = useCallback(() => {
		// Capture current message before clearing
		setMessage((currentMessage) => {
			if (currentMessage) {
				// sendMessage to iframes that the modal is closing
				const messagePayload = {
					type: 'siteleads-modal-closed',
					name: currentMessage,
				};

				// Send to all iframes
				const iframes = document.querySelectorAll('iframe');
				iframes.forEach((iframe) => {
					if (iframe.contentWindow) {
						iframe.contentWindow.postMessage(messagePayload, '*');
					}
				});
			}
			return null;
		});
		setMessageData(null);
	}, []);

	const addModal = useCallback((type, data) => {
		setModals((prevModals) => ({ ...prevModals, [type]: data }));
	}, []);

	const removeModal = useCallback((type) => {
		setModals((prevModals) => {
			const updatedModals = { ...prevModals };
			delete updatedModals[type];
			return updatedModals;
		});
	}, []);

	const currentModal = useMemo(() => {
		return modals[message] || null;
	}, [message, modals]);

	return (
		<modalsContext.Provider
			value={{
				message,
				clearMessage,
				data: messageData,
				addModal,
				removeModal,
			}}
		>
			{!!currentModal && (
				<Modal
					{...currentModal.modalProps}
					onRequestClose={clearMessage}
					className={cn(
						currentModal.modalProps?.className || '',
						'siteleads-post-message-modal'
					)}
				>
					{modals[message].render(messageData, clearMessage)}
				</Modal>
			)}
			{children}
		</modalsContext.Provider>
	);
};
