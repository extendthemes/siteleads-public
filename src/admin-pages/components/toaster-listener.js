import { useEffect } from '@wordpress/element';
import { toast } from 'sonner';

const availableVariants = ['info', 'success', 'error', 'warning'];

export const ToasterListener = () => {
	useEffect(() => {
		const postMessage = (event) => {
			if (event.data?.type === 'siteleads-show-toast') {
				const { message, data, variant = 'info', id } = event.data;

				if (!availableVariants.includes(variant)) {
					console.error(`Invalid toast variant: ${variant}`);
					return;
				}

				toast[variant](message, {
					id: id || undefined,
					description: data?.description || undefined,
				});
			}

			if (event.data?.type === 'siteleads-dismiss-toast') {
				const { id } = event.data;
				if (id) {
					toast.dismiss(id);
				} else {
					toast.dismiss();
				}
			}
		};

		window.addEventListener('message', postMessage);
	}, []);

	return null;
};
