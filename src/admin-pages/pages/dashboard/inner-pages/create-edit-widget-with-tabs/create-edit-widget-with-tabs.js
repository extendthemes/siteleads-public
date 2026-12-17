import { useEffect, useState } from '@wordpress/element';
import {
	Tabs,
	TabsList,
	TabsTrigger,
	TabsContent,
} from '@siteleads/shadcn-ui/components/ui/tabs.jsx';
import {
	LayoutDashboard,
	PaintbrushVertical,
	LocateFixed,
	Bot,
	Crown,
} from 'lucide-react';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from '@siteleads/shadcn-ui/components/ui/card.jsx';
import ChannelSelection from '@siteleads/admin-pages/pages/dashboard/inner-pages/1-channel-selection/channel-selection';
import VisualCustomization from '@siteleads/admin-pages/pages/dashboard/inner-pages/2-visual-customization/visual-customization';
import TargetingAndTriggers from '@siteleads/admin-pages/pages/dashboard/inner-pages/3-targeting-and-triggers/_targeting-and-triggers';
import AiAgentSettings from '@siteleads/admin-pages/pages/dashboard/inner-pages/4-ai-agent-settings/ai-agent-settings';
import { IS_AI_AVAILABLE, getSearchParam } from '@siteleads/utils';
import { useDataHelper, usePageData, usePluginData } from '@siteleads/core';
import IframeWidgetPreview from '@siteleads/admin-pages/components/widget-preview/iframe-widget-preview';
import TabContentSkeleton from '@siteleads/admin-pages/pages/dashboard/inner-pages/create-edit-widget-with-tabs/tab-content-skeleton';
import SidePreview from '@siteleads/admin-pages/pages/dashboard/inner-pages/create-edit-widget-with-tabs/side-preview';
import { useValidationContext } from '@siteleads/admin-pages/pages/context';
import { __ } from '@wordpress/i18n';
import AiAgentUpgrade from '@siteleads/admin-pages/pages/dashboard/inner-pages/4-ai-agent-settings/ai-agent-upgrade';
import TooltipWrapper from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';

const widgetFlowTabs = [
	{
		key: 'channel-selection',
		label: __('Channel selection', 'siteleads'),
		icon: <LayoutDashboard className="mb-0" size={18} />,
		description: __('Step 1', 'siteleads'),
		content: <ChannelSelection />,
		tooltip: __(
			'Select and customize your preferred contact channels.',
			'siteleads'
		),
	},
	{
		key: 'visual-customization',
		label: __('Visual Customization', 'siteleads'),
		icon: <PaintbrushVertical className="mb-0" size={18} />,
		description: __('Step 2', 'siteleads'),
		content: <VisualCustomization />,
		tooltip: __(
			'Customize the widget’s design and appearance on desktop & mobile.',
			'siteleads'
		),
	},
	{
		key: 'targeting-and-triggers',
		label: __('Targeting & Display Triggers', 'siteleads'),
		icon: <LocateFixed className="mb-0" size={18} />,
		description: __('Step 3', 'siteleads'),
		content: <TargetingAndTriggers />,
		tooltip: __('Control where and when the widget appears.', 'siteleads'),
	},
	{
		key: 'agent-settings',
		label: __('AI Assistant Settings', 'siteleads'),
		icon: <Bot className="mb-0" size={18} />,
		description: __('Step 4', 'siteleads'),
		// The AI Assistant is a PRO feature: the free plugin marks the tab with a PRO badge.
		isPro: !IS_AI_AVAILABLE,
		content: <AiAgentSettings />,
		tooltip: __(
			'Configure AI behavior and lead collection logic.',
			'siteleads'
		),
	},
];

