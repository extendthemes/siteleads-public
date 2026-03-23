import { buildIframeURL } from '../../utils';
import { AgentIframe } from '@siteleads/admin-pages/components/iframe';
import { useDataHelper } from '@siteleads/core';
import { PostMessageModal } from '@siteleads/admin-pages/components/post-messages-modals';
import { __ } from '@wordpress/i18n';
import { FullPageBlurryLoader } from '@siteleads/shadcn-ui/components/wrapped/blurry-loader';

export default function MyAccountInnerPage() {
	const { dataHelper } = useDataHelper();
	const widgetIds = dataHelper.getProp('ids', []);
	const widgetsCount = widgetIds?.length || 0;

	return (
		<div className={''}>
			<div className={'w-full h-full bg-background'}>
				<div
					style={{
						width: '100%',
						minHeight: 'calc(100dvh - 145px)',
						border: 0,
					}}
				>
					<AgentIframe
						src={buildIframeURL('iframe/account/billing', {
							widgetsCount,
							'ui-bubble-toast': '1',
						})}
						style={{
							minHeight: 'calc(100dvh - 145px)',
						}}
						autoHeight={true}
						loader={<FullPageBlurryLoader />}
					/>
					<PostMessageModal
						name={'agent-delete'}
						modalProps={{
							className: 'sl-dialog-delete-chatbot',
							title: __(
								"You're about to delete your AI Assistant",
								'siteleads'
							),
						}}
						render={(data, close) => (
							<AgentIframe
								src={buildIframeURL(
									`iframe/modals/agent-delete/${data?.agentId}`,
									{
										widgetName: data?.name,
										agentId: data?.agentId || '',
									}
								)}
								className={
									'w-[480px] max-w-[480px] min-h-[300px]'
								}
								autoHeight={true}
								loader={
									<AgentIframe.Loader
										className={'h-full min-h-[300px]'}
										label={__(
											'Loading deletion form…',
											'siteleads'
										)}
									/>
								}
							/>
						)}
					/>
				</div>
			</div>
		</div>
	);
}
