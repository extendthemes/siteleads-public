// import { X } from '@siteleads/icons';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import { createPortal, useEffect, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { Crown, X } from 'lucide-react';
import {
	defaultUpgradeToProModalProps,
	getModalConfigForFeature,
	getUpgradeUrl,
	PRO_FEATURES,
} from './utils';
import UpgradeToPro from '@siteleads/admin-pages/components/pro-features/upgrade-to-pro';

export const ProModalProvider = () => {
	const [isShown, setIsShown] = useState(false);
	const [modalProps, setModalProps] = useState(defaultUpgradeToProModalProps);

	useEffect(() => {
		window.addEventListener('siteleads-open-pro-feature-modal', (event) => {
			// console.error('Opening Pro Feature Modal', event);
			setModalProps(getModalConfigForFeature(event.detail));
			setIsShown(true);
		});

		const postMessage = (event) => {
			if (event.data?.type === 'siteleads-open-pro-feature-modal') {
				const actionId = event.data?.detail?.actionId || null;
				if (actionId) {
					console.log(
						'Opening Pro Feature Modal via postMessage',
						event
					);
					setModalProps(
						getModalConfigForFeature(PRO_FEATURES[actionId])
					);
					setIsShown(true);
				}
			}
		};

		window.addEventListener('message', postMessage);

		return () => {
			window.removeEventListener(
				'siteleads-open-pro-feature-modal',
				() => {
					setIsShown(true);
				}
			);
			window.removeEventListener('message', postMessage);
		};
	}, []);

	if (!isShown) {
		return null;
	}

	return createPortal(
		<UpgradeToPro
			{...modalProps}
			onClose={() => !modalProps.blocking && setIsShown(false)}
		/>,
		document.body.querySelector('#siteleads-page')
	);
};

export function UpgradePopup({
	onClose,
	headline,
	message,
	primaryButtonLabel = __('Upgrade to PRO', 'siteleads'),
	secondaryButtonLabel = __('Maybe Later', 'siteleads'),
	secondaryButtonAction = null,
	benefits,
	benefitsLabel = 'Benefits',
	imageUrl,
	feature = '#',
	blocking = false,
}) {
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
	}, [onClose, blocking]);

	return (
		<>
			<div
				className="siteleads-pro-feature-modal-backdrop fixed inset-0 z-[10000000] flex items-center justify-center bg-black/50"
				onClick={onClose}
			>
				{/* Dialog */}
				<div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-100">
					<div className="bg-white rounded-[10px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] border border-[#e5e5e5] overflow-hidden flex">
						{/* Left side - Content */}
						<div className="w-[450px] flex flex-col">
							{/* Content Area */}
							<div className="flex-1 p-6">
								{/* Header */}
								<div className="space-y-2 mb-6">
									<h2 className=" text-[20px] leading-[1.2] tracking-[-0.4px] text-[#0a0a0a]">
										{headline}
									</h2>
									<p className=" text-[14px] leading-[1.5] tracking-[0.07px] text-[#737373]">
										{message}
									</p>
								</div>

								{/* Benefits Section */}
								{benefits?.length > 0 && (
									<div className="py-5">
										<h3 className=" text-[20px] leading-[1.2] tracking-[-0.4px] text-[#0a0a0a] mb-6">
											{benefitsLabel}
										</h3>

										<div className="space-y-5">
											{benefits.map((benefit, index) => (
												<div
													key={index}
													className="flex gap-[10px] items-center"
												>
													<div className="pt-[2px]">
														{<benefit.icon />}
													</div>
													<p className="font-['Geist:Medium',sans-serif] text-[14px] leading-[1.5] tracking-[0.07px] text-[#0a0a0a] flex-1">
														{benefit.text}
													</p>
												</div>
											))}
										</div>
									</div>
								)}
							</div>

							{/* Footer with buttons */}
							<div className="border-t border-[#e5e5e5] p-4">
								<div className="flex gap-2 justify-end">
									<Button
										onClick={() => {
											onClose();
										}}
										variant={'ghost'}
									>
										{secondaryButtonLabel}
									</Button>
									<a
										href={getUpgradeUrl(feature)}
										target="_blank"
										rel="noreferrer"
									>
										<Button>
											<Crown className="w-4 h-4" />{' '}
											{primaryButtonLabel}
										</Button>
									</a>
								</div>
							</div>
						</div>

						{/* Right side - Image with close button */}
						<div className="w-[450px] relative">
							<img
								src={imageUrl}
								alt=""
								className="absolute inset-0 w-full h-full object-cover pointer-events-none"
							/>
							<div className="absolute top-4 right-4">
								{!blocking && (
									<a
										onClick={onClose}
										// className="size-8 flex items-center justify-center rounded-lg bg-white/90 hover:bg-white shadow-sm transition-colors"
										aria-label={__('Close', 'siteleads')}
									>
										<X className="size-4 text-[#525252]" />
									</a>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

export const openProModal = (detail = {}) => {
	const proFeatureEvent = new CustomEvent(
		'siteleads-open-pro-feature-modal',
		{
			detail,
		}
	);
	window.dispatchEvent(proFeatureEvent);
};
