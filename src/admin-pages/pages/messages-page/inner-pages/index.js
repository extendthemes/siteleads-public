import { useDataHelper, usePageData, usePluginData } from '@siteleads/core';
import _ from 'lodash';
import { __ } from '@wordpress/i18n';
import { buildIframeURL } from '../../utils';
import { getSearchParam } from '@siteleads/utils';
import NoWidgetsPlaceholder from '@siteleads/admin-pages/pages/analytics-page/no-widgets-placeholder';
import { FullPageBlurryLoader } from '@siteleads/shadcn-ui/components/wrapped/blurry-loader';
import { useMemo } from '@wordpress/element';
import { AgentIframe } from '@siteleads/admin-pages/components/iframe';

const benefits = [
	__(
		'See every conversation your AI Assistant has with visitors, in real time',
		'siteleads'
	),
	__(
		'Understand what your visitors are asking, refine your AI Assistant and convert more',
		'siteleads'
	),
	__(
		"Never miss a visitor interaction, even when you're offline",
		'siteleads'
	),
];

const TitleMessages = () => {
	return (
		<>
			<h1
				className={'sl-welcome-title  !text-foreground leading-none'}
				dangerouslySetInnerHTML={{
					__html: __(
						'<strong>No conversations</strong> yet',
						'siteleads'
					),
				}}
			/>
			<p
				className={
					'sl-welcome-subtitle !font-medium !m-0 text-center !text-muted-foreground'
				}
			>
				{__(
					'See what your visitors are interested in and how leads are being captured.',
					'siteleads'
				)}
			</p>
		</>
	);
};

export default function MessagesInnerPage() {
	const { dataHelper } = useDataHelper();
	const { pluginData } = usePluginData();
	const { isRedirecting, setIsRedirecting } = usePageData();
	const widgetIds = dataHelper.getProp('ids', []);

	// Get params from URL
	const widgetId = getSearchParam('widgetId');
	const conversationId = getSearchParam('conversationId');

	const agentsList = useMemo(() => {
		if (!widgetIds?.length) {
			return [];
		}

		return widgetIds
			.map((id) => {
				const chatbotData = _.get(
					pluginData?.[id],
					'props.channels.aiAgent.chatbotData',
					null
				);

				if (
					!_.isEmpty(chatbotData) /* &&
					chatbotData.name &&
					chatbotData.id */
				) {
					return {
						label: chatbotData.name,
						value: chatbotData.id,
					};
				}

				return null;
			})
			.filter((agent) => !!agent);
	}, [widgetIds, pluginData]);

	// Build iframe URL with query params
	const iframeParams = {};
	if (conversationId) {
		iframeParams.conversationId = conversationId;
	}

	const agentId = useMemo(
		() => widgetId || agentsList[0]?.value,
		[widgetId, agentsList]
	);

	if (isRedirecting) {
		return <FullPageBlurryLoader />;
	}

	if (!agentsList?.length) {
		return (
			<div className="absolute siteleads-admin-min-fh inset-0 z-50 siteleads-hide-wp-footer">
				<NoWidgetsPlaceholder
					title={TitleMessages}
					hasHeader={false}
					benefits={benefits}
					canCreateAgent={true}
					// onCreateAgent={() => setIsRedirecting(true)}
					source={'messages'}
				/>
			</div>
		);
	}

	return (
		<div className={''}>
			{agentsList?.length > 0 && agentId && (
				<AgentIframe
					src={buildIframeURL(
						`iframe/agent/${agentId}/messages`,
						iframeParams
					)}
					autoHeight={true}
					style={{
						minHeight:
							'calc(var(--siteleads-admin-min-fh, 0) - 120px)',
					}}
					allow="clipboard-read; clipboard-write"
					sandbox="allow-downloads allow-popups allow-modals allow-same-origin allow-scripts allow-forms allow-popups-to-escape-sandbox allow-top-navigation allow-top-navigation-by-user-activation"
					loader={<FullPageBlurryLoader />}
				/>
			)}
			{!agentsList?.length && (
				<p className="siteleads-no-agents-message !m-10">
					{__(
						'No AI Chat Agents found. Please create an AI Chat Agent to manage messages.',
						'siteleads'
					)}
				</p>
			)}
		</div>
	);
}
