import { __ } from '@wordpress/i18n';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import {
	generalBenefits,
	getModalConfigForFeature,
	getUpgradeUrl,
	PRO_FEATURES,
} from '@siteleads/admin-pages/components/pro-features/utils';
import {
	getAssetPath,
	removeSearchParam,
	updateSearchParam,
} from '@siteleads/utils';
import { useEffect } from '@wordpress/element';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { Icon } from '@wordpress/components';
import { Crown, X } from 'lucide-react';

const UpgradeToPro = ({ feature, onClose }) => {
	const goToDashboard = () => {
		updateSearchParam('page', 'siteleads');
		removeSearchParam('inner_page', 'widgets');
		// reload the page with updated params
		window.location.reload();
	};

	const bgImage = getAssetPath(
		'images/backgrounds/analytics-upgrade-pro.webp'
	);

	const {
		feature: featureSlug,
		headline,
		message,
		primaryButtonLabel,
		secondaryButtonLabel,
		imageUrl,
		featureBenefits = generalBenefits,
		leftColumnWidth = '474px',
		modalWidth = '994px',
		modalHeight = '563px',
	} = getModalConfigForFeature(PRO_FEATURES[feature]);

	// Prevent window scrolling when the modal is open
	useEffect(() => {
		const targetElement = document.querySelector(
			'.siteleads-page__content.siteleads-routes-container'
		);

		if (targetElement) {
			const originalOverflow = targetElement.style.overflow;
			targetElement.style.overflowX = 'hidden';

			return () => {
				targetElement.style.overflowX = originalOverflow;
			};
		}
	}, []);

	useEffect(() => {
		const handleKeyDown = (event) => {
			if (event.key === 'Escape') {
				onClose();
			}
		};

		window.addEventListener('keydown', handleKeyDown);

		return () => {
			window.removeEventListener('keydown', handleKeyDown);
		};
	}, [onClose]);

	return (
		<div className="siteleads-pro-feature-modal-backdrop fixed inset-0 z-[123456] flex items-center justify-center bg-black/50 backdrop-blur-[10px]">
			{/* Dialog */}
			<div className="siteleads-pro-feature-content fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-100">
				<div className="rounded-[10px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] overflow-hidden flex">
					<div
						className="relative flex bg-center bg-cover bg-no-repeat"
						style={{
							backgroundImage: `url(${bgImage})`,
							width: modalWidth,
							maxHeight: modalHeight,
						}}
					>
						{/*Close icon*/}
						<Icon
							icon={<X />}
							size={16}
							className={'absolute top-4 right-4 cursor-pointer'}
							onClick={onClose ? onClose : goToDashboard}
						/>

						{/* Left column*/}
						<div
							className={'p-3'}
							style={{
								width: leftColumnWidth,
								minWidth: leftColumnWidth,
							}}
						>
							<div
								className={
									'flex flex-col p-6 bg-white/90 rounded-md'
								}
							>
								{/*Header*/}
								<div className={'flex flex-col gap-2'}>
									<h4 className="!m-0 leading-[1.2] !text-xl !text-[#0A0A0A] !font-semibold">
										{headline}
									</h4>
									<p className="!m-0 !text-sm !text-[#737373]">
										{message}
									</p>
								</div>

								{/*More in PRO*/}
								<div className="flex flex-col mt-6">
									<h4 className="!m-0 !text-xl !font-semibold leading-[1.2] !text-[#0A0A0A]">
										{__('More in PRO', 'siteleads')}
									</h4>
									<ul
										className={
											'my-6 mx-0 flex flex-col gap-4'
										}
									>
										{featureBenefits.map(
											(benefit, index) => {
												const IconComponent =
													benefit.icon;

												return (
													<li
														key={index}
														className="flex items-center gap-2.5 px-2.5 py-3 m-0 text-primary h-[41px] rounded-md bg-gradient-to-r from-white to-white/0"
													>
														<Icon
															icon={
																<IconComponent />
															}
															size={18}
															className={
																'text-[#525252]'
															}
														/>
														<span
															className={
																'text-sm font-medium text-[#171717]'
															}
														>
															{benefit.text}
														</span>
													</li>
												);
											}
										)}
									</ul>
								</div>

								{/* Footer with buttons */}
								<div className="mt-4">
									<div className="flex gap-2 justify-end -mr-2">
										<Button
											onClick={
												onClose
													? onClose
													: goToDashboard
											}
											variant={'link'}
											className={
												'underline text-[#404040] hover:text-primary'
											}
										>
											{secondaryButtonLabel}
										</Button>
										<a
											href={getUpgradeUrl(featureSlug)}
											target="_blank"
											rel="noreferrer"
										>
											<Button variant="default">
												<Crown className="w-4 h-4" />{' '}
												<span>
													{primaryButtonLabel}
												</span>
											</Button>
										</a>
									</div>
								</div>
							</div>
						</div>

						{/* Right column*/}
						<div
							className={
								'flex w-full justify-end items-center pt-12'
							}
						>
							<img alt={'bg-right'} src={imageUrl} />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default withErrorBoundary(UpgradeToPro);
