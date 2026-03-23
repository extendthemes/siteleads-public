import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { getAssetPath, updateSearchParams } from '@siteleads/utils';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import { usePageData, usePluginData } from '@siteleads/core';
import { useEffect, useState } from '@wordpress/element';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { AbsoluteSiteleadsLogo } from '@siteleads/admin-pages/pages/dashboard/inner-pages/0-welcome/no-widgets-placeholder';

const commonBgStyles = {
	backgroundPosition: 'center',
	backgroundSize: 'cover',
	backgroundRepeat: 'no-repeat',
};

const TitleDefault = ({ align }) => {
	return (
		<h1
			className={cn('text-center !font-[300] !text-3xl !m-0', {
				'text-left': align === 'left',
			})}
		>
			{__('No', 'siteleads')}{' '}
			<strong className={'text-assistant'}>
				{__('AI assistants', 'siteleads')}
			</strong>{' '}
			{__('found', 'siteleads')}
		</h1>
	);
};

export const AgentsPlaceholderContent = ({
	align = 'center',
	title = TitleDefault,
	source = 'external',
	description = __(
		'Please create an AI Chat Agent to manage messages.',
		'siteleads'
	),
	widgetIds = [],
	benefits = null,
}) => {
	const {
		setIsCreateAgentModalOpen,
		setCreateAgentSource,
		setCurrentWidgetId,
	} = usePageData();

	const onCreateNewAgent = () => {
		if (widgetIds.length > 0) {
			setCurrentWidgetId(widgetIds[0]);
		}

		setCreateAgentSource('external');
		setIsCreateAgentModalOpen(true);
	};

	const TitleComponent = title;

	return (
		<>
			<div className={'flex flex-col gap-2.5'}>
				<TitleComponent align={align} />
				<p
					className={cn(
						'text-center !text-base !font-medium !text-muted-foreground !m-0',
						{
							'text-left': align === 'left',
							'font-medium mt-3.5': !!benefits,
						}
					)}
				>
					{description}
				</p>
			</div>

			<div
				className={cn('flex flex-col items-center gap-7', {
					'items-start': align === 'left',
				})}
			>
				{!benefits && (
					<p
						className={cn(
							'text-center !text-base !text-muted-foreground max-w-[342px] !m-0',
							{
								'text-left': align === 'left',
							}
						)}
					>
						{__(
							'Engage visitors, capture leads, and automate support 24/7 with a WordPress-ready chat widget trained on your data.',
							'siteleads'
						)}
					</p>
				)}

				{benefits && (
					<ul className={'mt-10 !space-y-4'}>
						{benefits.map((benefit, index) => (
							<li
								className={
									'flex items-center gap-4 text-[#404040] leading-[1.5 py-0 m-0]'
								}
							>
								<div
									className={
										'h-[2.5rem] mt-[3px] border-l-[1px] border-assistant'
									}
								></div>
								<span>{benefit}</span>
							</li>
						))}
					</ul>
				)}
				<Button
					size={'lg'}
					className={'w-max bg-assistant hover:bg-assistant'}
					onClick={onCreateNewAgent}
				>
					{__('Create an AI Assistant', 'siteleads')}
				</Button>
			</div>
		</>
	);
};

const imageTitleLeftUrl = getAssetPath('images/backgrounds/cerc.webp');
const imageTitleRightUrl = getAssetPath('images/backgrounds/stea.webp');