export default withErrorBoundary(() => {
	const [activeTab, setActiveTab] = useState(null);
	const { isReady } = usePluginData();
	const {
		currentPage,
		changePageTo,
		agentDirtyData,
		setAgentDirtyData,
		currentWidgetId,
	} = usePageData();
	const { dataHelper } = useDataHelper();
	const hasActiveChannels =
		dataHelper.getProp('activeChannels', [])?.length > 0;
	const { saveWithValidation } = useValidationContext();
	const hasAiAgent =
		IS_AI_AVAILABLE &&
		!!dataHelper.getProp('channels.aiAgent.chatbotData.id');

	// Update tabData depending on currentFlow
	useEffect(() => {
		if (!currentWidgetId) {
			changePageTo('widgets');
			return;
		}

		if (!widgetFlowTabs) {
			return;
		}

		const innerPage = getSearchParam('inner_page');

		if (currentPage?.path) {
			setActiveTab(currentPage.path);
		} else if (innerPage) {
			setActiveTab(innerPage);
		} else {
			setActiveTab('channel-selection');
		}
	}, [changePageTo, currentPage.path, currentWidgetId]);

	if (!activeTab || !widgetFlowTabs) {
		return null;
	}

	// The AI Assistant tab without an assistant: create one (PRO), or the upgrade screen (free).
	let noAgentContent;
	noAgentContent = <AiAgentUpgrade />;

	return (
		<div className="flex flex-col bg-background">
			<Tabs
				value={activeTab}
				onValueChange={(value) => {
					setActiveTab(value);
				}}
				className="w-full p-0 "
			>
				<TabsList className="flex justify-start gap-4 bg-secondary flex-wrap h-auto min-h-[111px] py-4 wp-lg:py-0 px-3 lg:px-5 z-20">
					{widgetFlowTabs?.map((tab) => (
						<TooltipWrapper
							tooltip={tab.tooltip}
							key={tab.key}
							className={'translate-x-0'}
						>
							<TabsTrigger
								value={tab.key}
								className={cn(
									`siteleads-tab-trigger flex flex-col items-start flex-1 wp-lg:flex-0 transition-all !bg-transparent p-0 !shadow-none`
								)}
								onMouseDown={(e) => {
									e.preventDefault();
									e.stopPropagation();

									if (
										!hasActiveChannels &&
										tab.key !== 'channel-selection'
									) {
										return;
									}

									if (
										agentDirtyData &&
										currentPage.path === 'agent-settings' &&
										tab.key !== currentPage.path
									) {
										if (
											!confirm(
												'You have unsaved changes. Save them before leaving this page?'
											)
										) {
											return;
										}
										setAgentDirtyData();
										saveWithValidation();
									}

									changePageTo(tab.key);
								}}
								disabled={
									!hasActiveChannels &&
									tab.key !== 'channel-selection'
								}
							>
								<Card
									className={cn(
										'flex flex-col justify-between px-3.5 py-2.5 w-full min-w-max wp-lg:min-w-[270px] uppercase tracking-wide rounded-md shadow-[0px_25px_45px_-25px_#00000026]',
										{
											'border-transparent shadow-transparent bg-transparent hover:bg-background hover:text-primary':
												activeTab !== tab.key,
										}
									)}
								>
									<CardHeader className="flex flex-row items-center gap-4 p-0 mb-2">
										{tab?.icon && (
											<div className="text-3xl mb-0">
												{tab.icon}
											</div>
										)}
										<CardTitle
											className={
												'text-sm wp-lg-text-base tracking-[0.15px]'
											}
										>
											{tab.label}
										</CardTitle>
										{tab?.isPro && (
											<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F3E8FF] text-[#7E22CE] text-xs font-semibold normal-case">
												<Crown className="w-3 h-3" />
												{__('PRO', 'siteleads')}
											</span>
										)}
									</CardHeader>
									<CardContent className={'p-0'}>
										{tab?.description && (
											<p className="!m-0 !text-muted-foreground px-8.5 text-left normal-case">
												{tab.description}
											</p>
										)}
									</CardContent>
								</Card>
							</TabsTrigger>
						</TooltipWrapper>
					))}
					<div className="hidden wp-lg:block wp-lg:flex-1" />
				</TabsList>

				{(hasAiAgent || activeTab !== 'agent-settings') && (
					<div className={'flex flex-wrap spacing-x-10'}>
						{widgetFlowTabs?.map((tab) => (
							<TabsContent
								key={tab.key}
								value={tab.key}
								className={cn(
									`siteleads-tab-${tab.key} bg-background mt-0 pl-3 pr-3 xl:pl-5 xl-pr-0 py-7.5 w-full max-w-[1170px]`,
									{
										'p-0 pr-3':
											tab.key === 'agent-settings',
									}
								)}
							>
								{isReady && tab.content}
								{!isReady && <TabContentSkeleton />}
							</TabsContent>
						))}

						<div className={'max-wp-3xl:hidden'}>
							<IframeWidgetPreview className={'min-h-[720px]'} />
						</div>

						<SidePreview />
					</div>
				)}

				{!hasAiAgent &&
					activeTab === 'agent-settings' &&
					noAgentContent}
			</Tabs>
		</div>
	);
});
