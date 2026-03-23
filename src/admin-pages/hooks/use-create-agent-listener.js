import { useDataHelper, usePageData } from '@siteleads/core';
import { useCallback } from '@wordpress/element';
import { useChatbotIntegration } from '@siteleads/admin-pages/hooks/use-chatbot-integration';

export const useCreateAgentListener = (onCreate, onResume) => {
	const { dataHelper } = useDataHelper();
	const { setModalDataChanged } = usePageData();

	const onAiAgentDataChange = useCallback(
		(data) => {
			if (data?.currentStep > 1) {
				setModalDataChanged(true);
			}

			switch (data.currentStep) {
				case 1:
					break;
				case 2:
					//onCreate(data);
					break;

				case 3:
					onCreate(data, dataHelper);
					setModalDataChanged(false);
					break;

				default:
					break;
			}
		},
		[setModalDataChanged, onCreate, dataHelper]
	);

	useChatbotIntegration(onAiAgentDataChange, onResume);
};
