import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { LoaderCircle } from 'lucide-react';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { __ } from '@wordpress/i18n';
import { createPortal } from '@wordpress/element';

const BlurryLoaderBase = ({
	message = __('Loading. Please wait…', 'siteleads'),
	className,
}) => {
	return (
		<div
			className={cn(
				'absolute inset-0 grid place-items-center',
				className
			)}
		>
			<div
				className={
					'absolute inset-0 w-full h-full bg-white backdrop-blur-md backdrop-saturate-150 grid place-items-center z-10'
				}
			></div>
			<div className={'flex flex-col justify-center items-center gap-2'}>
				<LoaderCircle
					className={'animate-spin text-blue-700 z-20'}
					size={36}
				/>
				<div className={'text-sm text-gray-500 z-20'}>{message}</div>
			</div>
		</div>
	);
};

const BlurryLoader = withErrorBoundary(BlurryLoaderBase);

export default BlurryLoader;

export const FullPageBlurryLoader = ({ message }) => {
	return createPortal(
		<div
			className={
				'absolute w-[calc(100%+20px)] left-[-20px] siteleads-admin-min-fh inset-0 z-50 siteleads-hide-wp-footer bg-white'
			}
		>
			<BlurryLoader message={message} />
		</div>,
		document.querySelector('#siteleads-page')
	);
};
