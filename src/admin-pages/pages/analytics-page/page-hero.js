import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { __ } from '@wordpress/i18n';

export default withErrorBoundary(({ children, fullWidth = false }) => {
	return (
		<div
			className={cn(
				'siteleads_page_header relative flex flex-col pt-8 pb-6'
			)}
		>
			<div className={cn('px-10')}>
				<h3 className={'!text-2xl !mt-0 !mb-2'}>
					{__('Analytics', 'siteleads')}
				</h3>
				<span className={'!text-md !text-gray m-0'}>
					{__(
						'Engage visitors, qualify leads, and automate support with a WordPress-ready chat widget.',
						'siteleads'
					)}
				</span>
			</div>

			{children && (
				<div
					className={cn('relative', {
						'mt-4 px-10': !fullWidth,
					})}
				>
					{children}
				</div>
			)}
		</div>
	);
});
