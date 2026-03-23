import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { openProModal } from '@siteleads/admin-pages/components/pro-features/pro-modal';
import {
	getUpgradeUrl,
	PRO_FEATURES,
} from '@siteleads/admin-pages/components/pro-features/utils';
import { channelIconsByName } from '@siteleads/admin-pages/pages/config';
import { usePageData, usePluginData } from '@siteleads/core';
import { IconSwapAnimator, RobotIcon } from '@siteleads/icons';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import { Card, CardContent } from '@siteleads/shadcn-ui/components/ui/card';
import { useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { BotIcon, CheckCircle2, Crown, XIcon } from 'lucide-react';

const ProCards = () => {
	const {
		setIsCreateAgentModalOpen,
		setCreateAgentSource,
		setCurrentWidgetId,
	} = usePageData();
	const [showUpgrade, setShowUpgrade] = useState(true);
	const [showAddAIAgent, setShowAddAIAgent] = useState(true);

	const { hasAgents, firstWidgetId } = usePluginData();

	const onAddAIAgent = () => {
		if (hasAgents) {
			return openProModal(PRO_FEATURES.agents_add_more);
		}

		if (firstWidgetId) {
			setCurrentWidgetId(firstWidgetId);
			return setTimeout(() => {
				setCreateAgentSource('external');
				setIsCreateAgentModalOpen(true);
			}, 0);
		}
		setCreateAgentSource?.('external');
		setIsCreateAgentModalOpen?.(true);
	};

	return (
		<div className="flex flex-col gap-5 mb-6 mt-15">
			{/* Card A: Add AI Assistant banner */}
			{showUpgrade && !hasAgents && (
				<>
					<Card className="border-1 bg-[var(--contrast)]/5 text-foreground">
						<CardContent className="p-5 pr-8 flex items-center gap-10 justify-between relative">
							<div className="absolute top-0 right-0">
								<Button
									variant="ghost"
									size="icon"
									onClick={() => setShowUpgrade(false)}
									className="text-muted-foreground hover:bg-transparent p-0"
								>
									<XIcon size={16} />
								</Button>
							</div>
							<div className="flex flex-col gap-2.5">
								<div className={'flex items-center gap-2.5'}>
									<IconSwapAnimator
										icons={[
											channelIconsByName.aiAgent,
											RobotIcon,
										]}
										className={'text-contrast'}
										style={{
											'--sl-channels-icon-color':
												'var(--contrast)',
										}}
										size={24}
									/>
									<span className="text-md font-semibold">
										{__(
											"You can't be online 24/7. Your AI Assistant can.",
											'siteleads'
										)}
									</span>
								</div>
								<div className="text-muted-foreground text-sm">
									{__(
										'Add AI-powered responses to handle customer inquiries automatically, reduce response times, and improve customer satisfaction.',
										'siteleads'
									)}
								</div>
							</div>

							<div>
								<Button
									variant={'agent'}
									onClick={onAddAIAgent}
								>
									<BotIcon />
									{__('Add AI Assistant', 'siteleads')}
								</Button>
							</div>
						</CardContent>
					</Card>
				</>
			)}

			{/* Card B: Upgrade to Pro */}
			{
				showAddAIAgent && (
					<Card className="border-1 bg-[var(--contrast)]/5 text-foreground">
						<CardContent className="p-5 pr-8 relative flex items-center gap-10">
							<div className="absolute top-0 right-0">
								<Button
									variant="ghost"
									size="icon"
									onClick={() => setShowAddAIAgent(false)}
									className="text-muted-foreground hover:bg-transparent p-0"
								>
									<XIcon size={16} />
								</Button>
							</div>
							<div className="flex flex-col gap-2.5">
								<div className={'flex items-center gap-2.5'}>
									<Crown
										size={24}
										className={'text-[var(--contrast)]'}
									/>
									<span className="text-md font-semibold">
										{__('Upgrade to PRO Plan', 'siteleads')}
									</span>
								</div>
								<div className="text-muted-foreground text-sm">
									{__(
										'Ready to unlock more features and higher limits?',
										'siteleads'
									)}
								</div>
							</div>

							<div className="flex flex-col flex-1 gap-2.5">
								<span className="text-md">
									{__(
										'Unlock features that help you grow',
										'siteleads'
									)}
								</span>
								<div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
									{[
										__('Advanced Targeting', 'siteleads'),
										__(
											'Eye-Catching Greeting',
											'siteleads'
										),
										__('Mobile-First Layouts', 'siteleads'),
										__('Scheduling', 'siteleads'),
										__('More Leads', 'siteleads'),
									].map((label) => (
										<div
											key={label}
											className="flex items-center gap-1"
										>
											<CheckCircle2
												size={16}
												className={'text-[#07C0AC]'}
											/>
											<span
												className={
													'text-muted-foreground'
												}
											>
												{label}
											</span>
										</div>
									))}
								</div>
							</div>

							<div>
								<Button variant="default" asChild>
									<a
										href={getUpgradeUrl(
											'dashboard_widget-card'
										)}
										className={'!text-white'}
										target="_blank"
										rel="noreferrer"
									>
										<Crown />
										{__('Upgrade to PRO', 'siteleads')}
									</a>
								</Button>
							</div>
						</CardContent>
					</Card>
				)
			}
		</div>
	);
};

export default withErrorBoundary(ProCards);
