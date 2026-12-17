import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { __ } from '@wordpress/i18n';
import {
	Card,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from '@siteleads/shadcn-ui/components/ui/card';
import { Icon } from '@wordpress/components';
import { AiAgentMessages } from '@siteleads/icons';
import { Bot, Crown } from 'lucide-react';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import {
	IS_AI_AVAILABLE,
	getAssetPath,
	updateSearchParams,
} from '@siteleads/utils';
import { getUpgradeUrl } from '@siteleads/admin-pages/components/pro-features/utils';
import { usePageData, usePluginData } from '@siteleads/core';
import { useState, useEffect } from '@wordpress/element';
import { cn } from '@siteleads/shadcn-ui/lib/utils';

const bgUrl = getAssetPath('images/backgrounds/bg-welcome.webp');
const bgLeftUrl = getAssetPath('images/backgrounds/bg-left.webp');
const bgRightUrl = getAssetPath('images/backgrounds/bg-right.webp');

const flows = [
	{
		title: __('Start with a Contact Widget', 'siteleads'),
		description: __(
			'Connect with your customers on the platforms they love, like WhatsApp, Messenger, and Telegram, all in one stylish widget.',
			'siteleads'
		),
		benefits: [
			__(
				'Connect with visitors through the channel they already use',
				'siteleads'
			),
			__(
				'Supports WhatsApp, Messenger, Telegram, phone, email, and more',
				'siteleads'
			),
			__(
				'Add team members and set their availability schedules',
				'siteleads'
			),
		],
		buttonText: __('Start with Contact Widget', 'siteleads'),
		icon: AiAgentMessages,
		color: '#A041F7',
		bgImage: bgLeftUrl,
		bgClassName: 'right-100',
	},
	{
		title: __('Start with an AI Assistant', 'siteleads'),
		description: __(
			'Engage visitors, capture leads, and automate support 24/7 with a WordPress-ready chat widget trained on your data.',
			'siteleads'
		),
		benefits: [
			__(
				'Learns from your website content and documents you upload',
				'siteleads'
			),
			__(
				"Answers your visitors' most common questions instantly",
				'siteleads'
			),
			__(
				"Chats with visitors and captures leads while you're offline",
				'siteleads'
			),
		],
		// The AI Assistant is a PRO feature: in the free plugin the card links to the upgrade page.
		buttonText: IS_AI_AVAILABLE
			? __('Start with AI Assistant', 'siteleads')
			: __('Get the AI Assistant with PRO', 'siteleads'),
		icon: Bot,
		isAgent: true,
		isPro: !IS_AI_AVAILABLE,
		color: '#2758E5',
		bgImage: bgRightUrl,
		bgClassName: 'left-100',
	},
];

const commonBgStyles = {
	backgroundPosition: 'center',
	backgroundSize: 'cover',
	backgroundRepeat: 'no-repeat',
};

export const AbsoluteSiteleadsLogo = () => {
	return (
		<div className={'siteleads-absolute-logo absolute top-7.5 left-10'}>
			<img
				src={getAssetPath('/icons/logo.svg')}
				width={148}
				height={25}
				alt="Logo"
			/>
		</div>
	);
};

const Title = () => {
	return (
		<div className={'flex flex-col'}>
			<span
				className={
					'sl-welcome-motto text-contrast uppercase tracking-widest'
				}
			>
				{__('Welcome to Siteleads', 'siteleads')}
			</span>
			<h1
				className={'sl-welcome-title  !text-foreground leading-none'}
				dangerouslySetInnerHTML={{
					__html: __(
						'Time to turn <strong>visitors</strong> into <strong>leads</strong>',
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
					'Your website already gets visitors. SiteLeads makes sure more of them reach you.',
					'siteleads'
				)}
				<br />
				{__(
					'Through usual channels, like WhatsApp, or an AI Assistant that captures leads while you sleep.',
					'siteleads'
				)}
			</p>
		</div>
	);
};

const NoWidgetsPlaceholder = ({ title = Title, onCreateAgent }) => {
	const { initNewWidget } = usePluginData();
	const {
		setIsRedirecting,
		setCurrentWidgetId,
		setIsEditingWidget,
		setIsCreateAgentModalOpen,
		setCreateAgentSource,
	} = usePageData();

	const [loadedImages, setLoadedImages] = useState(false);

	useEffect(() => {
		async function preloadImages(urls) {
			const promises = urls.map((url) => {
				return new Promise((resolve) => {
					const img = new Image();
					img.src = url;
					img.onload = () => {
						resolve();
					};
				});
			});
			await Promise.all(promises);
			setLoadedImages(true);
		}

		preloadImages([bgUrl, bgLeftUrl, bgRightUrl]);
	}, []);

	const onCreateWidget = async () => {
		setIsRedirecting(true);

		const newId = await initNewWidget({
			withSave: true,
			beforeSave: (id) => {
				setCurrentWidgetId(id);
				setIsEditingWidget(false);
			},
		});

		updateSearchParams(
			{
				page: 'siteleads',
				inner_page: 'channel-selection',
				action: 'create',
				widgetId: newId,
			},
			true
		);
	};

	const TitleComponent = title;

	return (
		<div
			className={
				'flex flex-col items-center justify-center min-h-full px-0 relative w-full'
			}
		>
			{loadedImages && (
				<div
					className={cn(
						'sl-bg-cross absolute inset-0 transition-all duration-100 delay-100',
						loadedImages ? 'opacity-100' : 'opacity-0'
					)}
					style={{
						backgroundImage: `url(${bgUrl})`,
						...commonBgStyles,
					}}
				></div>
			)}

			<AbsoluteSiteleadsLogo />

			<div
				className={
					'max-w-full py-10 overflow-clip flex flex-col flex-grow relative z-10  w-full gap-[clamp(20px,20px+5vh,100px)] justify-center items-center'
				}
			>
				<TitleComponent />

				<div
					className={
						'flex flex-col md:flex-row justify-center flex-wrap gap-10 w-full relative px-10'
					}
				>
					{flows.map((flow) => (
						<Card
							className={cn(
								'relative max-w-[400px] w-full flex flex-col items-center p-[clamp(20px,20px+1vw,40px)] text-center rounded-md',
								{
									'px-15': flow?.isAgent,
								}
							)}
							key={flow.title}
						>
							<div
								className={cn(
									'mx-[20px] absolute top-0 h-full w-full transition-all duration-200 delay-[100ms]',
									loadedImages ? 'scale-100' : 'scale-0',
									flow.bgClassName
								)}
							>
								<img src={flow.bgImage} alt="Preview" />
							</div>
							<CardHeader className="p-0 flex flex-col items-center gap-4.5 z-10">
								<div
									className={`grid place-items-center w-12 h-12 rounded-full`}
									style={{
										backgroundColor: flow.color + '0F',
									}}
								>
									{!flow?.isAgent && (
										<Icon
											icon={flow?.icon}
											size={22}
											style={{
												color: flow.color,
												'--sl-icon-color': flow.color,
											}}
										/>
									)}

									{flow?.isAgent && (
										<Bot
											size={22}
											style={{ color: flow.color }}
										/>
									)}
								</div>
								{flow?.isPro && (
									<span className="-mb-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F3E8FF] text-[#7E22CE] text-xs font-semibold">
										<Crown className="w-3 h-3" />
										{__('PRO', 'siteleads')}
									</span>
								)}
								<CardTitle
									className="!text-2xl !font-[600]"
									style={{ color: flow.color }}
								>
									{flow.title}
								</CardTitle>
								<CardDescription className="text-base !text-muted-foreground max-w-[281px]">
									<ul className={'flex flex-col gap-5'}>
										{flow.benefits.map((benefit, index) => (
											<li
												key={index}
												className={cn(
													'text-left m-0 pl-5 border-l-[1px] text-sm text-foreground-alt',
													{
														'ml-3.5': flow?.isAgent,
													}
												)}
												style={{
													borderColor: flow.color,
												}}
											>
												{benefit}
											</li>
										))}
									</ul>
								</CardDescription>
							</CardHeader>
							<CardFooter className="p-0 w-full justify-center mt-7 z-10">
								{flow?.isPro && (
									<a
										href={getUpgradeUrl(
											'welcome_ai_assistant'
										)}
										target="_blank"
										rel="noreferrer"
									>
										<Button
											size={'lg'}
											style={{
												backgroundColor: flow.color,
											}}
										>
											<Crown className="w-4 h-4" />
											{flow.buttonText}
										</Button>
									</a>
								)}
								{!flow?.isPro && (
									<Button
										size={'lg'}
										style={{ backgroundColor: flow.color }}
										onClick={() => {
											if (flow.isAgent) {
												setCreateAgentSource(
													'external'
												);
												setIsCreateAgentModalOpen(true);
												onCreateAgent?.();
											} else {
												onCreateWidget();
											}
										}}
									>
										{flow.buttonText}
									</Button>
								)}
							</CardFooter>
						</Card>
					))}
				</div>
			</div>
		</div>
	);
};

export default withErrorBoundary(NoWidgetsPlaceholder);
