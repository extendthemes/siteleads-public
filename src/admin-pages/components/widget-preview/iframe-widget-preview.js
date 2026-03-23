import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import {
	useState,
	useEffect,
	useMemo,
	memo,
	useCallback,
	useRef,
} from '@wordpress/element';
import { LoaderCircle } from 'lucide-react';
import { getSearchParam } from '@siteleads/utils';
import { useDataHelper, usePageData, usePluginData } from '@siteleads/core';
import { setPreviewData } from '@siteleads/admin-pages/pages/utils';
import _ from 'lodash';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { addQueryArgs } from '@wordpress/url';
import DynamicBackground from '@siteleads/admin-pages/pages/dashboard/inner-pages/create-edit-widget-with-tabs/dynamic-background';
import DesktopFrame from '@siteleads/admin-pages/components/widget-preview/desktop-frame';
import MobileFrame from '@siteleads/admin-pages/components/widget-preview/mobile-frame';
import UnavailableOnDeviceNotice from '@siteleads/admin-pages/components/widget-preview/unavailable-on-device-notice';
import DisabledOnStep3Notice from '@siteleads/admin-pages/components/widget-preview/disabled-on-step3-notice';
import IframeBottomNav from '@siteleads/admin-pages/components/widget-preview/iframe-bottom-nav';
import NoChannelsNotice from '@siteleads/admin-pages/components/widget-preview/no-channels-notice';
import { EVENT_TYPE } from '@siteleads/admin-pages/hooks/use-chatbot-integration';
import isEqual from 'react-fast-compare';
import { useDebounce } from '@wordpress/compose';

