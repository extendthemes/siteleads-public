import 'react-phone-input-2/lib/style.css';
import {
	Routes,
	Route,
	useDisplayNotices as DisplayNotices,
	usePluginData,
} from '@siteleads/core';
import { __ } from '@wordpress/i18n';
import { useEffect, useRef, useState } from '@wordpress/element';
import _ from 'lodash';
import { getSearchParam } from '@siteleads/utils';
import { PageLayout } from './page-layout';

import MessagesInnerPage from '@siteleads/admin-pages/pages/messages-page/inner-pages';
import { SiteLeadsLogo } from '@siteleads/admin-pages/components/plugin-logo';
import ManageLeadsInnerPage from '@siteleads/admin-pages/pages/leads-page/inner-pages';
import AnalyticsInnerPage from '@siteleads/admin-pages/pages/analytics-page/inner-pages';
import LicenseInnerPage, {
	LicenseUpgradePage,
} from '@siteleads/admin-pages/pages/license';
import MyAccountInnerPage from '@siteleads/admin-pages/pages/my-account-page/inner-pages';

import Welcome from '@siteleads/admin-pages/pages/dashboard/inner-pages/0-welcome/welcome';
import Widgets from '@siteleads/admin-pages/pages/dashboard/inner-pages/5-widgets/widgets';
import DashboardPage from '@siteleads/admin-pages/pages/dashboard/inner-pages';
import { EVENT_TYPE } from '@siteleads/admin-pages/hooks/use-chatbot-integration';
import { FullPageBlurryLoader } from '@siteleads/shadcn-ui/components/wrapped/blurry-loader';

