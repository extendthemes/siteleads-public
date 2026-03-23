import { useEffect } from '@wordpress/element';
import { useDataHelper, usePageData } from '@siteleads/core';

export const EVENT_TYPE = {
	IFRAME_LOADED: 'extend-leads-agent-iframe-loaded',
	STEP_CHANGE: 'extend-leads-greet-step-change',
	AGENT_DATA_CHANGED: 'extend-leads-greet-agent-data-changed',
	AGENT_DATA_RESUME: 'extend-leads-greet-agent-creation-resume',
	AGENT_SETTINGS_UPDATED: 'siteleads-chatbot-settings-updated',
	IFRAME_HEIGHT: 'extend-leads-greet-agent-settings-height',
	ON_UPDATE: 'shortCuts',
	PLUGIN_SAVE: 'sl-plugin-update-action',
	AGENT_SAVE: 'sl-app-update-action',
	DIRTY_DATA: 'siteleads-chatbot-settings-dirty-data',
};

export function useChatbotIntegration(onDataChange, onResume) {
	const { setModalDataChanged, setAgentDirtyData } = usePageData();
	const { dataHelper } = useDataHelper();

	useEffect(() => {
		const handleMessage = (event) => {
			if (
				event.origin !== window.siteLeadsUtils.siteLeadsChatbotRootUrl
			) {
				return;
			}

			const { type } = event.data;
			if (type === EVENT_TYPE.AGENT_DATA_CHANGED) {
				const data = event.data?.data ?? event?.data;
				if (typeof onDataChange === 'function') {
					onDataChange(data);
				}
			}
			if (type === EVENT_TYPE.AGENT_DATA_RESUME) {
				const data = event.data?.data ?? event?.data;
				onResume(data);
			}
			if (type === EVENT_TYPE.ON_UPDATE) {
				setModalDataChanged(true);
			}
			if (type === EVENT_TYPE.DIRTY_DATA) {
				if (event.data.isDirty) {
					const { agentId, settings } = event.data;
					setAgentDirtyData({
						agentId,
						settings,
					});
				} else {
					setAgentDirtyData(null);
				}
			}
		};

		window.addEventListener('message', handleMessage);

		return () => window.removeEventListener('message', handleMessage);
	}, [
		onDataChange,
		setModalDataChanged,
		dataHelper,
		onResume,
		setAgentDirtyData,
	]);
}
