import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { Icon } from '@wordpress/components';
import { useDataHelper, usePageData } from '@siteleads/core';
import { Card, CardContent } from '@siteleads/shadcn-ui/components/ui/card';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import { channelIconsByName } from '@siteleads/admin-pages/pages/config';
import { IconSwapAnimator, RobotIcon } from '@siteleads/icons';
import { IS_AI_AVAILABLE } from '@siteleads/utils';

const AddAgentCard = () => {
	const {
		setCreateAgentSource,
		currentPage,
		setIsCreateAgentModalOpen,
		changePageTo,
	} = usePageData();
	const { dataHelper } = useDataHelper();
	const aiAgent = dataHelper.getProp('channels.aiAgent');
	const hasAiAgent = IS_AI_AVAILABLE && !!aiAgent?.chatbotData?.id;

	let pitch = __(
		'Install for FREE and start capturing leads 24/7.',
		'siteleads'
	);
	let addLabel = __('Add AI Assistant', 'siteleads');
	// The AI Assistant is a PRO feature: the button opens the upgrade modal.
	pitch = __(
		'A PRO feature: answers your visitors and captures leads 24/7.',
		'siteleads'
	);
	addLabel = __('Unlock with PRO', 'siteleads');

	const removeAiAgent = () => {
		dataHelper.setProp('channels.aiAgent.enabled', false);
		dataHelper.setProp('channels.aiAgent.chatbotData', null);
		dataHelper.setProp('isTryingAgent', false);
		dataHelper.setProp('isTryingAgentWithChannels', false);

		const activeChannels = dataHelper.getProp('activeChannels');
		activeChannels.splice(activeChannels.indexOf('aiAgent'), 1);
		dataHelper.setProp('activeChannels', activeChannels);

		const channelOrder = dataHelper.getProp('channelsOrder');
		channelOrder.splice(channelOrder.indexOf('aiAgent'), 1);
		dataHelper.setProp('channelsOrder', channelOrder);
	};

	return (
		<Card className={cn('flex bg-secondary items-center h-max w-[295px]')}>
			<CardContent className={'p-4 min-h-[192px] flex flex-col'}>
				<div
					className={
						'flex flex-col flex-grow gap-3 h-full justify-between'
					}
				>
					<div
						className={'flex flex-col flex-grow gap-2 items-start'}
					>
						<div className={'flex gap-3 items-center'}>
							<div
								className={cn(
									'h-10 w-10 rounded-full flex items-center justify-center',
									{
										'shadow-lg': hasAiAgent,
										'bg-assistant': hasAiAgent,
										'bg-[#a5a9b0]': !hasAiAgent,
									}
								)}
							>
								{hasAiAgent && (
									<Icon
										icon={channelIconsByName.aiAgent}
										size={24}
									/>
								)}

								{!hasAiAgent && (
									<IconSwapAnimator
										icons={[
											channelIconsByName.aiAgent,
											RobotIcon,
										]}
										size={24}
									/>
								)}
							</div>
							<h2
								className={cn(
									'!m-0 !text-xl !font-bold !text-foreground flex-grow'
								)}
							>
								{__('AI Assistant', 'siteleads')}
							</h2>
						</div>

						<div
							className={
								'flex flex-col flex-grow h-full items-center justify-center'
							}
						>
							<p
								className={cn(
									'!m-0 text-muted-foreground text-base'
								)}
							>
								{hasAiAgent
									? __(
											'Your AI Assistant is active and ready to engage visitors 24/7.',
											'siteleads'
									  )
									: pitch}
							</p>
						</div>
					</div>

					{hasAiAgent && (
						<Button
							variant={'outline'}
							size={'lg'}
							className={cn(
								'w-full !font-medium !text-sm bg-[#F6F6F6]',
								{}
							)}
							onClick={removeAiAgent}
						>
							{__('Remove', 'siteleads')}
						</Button>
					)}

					{!hasAiAgent && (
						<Button
							variant={'agent'}
							size={'lg'}
							className={cn('w-full !font-medium !text-sm', {})}
							onClick={() => {
								if (hasAiAgent) {
									changePageTo('agent-settings');
								} else {
									setCreateAgentSource(currentPage.path);
									setIsCreateAgentModalOpen(true);
								}
							}}
						>
							{addLabel}
						</Button>
					)}
				</div>
			</CardContent>
		</Card>
	);
};

export default withErrorBoundary(AddAgentCard);
