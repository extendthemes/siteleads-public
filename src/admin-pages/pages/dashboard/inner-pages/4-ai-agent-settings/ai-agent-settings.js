import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { AgentIframe } from '@siteleads/admin-pages/components/iframe';
import { PostMessageModal } from '@siteleads/admin-pages/components/post-messages-modals';
import { ActionCard } from '@siteleads/admin-pages/pages/dashboard/inner-pages/0-welcome/welcome';
import { buildIframeURL } from '@siteleads/admin-pages/pages/utils';
import { useDataHelper, usePageData } from '@siteleads/core';
import { Button } from '@siteleads/shadcn-ui/components/ui/button.jsx';
import { getAssetPath } from '@siteleads/utils';
import { useEffect, useRef, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import CommonTabSettings from '@siteleads/admin-pages/pages/dashboard/components/common-tab-settings';

export default withErrorBoundary(() => {
	const { dataHelper } = useDataHelper();
	const {
		currentPage,
		isCreateAgentModalOpen,
		setIsCreateAgentModalOpen,
		setCreateAgentSource,
		agentDirtyData,
	} = usePageData();
	const aiAgent = dataHelper.getProp('channels.aiAgent');
	const hasAiAgent = aiAgent?.chatbotData?.id;
	const name = dataHelper.getProp('name');
	const [initAvatarName, setInitAvatarName] = useState(null);

	useEffect(() => {
		if (aiAgent?.avatarName && !initAvatarName) {
			setInitAvatarName(aiAgent.avatarName);
		}
	}, [aiAgent, initAvatarName]);
	const iframeRef = useRef(null);

	useEffect(() => {
		if (!agentDirtyData) {
			return;
		}

		const preventLeaveWithoutSave = (event) => {
			if (agentDirtyData) {
				event.preventDefault();
				event.returnValue = '';
				event.stopPropagation();
				return false;
			}
		};

		window.addEventListener('beforeunload', preventLeaveWithoutSave);

		return () => {
			window.removeEventListener('beforeunload', preventLeaveWithoutSave);
		};
	}, [agentDirtyData]);

	useEffect(() => {
		const handleEvent = (event) => {
			if (!event.data?.type) {
				return;
			}

			const { type } = event.data;

			if (type.startsWith('agent-iframe:')) {
				iframeRef.current?.contentWindow.postMessage(event.data, '*');
			}
		};

		window.addEventListener('message', handleEvent);

		return () => {
			window.removeEventListener('message', handleEvent);
		};
	}, []);

	if (!hasAiAgent || isCreateAgentModalOpen) {
		return (
			<div className={'flex justify-center my-7.5'}>
				<ActionCard
					title={__('AI Chat Agent', 'siteleads')}
					description={__(
						'Your always-on WordPress support agent',
						'siteleads'
					)}
					image={getAssetPath('/images/ai-agent.png')}
					items={[
						__(
							'Show targeted content based on visitor behavior',
							'siteleads'
						),
						__('Customize look, channels, and timing', 'siteleads'),
						__('Simple analytics and reporting', 'siteleads'),
						__(
							'WordPress-friendly, set up in minutes',
							'siteleads'
						),
					]}
					actionButton={
						<Button
							variant={'agent'}
							size="lg"
							className="px-6"
							onClick={() => {
								setCreateAgentSource(currentPage.path);
								setIsCreateAgentModalOpen(true);
							}}
						>
							{__('Create AI Assistant', 'siteleads')}
						</Button>
					}
				/>
			</div>
		);
	}

	return (
		<div className="agent-settings-inner-page flex flex-col items-center justify-center relative siteleads-agent-settings-step siteleads_container pt-[30px] gap-1">
			<CommonTabSettings />

			<AgentIframe
				key={'sl-agent-iframe' + initAvatarName?.toString()}
				src={buildIframeURL(
					`iframe/agent/${aiAgent?.chatbotData?.id}`,
					{
						//agentName: initAvatarName, https://mantis.iconvert.pro/view.php?id=60627#c49940
						'ui-bubble-toast': '1',
					}
				)}
				autoHeight={true}
				loader={
					<AgentIframe.Loader
						className={'py-[30vh]'}
						label={__(
							'Loading AI Assistant Settings…',
							'siteleads'
						)}
					/>
				}
				style={{
					minHeight: 'calc( 100vh - 340px)',
				}}
				ref={iframeRef}
			/>

			<PostMessageModal
				name={'agent-add-links'}
				modalProps={{
					title: __('Add website pages to AI Assistant', 'siteleads'),
				}}
				render={(data, close) => (
					<AgentIframe
						src={buildIframeURL(
							`iframe/modals/website-pages/${aiAgent?.chatbotData?.id}`,
							{
								widgetName: name,
								source: data?.source || '',
							}
						)}
						className={'w-[70vw] max-w-[1200px] min-h-[50vh]'}
						autoHeight={true}
						loader={
							<AgentIframe.Loader
								className={'h-full'}
								label={__(
									'Loading available links…',
									'siteleads'
								)}
							/>
						}
					/>
				)}
			/>

			<PostMessageModal
				name={'agent-add-faq'}
				modalProps={{
					title: __('Add predefined question', 'siteleads'),
				}}
				render={(data, close) => (
					<AgentIframe
						src={buildIframeURL(
							`iframe/modals/faq/${aiAgent?.chatbotData?.id}`,
							{
								widgetName: name,
								source: data?.source || '',
							}
						)}
						className={
							'w-[70vw] max-w-[min(600px,70vw)] min-h-[350px]'
						}
						autoHeight={true}
						loader={
							<AgentIframe.Loader
								className={'h-full'}
								label={__('Loading FAQ form…', 'siteleads')}
							/>
						}
					/>
				)}
			/>

			<PostMessageModal
				name={'agent-edit-faq'}
				modalProps={{
					title: __('Edit FAQ', 'siteleads'),
				}}
				render={(data, close) => (
					<AgentIframe
						src={buildIframeURL(
							`iframe/modals/faq/${aiAgent?.chatbotData?.id}`,
							{
								widgetName: name,
								faqId: data?.faqId || '',
							}
						)}
						className={'w-[70vw] max-w-[1200px] min-h-[50vh]'}
						autoHeight={true}
						loader={
							<AgentIframe.Loader
								className={'h-full'}
								label={__('Loading FAQ form…', 'siteleads')}
							/>
						}
					/>
				)}
			/>
		</div>
	);
});
