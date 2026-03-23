import { useDataHelper, usePageData, usePluginData } from '@siteleads/core';
import _ from 'lodash';
import { __ } from '@wordpress/i18n';
import { buildIframeURL } from '../../utils';
import { AgentIframe } from '@siteleads/admin-pages/components/iframe';
import { getSearchParam } from '@siteleads/utils';
import NoWidgetsPlaceholder from '@siteleads/admin-pages/pages/analytics-page/no-widgets-placeholder';
import { FullPageBlurryLoader } from '@siteleads/shadcn-ui/components/wrapped/blurry-loader';

const benefits = [
	__(
		'Every lead your AI Assistant captures comes with name, contact details, and context',
		'siteleads'
	),
	__(
		"Know exactly who's interested. Reach out before they go to a competitor",
		'siteleads'
	),
	__(
		'Build a contact list that grows your business on autopilot',
		'siteleads'
	),
];

const TitleLeads = () => {
	return (
		<>
			<h1
				className={'sl-welcome-title  !text-foreground leading-none'}
				dangerouslySetInnerHTML={{
					__html: __(
						'<strong>No leads</strong> captured yet',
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
					'Set up an AI Assistant and it will collect contact details from every interested visitor.',
					'siteleads'
				)}
				<br />
				{__(
					'Reach out, follow up, and grow your business!',
					'siteleads'
				)}
			</p>
		</>
	);
};

export default function ManageLeadsInnerPage() {
	const { dataHelper } = useDataHelper();
	const { pluginData } = usePluginData();
	const { isRedirecting, setIsRedirecting } = usePageData();
	const widgetIds = dataHelper.getProp('ids', []);

	// Get params from URL
	const widgetId = getSearchParam('widgetId');
	const leadId = getSearchParam('leadId');

	const agentsList =
		widgetIds?.length > 0
			? widgetIds
					.map((id) => {
						const chatbotData = _.get(
							pluginData?.[id],
							'props.channels.aiAgent.chatbotData',
							null
						);
						const agentEnabled = _.get(
							pluginData?.[id],
							'props.channels.aiAgent.enabled',
							null
						);

						if (agentEnabled && chatbotData) {
							return {
								label: chatbotData.name,
								value: chatbotData.id,
							};
						}

						return null;
					})
					.filter((agent) => !!agent)
			: [];

	// Build iframe URL with query params
	const iframeParams = {};
	if (leadId) {
		iframeParams.leadId = leadId;
	}

	const agentId = widgetId || agentsList[0]?.value;

	if (isRedirecting) {
		return <FullPageBlurryLoader />;
	}

	if (!agentsList || agentsList.length === 0) {
		return (
			<div className="absolute siteleads-admin-min-fh inset-0 z-50 siteleads-hide-wp-footer">
				<NoWidgetsPlaceholder
					title={TitleLeads}
					hasHeader={false}
					benefits={benefits}
					canCreateAgent={true}
					// onCreateAgent={() => setIsRedirecting(true)}
					source={'external'}
				/>
			</div>
		);
	}

	return (
		<div className={''}>
			{agentsList?.length > 0 && agentId && (
				<div
					style={{
						width: '100%',
						//height: '100%',
						minHeight: 'calc(100dvh - 145px)', // minus (header + padding bottom)
						border: 0,
					}}
				>
					<AgentIframe
						src={buildIframeURL(
							`iframe/agent/${agentId}/leads`,
							iframeParams
						)}
						style={{
							minHeight: 'calc(100dvh - 145px)', // minus (header + padding bottom)
						}}
						autoHeight={true}
						loader={<FullPageBlurryLoader />}
					/>
				</div>
			)}
			{!agentsList?.length && (
				<p className="siteleads-no-agents-message !m-10">
					{__(
						'No AI Chat Agents found. Please create an AI Chat Agent to manage leads.',
						'siteleads'
					)}
				</p>
			)}
		</div>
	);
}