const MainPage = () => {
	const { isReady, onChangePluginData, pluginData, pluginDataHasChanges } =
		usePluginData();
	const pluginDataRef = useRef(pluginData);
	const onChangePluginDataRef = useRef(onChangePluginData);
	const [isReadyDelayed, setIsReadyDelayed] = useState(false);

	useEffect(() => {
		let timeout;
		if (isReady) {
			timeout = setTimeout(() => {
				// Take some extra time after isReady to show the content, to avoid flashes of unstyled content
				// or loading states while the plugin is initializing
				setIsReadyDelayed(true);
			}, 500);
		}

		return () => clearTimeout(timeout);
	}, [isReady]);

	useEffect(() => {
		const preventLeaveWithoutSave = (event) => {
			if (pluginDataHasChanges) {
				event.preventDefault();
				event.returnValue = '';
				event.stopPropagation();
				return false;
			}
		};

		const page = getSearchParam('page');
		const innerPage = getSearchParam('inner_page');
		if (page === 'siteleads' && innerPage !== 'widgets') {
			window.addEventListener('beforeunload', preventLeaveWithoutSave);
		}

		return () => {
			window.removeEventListener('beforeunload', preventLeaveWithoutSave);
		};
	}, [pluginData, pluginDataHasChanges]);

	useEffect(() => {
		pluginDataRef.current = pluginData;
		onChangePluginDataRef.current = onChangePluginData;
	}, [pluginData, onChangePluginData]);

	useEffect(() => {
		const handleMessage = async (event) => {
			const latestPluginData = pluginDataRef.current;
			const latestOnChangePluginData = onChangePluginDataRef.current;

			if (event.data?.type === 'siteleads-change-page') {
				const { page, conversationId } = event.data.data || {};

				if (!page) {
					return;
				}

				// Parse: /iframe/agent/{agentId}/{pageName}?queryParams
				const [path, query] = page.split('?');
				const parts = path.split('/').filter(Boolean);
				// parts = ['iframe', 'agent', '1', 'leads']

				if (parts[0] === 'iframe' && parts[1] === 'agent' && parts[3]) {
					const pageName = parts[3];

					// Build new URL with all params
					const params = new URLSearchParams(window.location.search);
					params.set('page', `siteleads-${pageName}`);
					params.set('inner_page', pageName);

					// For leads page, add additional params
					if (pageName === 'leads' || pageName === 'messages') {
						if (parts[2]) {
							params.set('widgetId', parts[2]);
						}
						if (conversationId) {
							params.set('conversationId', conversationId);
						}
						if (query) {
							new URLSearchParams(query).forEach((value, key) => {
								params.set(key, value);
							});
						}
					}

					// Navigate to the new URL
					window.location.href = `${
						window.location.pathname
					}?${params.toString()}`;
				}
			}

			//currently not triggered by app, since we removed update button from iframe app
			if (event.data?.type === EVENT_TYPE.AGENT_SAVE) {
				// Update hash for current widget before calling onChange (like DataHelper)
				// const currentWidgetId = getSearchParam('widgetId');
				// if (currentWidgetId && latestPluginData?.[currentWidgetId]) {
				// 	const updatedPluginData = _.cloneDeep(latestPluginData);
				// 	const currentWidget = updatedPluginData[currentWidgetId];
				// 	// Generate hash exactly like DataHelper does
				// 	currentWidget.hash = sum(_.omit(currentWidget, ['hash']));
				// 	await latestOnChangePluginData(updatedPluginData, {
				// 		withSave: true,
				// 	});
				// } else {
				// 	await latestOnChangePluginData(latestPluginData, {
				// 		withSave: true,
				// 	});
				// }
				// toast.success(__('Saved successfully', 'siteleads'));
			}
			if (event.data?.type === 'agent-iframe:agent-deleted') {
				// eslint-disable-next-line no-alert, no-undef
				const agentId = event.data?.agentId;

				if (agentId && latestPluginData) {
					const updatedPluginData = _.cloneDeep(latestPluginData);
					let hasUpdates = false;

					// Iterate through all keys in pluginData
					Object.keys(updatedPluginData).forEach((widgetId) => {
						// Skip non-widget keys (like 'widgets', 'hash', 'style')
						if (widgetId.startsWith('widget-')) {
							const widget = updatedPluginData[widgetId];
							const chatbotData = _.get(
								widget,
								'props.channels.aiAgent.chatbotData'
							);

							// Check if this widget has an agent with matching ID
							if (
								chatbotData &&
								chatbotData.id.toString() === agentId.toString()
							) {
								// Delete chatbotData
								_.unset(
									updatedPluginData[widgetId],
									'props.channels.aiAgent.chatbotData'
								);

								// Set aiAgent enabled to false
								_.set(
									updatedPluginData[widgetId],
									'props.channels.aiAgent.enabled',
									false
								);

								// Remove aiAgent from activeChannels
								const activeChannels = _.get(
									updatedPluginData[widgetId],
									'props.activeChannels',
									[]
								);
								const filteredChannels = activeChannels.filter(
									(channel) => channel !== 'aiAgent'
								);
								_.set(
									updatedPluginData[widgetId],
									'props.activeChannels',
									filteredChannels
								);

								// Remove aiAgent from channelsOrder
								const channelsOrder = _.get(
									updatedPluginData[widgetId],
									'props.channelsOrder',
									[]
								);
								const filteredOrder = channelsOrder.filter(
									(channel) => channel !== 'aiAgent'
								);
								_.set(
									updatedPluginData[widgetId],
									'props.channelsOrder',
									filteredOrder
								);

								hasUpdates = true;
							}
						}
					});

					// Save the updated plugin data
					if (hasUpdates) {
						latestOnChangePluginData(updatedPluginData, {
							withSave: true,
						});
					}
				}
			}
		};

		window.addEventListener('message', handleMessage);
		return () => window.removeEventListener('message', handleMessage);
	}, []);

	if (!isReadyDelayed) {
		return <FullPageBlurryLoader />;
	}

	return (
		<>
			<div className="siteleads-page__banner">
				<div className="siteleads-page__banner__inner">
					<SiteLeadsLogo />
					<div className="siteleads-notice-holder">
						<DisplayNotices />
					</div>
				</div>
			</div>

			<div className="relative siteleads-page__content siteleads-routes-container w-full">
				<Routes>
					<Route
						path="siteleads"
						element={
							<PageLayout
								pageTitle={__('Settings', 'siteleads')}
								//parentPage={'dashboard'}
								useCustomHeader={true}
							/>
						}
						innerPages={[
							{
								path: 'welcome',
								component: Welcome,
							},
							{
								path: 'channel-selection',
								component: DashboardPage,
								step: 1,
							},
							{
								path: 'visual-customization',
								component: DashboardPage,
								step: 2,
							},
							{
								path: 'targeting-and-triggers',
								component: DashboardPage,
								step: 3,
							},
							{
								path: 'agent-settings',
								component: DashboardPage,
								step: 4,
							},
							{
								path: 'widgets',
								component: Widgets,
								helperPath: 'widgets',
							},
						]}
					/>
				</Routes>
				<Routes>
					<Route
						path="siteleads-analytics"
						element={
							<PageLayout
								pageTitle={__('Analytics', 'siteleads')}
								useCustomHeader={true}
							/>
						}
						innerPages={[
							{
								path: 'analytics',
								component: AnalyticsInnerPage,
								helperPath: 'widgets',
							},
						]}
					/>
				</Routes>
				<Routes>
					<Route
						path="siteleads-messages"
						element={
							<PageLayout
								pageTitle={__('Messages', 'siteleads')}
								useCustomHeader={true}
							/>
						}
						innerPages={[
							{
								path: 'messages',
								component: MessagesInnerPage,
								helperPath: 'widgets',
							},
						]}
					/>
				</Routes>
				<Routes>
					<Route
						path="siteleads-leads"
						element={
							<PageLayout
								pageTitle={__('Manage Leads', 'siteleads')}
								useCustomHeader={true}
							/>
						}
						innerPages={[
							{
								path: 'leads',
								component: ManageLeadsInnerPage,
								helperPath: 'widgets',
							},
						]}
					/>
				</Routes>
				<Routes>
					<Route
						path="siteleads-my-account"
						element={
							<PageLayout
								pageTitle={__('My account', 'siteleads')}
								useCustomHeader={true}
							/>
						}
						innerPages={[
							{
								path: 'my-account',
								component: MyAccountInnerPage,
								helperPath: 'widgets',
							},
						]}
					/>
				</Routes>
				{
					// #if PRO
					<Routes>
						<Route
							path="siteleads-license"
							element={
								<PageLayout
									pageTitle={__('License', 'siteleads')}
									useCustomHeader={true}
								/>
							}
							innerPages={[
								{
									path: 'license-main',
									component: LicenseInnerPage,
									helperPath: 'main',
								},
							]}
						/>
					</Routes>

					// #endif
				}

				{
					// #if FREE
					<Routes>
						<Route
							path="siteleads-upgrade"
							element={
								<PageLayout
									pageTitle={__('Upgrade', 'siteleads')}
									useCustomHeader={true}
								/>
							}
							innerPages={[
								{
									path: 'upgrade-main',
									component: LicenseUpgradePage,
									helperPath: 'main',
								},
							]}
						/>
					</Routes>
					// #endif
				}
			</div>
		</>
	);
};

export { MainPage };