const WidgetsPlaceholderContent = ({
	title = TitleDefault,
	description,
	benefits,
	onCreateAgent,
	canCreateWidget,
	canCreateAgent,
	widgetColor = '#AC48F9',
	agentColor = '#2758E5',
	source = 'analytics',
}) => {
	const { initNewWidget } = usePluginData();
	const { setIsCreateAgentModalOpen, setCreateAgentSource } = usePageData();
	const [loadedImages, setLoadedImages] = useState({});

	useEffect(() => {
		const urls = [imageTitleLeftUrl, imageTitleRightUrl];
		urls.map((url) => {
			return new Promise((resolve) => {
				const img = new Image();
				img.src = url;
				img.onload = () => {
					setLoadedImages((prev) => ({ ...prev, [url]: true }));
					resolve();
				};
			});
		});
	}, []);

	const onCreateNewAgent = () => {
		setCreateAgentSource('external');
		setIsCreateAgentModalOpen(true);
		onCreateAgent?.();
	};

	const onCreateWidget = async () => {
		const newId = await initNewWidget({
			withSave: true,
		});

		return updateSearchParams(
			{
				page: 'siteleads',
				inner_page: 'channel-selection',
				action: 'edit',
				widgetId: newId,
			},
			true
		);
	};

	const TitleComponent = title;

	return (
		<>
			<div className={'relative mx-auto'}>
				<TitleComponent align={'center'} />

				<div
					className={
						'absolute top-0 -translate-x-10  z-0 w-10 h-10 scale-0 transition-all duration-200'
					}
					style={{
						backgroundImage: `url(${imageTitleLeftUrl})`,
						backgroundPosition: 'center',
						backgroundSize: 'cover',
						backgroundRepeat: 'no-repeat',
						scale: loadedImages[imageTitleLeftUrl] ? '1' : '0',
					}}
				></div>
				<div
					className={
						'absolute top-4 translate-x-10  right-1 z-0 w-10 h-10 scale-0 transition-all duration-200'
					}
					style={{
						backgroundImage: `url(${imageTitleRightUrl})`,
						backgroundPosition: 'center',
						backgroundSize: 'contain',
						backgroundRepeat: 'no-repeat',
						scale: loadedImages[imageTitleRightUrl] ? '1' : '0',
					}}
				></div>
			</div>

			<div className={cn('flex flex-col items-center gap-7 mt-19')}>
				{description && (
					<p
						className={cn(
							'text-center !text-base !text-muted-foreground max-w-[342px] !m-0'
						)}
					>
						{description}
					</p>
				)}
				{benefits && (
					<ul className={'flex flex-col gap-5 max-w-[320px]'}>
						{benefits?.map((benefit, index) => (
							<li
								key={index}
								className={cn(
									'text-left text-pretty m-0 pl-5 border-l-[1px] !text-base text-foreground-alt'
								)}
								style={{
									borderColor: canCreateWidget
										? widgetColor
										: agentColor,
								}}
							>
								{benefit}
							</li>
						))}
					</ul>
				)}
				<div className={'flex gap-4 flex-wrap justify-center mt-2'}>
					{canCreateWidget && (
						<Button
							size={'lg'}
							className={
								'w-max bg-[#2363EB] hover:bg-[#2363EB] !text-background !font-normal '
							}
							onClick={onCreateWidget}
						>
							{__('Start with Channels', 'siteleads')}
						</Button>
					)}
					{canCreateAgent && (
						<Button
							size={'lg'}
							className={'w-max bg-assistant hover:bg-assistant'}
							onClick={onCreateNewAgent}
						>
							{__('Create an AI Assistant', 'siteleads')}
						</Button>
					)}
				</div>
			</div>
		</>
	);
};

const bgUrl = getAssetPath('images/backgrounds/bg-analytics.webp');
const imageLeftUrl = getAssetPath('images/backgrounds/analytics-left.webp');
const imageCenterUrl = getAssetPath('images/backgrounds/analytics-center.webp');
const imageRightUrl = getAssetPath('images/backgrounds/analytics-right.webp');

const NoWidgetsPlaceholder = ({
	onCreateAgent,
	contentComponent = WidgetsPlaceholderContent,
	hasHeader = true,
	...restProps
}) => {
	const [loadedImages, setLoadedImages] = useState({});

	const ContentComponent = contentComponent;

	useEffect(() => {
		const urls = [bgUrl, imageLeftUrl, imageRightUrl, imageCenterUrl];
		urls.map((url) => {
			return new Promise((resolve) => {
				const img = new Image();
				img.src = url;
				img.onload = () => {
					setLoadedImages((prev) => ({ ...prev, [url]: true }));
					resolve();
				};
			});
		});
	}, []);

	return (
		<div
			className={
				'flex flex-col items-center justify-center min-h-full px-0 relative w-full'
			}
		>
			<div
				className={'absolute inset-0 z-0'}
				style={{
					backgroundImage: `url(${bgUrl})`,
					backgroundPosition: 'center',
					backgroundSize: 'cover',
					backgroundRepeat: 'no-repeat',
				}}
			></div>

			<AbsoluteSiteleadsLogo />

			<div
				className={
					'max-w-full py-10 overflow-clip flex flex-col flex-grow relative z-10  w-full gap-[clamp(20px,20px+5vh,100px)] justify-center items-center'
				}
			>
				<div className="relative z-10">
					<ContentComponent
						onCreateAgent={onCreateAgent}
						{...restProps}
					/>
				</div>

				<div
					className={
						'flex-1 flex justify-between w-full max-w-[1800px] px-[5%] max-h-[374px] absolute bottom-0'
					}
				>
					<div
						className={
							'hidden lg:!block w-[340px] h-[374px] scale-0 transition-all duration-200'
						}
						style={{
							backgroundImage: `url(${imageLeftUrl})`,
							...commonBgStyles,
							backgroundSize: 'contain',
							backgroundPosition: 'left center',
							scale: loadedImages[imageLeftUrl] ? '1' : '0',
						}}
					></div>
					<div
						className={
							'hidden lg:!block w-[333px] h-[204px] -translate-y-[10%] self-end scale-0 transition-all duration-200'
						}
						style={{
							backgroundImage: `url(${imageCenterUrl})`,
							...commonBgStyles,
							backgroundSize: 'contain',
							backgroundPosition: 'center bottom',
							scale: loadedImages[imageCenterUrl] ? '1' : '0',
						}}
					></div>
					<div
						className={
							'hidden lg:!block w-[323px] h-[354px] scale-0 transition-all duration-200'
						}
						style={{
							backgroundImage: `url(${imageRightUrl})`,
							...commonBgStyles,
							backgroundSize: 'contain',
							backgroundPosition: 'right center',
							scale: loadedImages[imageRightUrl] ? '1' : '0',
						}}
					></div>
				</div>
			</div>
		</div>
	);
};

export default withErrorBoundary(NoWidgetsPlaceholder);
