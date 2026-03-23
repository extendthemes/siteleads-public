import { useCreateAgentListener } from '@siteleads/admin-pages/hooks/use-create-agent-listener';
import { usePageData, usePluginData } from '@siteleads/core';
import { updateSearchParams } from '@siteleads/utils';
import { Modal } from '@wordpress/components';
import { useCallback, useEffect, useMemo, useState } from '@wordpress/element';
import classnames from 'classnames';
import _ from 'lodash';
import { AgentIframe } from './iframe';
import { buildIframeURL } from '@siteleads/admin-pages/pages/utils';
import { __ } from '@wordpress/i18n';

export default function CreateAgentModal({ ...props }) {
	const {
		pluginData: pluginDataCurrent,
		onChangePluginData,
		creteNewWidget,
	} = usePluginData();
	const {
		currentWidgetId,
		changePageTo,
		createAgentSource,
		isCreateAgentModalOpen,
		setIsCreateAgentModalOpen,
		modalDataChanged,
		setCurrentWidgetId,
		currentPage,
	} = usePageData();
	const [countdown, setCountdown] = useState(2);

	const onCreateAgent = useCallback(
		async (data, dataHelper) => {
			let widgetId = currentWidgetId;
			let withSave = true;

			const pluginData = _.cloneDeep(pluginDataCurrent);
			let isCreatingNewWidget = [
				'welcome',
				'widgets',
				'external',
			].includes(createAgentSource);

			if (widgetId && isCreatingNewWidget) {
				isCreatingNewWidget = false;
			}

			if (!widgetId) {
				withSave = true;
				const { id, data: newWidgetData } = creteNewWidget();
				widgetId = id;
				pluginData[id] = newWidgetData;
				_.set(pluginData, 'widgets.props.ids', [
					...(pluginData.widgets?.props?.ids || []),
					widgetId,
				]);
			}

			if (
				_.get(
					pluginData,
					`${widgetId}.props.channels.aiAgent.chatbotData.id`,
					null
				)
			) {
				console.log('Already initialized a widget');
				return;
			}

			const isAppendingAgent = [
				'channel-selection',
				'agent-settings',
			].includes(createAgentSource);

			// If the agent is created from the welcome or widgets page, create a new widget
			const widget = pluginData?.[widgetId];

			if (isCreatingNewWidget) {
				// Agent-only creation
				_.set(widget, `props.channels.aiAgent.enabled`, true);
				_.set(widget, `props.activeChannels`, ['aiAgent']);
				_.set(widget, `props.channelsOrder`, ['aiAgent']);
				_.set(widget, `props.isTryingAgentWithChannels`, false);
				_.set(widget, `props.popupView.desktop`, 'chat');
				_.set(widget, `props.channels.phone.enabled`, false);
				_.set(widget, `props.channels.whatsapp.enabled`, false);
				_.set(widget, `props.channels.email.enabled`, false);

				if (data?.chatbotData?.name) {
					const name = data.chatbotData.name;
					_.set(
						widget,
						'props.name',
						`${name}${name.endsWith('s') ? "'" : "'s"} Widget`
					);
				}
			} else {
				// Append new Agent to widget channels
				const activeChannels = _.get(
					widget,
					`props.activeChannels`,
					[]
				);
				const channelsOrder = _.get(widget, `props.channelsOrder`, []);

				_.set(widget, 'props.activeChannels', [
					'aiAgent',
					...activeChannels,
				]);
				_.set(widget, 'props.channelsOrder', [
					'aiAgent',
					...channelsOrder,
				]);

				if (activeChannels.length > 0) {
					_.set(widget, `props.isTryingAgentWithChannels`, true);
				}
			}

			_.set(widget, `props.isTryingAgent`, true);

			if (data?.chatbotData?.id) {
				_.set(widget, 'props.channels.aiAgent', {
					...widget.props.channels.aiAgent,
					enabled: true,
					currentStep: data.currentStep,
					chatbotData: {
						id: data?.chatbotData.id,
						name: data?.chatbotData?.name,
						chatbot_apiKey: data?.chatbotData?.chatbot_apiKey,
					},
					textOnHover: __('Chat', 'siteleads'),
					avatarName:
						data?.chatbotData?.name ??
						__('AI Assistant', 'siteleads'),
				});
			}

			widget.hash = dataHelper.generateHash();

			// Update entire widget
			_.set(pluginData, widgetId, widget);
			pluginData.hash = dataHelper.generateHash();

			if (currentPage.path === 'channel-selection') {
				withSave = false;
			}

			await onChangePluginData(pluginData, {
				withSave,
				shouldNotify: false,
			});

			if (createAgentSource === 'external') {
				return updateSearchParams(
					{
						page: 'siteleads',
						inner_page: 'channel-selection',
						action: 'edit',
						widgetId,
					},
					true
				);
			}

			changePageTo('channel-selection');
			setCurrentWidgetId(widgetId);
		},
		[
			changePageTo,
			createAgentSource,
			creteNewWidget,
			currentPage.path,
			currentWidgetId,
			onChangePluginData,
			pluginDataCurrent,
			setCurrentWidgetId,
		]
	);

	// Handles the redirect after creating the Agent
	const onResume = useCallback(() => {
		console.log('Resume:', createAgentSource, currentWidgetId);
		setIsCreateAgentModalOpen(false);
	}, [currentWidgetId, createAgentSource, setIsCreateAgentModalOpen]);

	useCreateAgentListener(onCreateAgent, onResume);

	const onRequestClose = useCallback(() => {
		if (!modalDataChanged) {
			setIsCreateAgentModalOpen(false);
		}
	}, [modalDataChanged, setIsCreateAgentModalOpen]);

	useEffect(() => {
		if (countdown === 0) {
			setCountdown(2);
		}
	}, [countdown]);

	// we memo this, as we might set the api key, and this will trigger a re-render
	const createURL = useMemo(() => {
		return buildIframeURL('iframe/create-agent');
	}, []);

	if (!isCreateAgentModalOpen) {
		return null;
	}

	return (
		<Modal
			onRequestClose={onRequestClose}
			shouldCloseOnClickOutside={false}
			className={classnames('siteleads-create-agent-modal ')}
			{...props}
		>
			<AgentIframe
				src={createURL}
				autoHeight={false}
				loader={
					<AgentIframe.Loader
						label="Loading AI Assistant Creation..."
						className={'h-full'}
					/>
				}
				className="w-full h-full"
			/>
		</Modal>
	);
}
