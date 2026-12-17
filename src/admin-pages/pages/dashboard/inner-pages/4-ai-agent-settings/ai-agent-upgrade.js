import { __ } from '@wordpress/i18n';
import { Icon } from '@wordpress/components';
import { Crown } from 'lucide-react';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import { getAssetPath } from '@siteleads/utils';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import {
	getUpgradeUrl,
	PRO_FEATURES,
} from '@siteleads/admin-pages/components/pro-features/utils';

/**
 * The AI Assistant tab of the free plugin: the AI Assistant is a PRO feature.
 */
const AiAgentUpgrade = () => {
	const { feature, headline, message, imageUrl, featureBenefits } =
		PRO_FEATURES.ai_assistant;

	return (
		<div className="siteleads-ai-agent-upgrade siteleads_container flex justify-center pt-[30px] pb-10">
			<div
				className="flex flex-wrap items-center w-full max-w-[1120px] rounded-[10px] overflow-hidden bg-center bg-cover bg-no-repeat shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]"
				style={{
					backgroundImage: `url(${getAssetPath(
						'images/backgrounds/analytics-upgrade-pro.webp'
					)})`,
				}}
			>
				<div className="p-3 w-[496px] max-w-full shrink-0">
					<div className="flex flex-col gap-6 p-6 bg-white/90 rounded-md">
						<div className="flex flex-col gap-2 items-start">
							<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F3E8FF] text-[#7E22CE] text-xs font-semibold">
								<Crown className="w-3 h-3" />
								{__('PRO', 'siteleads')}
							</span>
							<h2 className="!m-0 leading-[1.2] !text-xl !text-[#0A0A0A] !font-semibold">
								{headline}
							</h2>
							<p className="!m-0 !text-sm !text-[#737373]">
								{message}
							</p>
						</div>

						<ul className="m-0 flex flex-col gap-3">
							{featureBenefits.map((benefit) => (
								<li
									key={benefit.text}
									className="flex items-center gap-2.5 px-2.5 py-3 m-0 h-[41px] rounded-md bg-gradient-to-r from-white to-white/0"
								>
									<Icon
										icon={<benefit.icon />}
										size={18}
										className="text-[#525252]"
									/>
									<span className="text-sm font-medium text-[#171717]">
										{benefit.text}
									</span>
								</li>
							))}
						</ul>

						<div>
							<a
								href={getUpgradeUrl(feature)}
								target="_blank"
								rel="noreferrer"
							>
								<Button variant="default">
									<Crown className="w-4 h-4" />
									<span>
										{__(
											'Upgrade to PRO for the AI Assistant',
											'siteleads'
										)}
									</span>
								</Button>
							</a>
						</div>
					</div>
				</div>

				<div className="flex flex-1 justify-center items-center min-w-[280px] p-6">
					<img
						src={imageUrl}
						alt={__(
							'The AI Assistant answering a visitor and collecting their contact details',
							'siteleads'
						)}
						className="block max-w-full h-auto max-h-[480px]"
					/>
				</div>
			</div>
		</div>
	);
};

export default withErrorBoundary(AiAgentUpgrade);
