import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { getAssetPath } from '@siteleads/utils';
import { useState, useEffect } from '@wordpress/element';
import { AgentsPlaceholderContent } from '@siteleads/admin-pages/pages/analytics-page/no-widgets-placeholder';
import { __ } from '@wordpress/i18n';
import { cn } from '@siteleads/shadcn-ui/lib/utils';

const commonBgStyles = {
	backgroundPosition: 'center',
	backgroundSize: 'cover',
	backgroundRepeat: 'no-repeat',
};

const Title = () => {
	return (
		<h1 className={cn('text-center !text-3xl !m-0 text-left')}>
			{__('No', 'siteleads')}{' '}
			<strong className={'text-assistant'}>
				{__('AI assistant', 'siteleads')}
			</strong>{' '}
			{__('found', 'siteleads')}
		</h1>
	);
};

const NoAgentsPlaceholderV2 = ({ className, source }) => {
	const [loadedImages, setLoadedImages] = useState({});

	const bgUrl = getAssetPath('images/backgrounds/bg-analytics.webp');
	const imageRightUrl = getAssetPath(
		'images/backgrounds/analytics-right.webp'
	);

	useEffect(() => {
		const urls = [bgUrl, imageRightUrl];
		urls.forEach((url) => {
			new Promise((resolve) => {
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
		<div className={cn('relative overflow-hidden w-full', className)}>
			<div
				className={'absolute inset-0 z-0'}
				style={{
					backgroundImage: `url(${bgUrl})`,
					backgroundPosition: 'center',
					backgroundSize: 'cover',
					backgroundRepeat: 'no-repeat',
				}}
			></div>

			<div
				className={
					'sl-no-agents-placeholder-content-v2 relative flex w-max mx-auto mt-[10%]'
				}
			>
				<div className={'flex flex-col flex-1 max-w-[342px]'}>
					<AgentsPlaceholderContent
						source={source}
						align={'left'}
						title={Title}
						description={__(
							"Your AI Assistant learns your business and captures leads while you're busy.",
							'siteleads'
						)}
						benefits={[
							__(
								'Every lead comes with name, contact details, and context',
								'siteleads'
							),
							__(
								"Know exactly who's interested and reach out before they go to a competitor",
								'siteleads'
							),
							__(
								'Build a contact list that grows your business on autopilot',
								'siteleads'
							),
						]}
					/>
				</div>
				<div
					className={
						'flex-1 w-[345px] h-[410px] scale-0 transition-all duration-200 translate-y-[20%]'
					}
					style={{
						backgroundImage: `url(${imageRightUrl})`,
						...commonBgStyles,
						backgroundSize: 'contain',
						backgroundPosition: 'left top',
						scale: loadedImages[imageRightUrl] ? '1' : '0',
					}}
				></div>
			</div>
		</div>
	);
};

export default withErrorBoundary(NoAgentsPlaceholderV2);