const _IframeWidgetPreview = ({ className, asPopover = false }) => {
	const { pluginData, isReady, onChangePluginData } = usePluginData();
	const {
		currentPage,
		currentWidgetId,
		activeDevice,
		setActiveDevice,
		agentDirtyData,
	} = usePageData();
	const [refreshHash, setRefreshHash] = useState(null);
	const [previewLoaded, setPreviewLoaded] = useState(false);
	const { dataHelper } = useDataHelper();
	const position = dataHelper.getStyle('position', 'right', {
		styledComponent: 'icon',
	});
	const showOn = dataHelper.getProp('showOn');
	const hasActiveChannels = useMemo(
		() => dataHelper.getProp('activeChannels', []).length > 0,
		[dataHelper]
	);
	const isTargetingAndTriggersPage = useMemo(() => {
		return currentPage?.path === 'targeting-and-triggers';
	}, [currentPage]);

	const [widgetData, setWidgetData] = useState(null);

	useEffect(() => {
		if (pluginData && currentWidgetId) {
			setWidgetData((prevData) => {
				const widget = _.cloneDeep(pluginData[currentWidgetId]);
				if (!isEqual(prevData, widget)) {
					return widget;
				}

				return prevData;
			});
		}
	}, [pluginData, currentWidgetId]);

	const refreshFrame = useCallback(() => {
		setPreviewLoaded(false);
		const newHash = Date.now().toString();
		setRefreshHash(newHash);
	}, []);

	const setPreviewAndRefresh = useDebounce(
		useCallback(() => {
			if (pluginData) {
				setPreviewData(pluginData).then(refreshFrame);
			}
		}, [pluginData, refreshFrame]),
		100
	);

	useEffect(() => {
		const isDashboardPage = getSearchParam('page') === 'siteleads';
		if (!isDashboardPage) {
			return;
		}

		setPreviewAndRefresh();
	}, [setPreviewAndRefresh]);

	useEffect(() => {
		if (agentDirtyData) {
			setPreviewAndRefresh();
		}
	}, [agentDirtyData, setPreviewAndRefresh]);

	const canShowOnDevice = useMemo(() => {
		return showOn && showOn?.includes(activeDevice);
	}, [showOn, activeDevice]);

	const isAgentSettingsPage = currentPage.path === 'agent-settings';

	const [isAIAutoOpened, setAutoOpenAI] = useState(false);
	const aiAgentLastData = useRef(null);

	useEffect(() => {
		if (currentPage.path !== 'channel-selection') {
			setAutoOpenAI(false);
			return;
		}

		const nextAiAgentData = [
			_.get(widgetData, 'props.channels.aiAgent', null),
			_.get(widgetData, 'props.chatTheme', null),
			_.get(widgetData, 'style.descendants.chat', null),
		].filter(Boolean);
		if (!nextAiAgentData.length) {
			return;
		}

		if (!aiAgentLastData.current) {
			aiAgentLastData.current = _.cloneDeep(nextAiAgentData);
			return;
		}

		if (!isEqual(nextAiAgentData, aiAgentLastData.current)) {
			setAutoOpenAI(true);
			aiAgentLastData.current = _.cloneDeep(nextAiAgentData);
		} else {
			setAutoOpenAI(false);
		}
	}, [widgetData, currentPage.path]);

	useEffect(() => {
		const handleAgentSettingsUpdate = (event) => {
			if (
				event.origin !== window.siteLeadsUtils.siteLeadsChatbotRootUrl
			) {
				return;
			}

			const { type, agentId, name } = event.data;
			if (type === EVENT_TYPE.AGENT_SETTINGS_UPDATED) {
				const newHash = Date.now().toString();
				setRefreshHash(newHash);

				// Update agent name in all widgets that use this agent

				if (agentId && name && pluginData) {
					const updatedPluginData = _.cloneDeep(pluginData);

					// Save the updated plugin data
					onChangePluginData(updatedPluginData, {
						withSave: true,
					});
				}
			}
		};

		window.addEventListener('message', handleAgentSettingsUpdate);

		return () =>
			window.removeEventListener('message', handleAgentSettingsUpdate);
	}, [onChangePluginData, pluginData, widgetData]);

	const previewUrl = useMemo(() => {
		return addQueryArgs(window.siteLeadsUtils.base_url + '/', {
			'siteleads-preview': true,
			'chat-opened-by-default': isAgentSettingsPage || isAIAutoOpened,
			'preview-device': activeDevice,
			'sl-preview-rand': Date.now(),
			widgetId: currentWidgetId,
			refreshHash,
			action: getSearchParam('action'),
		});
	}, [
		activeDevice,
		isAIAutoOpened,
		currentWidgetId,
		isAgentSettingsPage,
		refreshHash,
	]);

	const Loader = memo(() => {
		return (
			<div
				className={
					'absolute inset-0 grid place-items-center overflow-hidden'
				}
			>
				<div
					className={'absolute inset-0 bg-white/[64%] blur-[10px]'}
				></div>
				<LoaderCircle className={'animate-spin'} />
			</div>
		);
	});

	const DeviceFrame = useMemo(
		() => (activeDevice === 'desktop' ? DesktopFrame : MobileFrame),
		[activeDevice]
	);

	return (
		<div
			className={cn(
				'siteleads-preview-container relative flex flex-col gap-2.5 max-wp-2xl:gap-5 bg-secondary w-[500px] place-items-center border rounded',
				{
					'sticky top-[140px] h-[calc(100dvh-251px)] max-h-[900px] my-7.5 ml-10':
						!asPopover,
					'min-h-[calc(100dvh-112px)] m-0': asPopover,
				},
				className
			)}
		>
			<DynamicBackground />

			{isReady && (
				<>
					{hasActiveChannels && (
						<>
							<DeviceFrame position={position}>
								{!showOn && (
									<div
										className={cn(
											'siteleads-blurred-background absolute inset-0 bg-white/[64%] blur-[10px]'
										)}
									></div>
								)}

								{!isTargetingAndTriggersPage && (
									<>
										{canShowOnDevice && (
											<>
												<iframe
													frameBorder="0"
													title={
														'siteleads-preview-widget'
													}
													className={
														'siteleads-iframe-preview z-10'
													}
													src={previewUrl}
													style={{
														width: '100%',
														//maxWidth: '1400px',
														height: '100%',
														//minHeight: '80dvh',
														border: 0,
														opacity: previewLoaded
															? 1
															: 0,
													}}
													onLoad={() => {
														setPreviewLoaded(true);
													}}
													allow="clipboard-read; clipboard-write"
													sandbox="allow-popups allow-modals allow-same-origin allow-scripts allow-forms allow-popups-to-escape-sandbox"
												/>
												{!previewLoaded && <Loader />}
											</>
										)}
										{!canShowOnDevice && (
											<UnavailableOnDeviceNotice
												activeDevice={activeDevice}
												setActiveDevice={
													setActiveDevice
												}
											/>
										)}
									</>
								)}

								{isTargetingAndTriggersPage && (
									<DisabledOnStep3Notice />
								)}
							</DeviceFrame>

							<IframeBottomNav
								activeDevice={activeDevice}
								setActiveDevice={setActiveDevice}
								setPreviewLoaded={setPreviewLoaded}
								refreshFrame={refreshFrame}
								widgetId={currentWidgetId}
							/>
						</>
					)}

					{!hasActiveChannels && <NoChannelsNotice />}
				</>
			)}

			{!isReady && <Loader />}
		</div>
	);
};

export default withErrorBoundary(_IframeWidgetPreview);
