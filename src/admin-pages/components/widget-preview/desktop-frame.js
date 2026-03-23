import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { cn } from '@siteleads/shadcn-ui/lib/utils';

const DesktopFrame = ({ children, position }) => {
	return (
		<div className="w-full h-full box-border z-10">
			<div className="h-full box-border">
				<div
					className={cn(
						'pt-2.5 max-wp-2xl:pt-5 h-full flex flex-col justify-center box-border',
						{
							'pl-7.5 max-wp-2xl:pl-5': position === 'left',
							'pr-7.5 max-wp-2xl:pr-5': position === 'right',
						}
					)}
				>
					<div
						className={cn(
							'siteleads-preview-container__iframe-wrapper flex flex-col h-full max-h-[665px] border-1 overflow-hidden',
							{
								'rounded-l-md border-r-0': position === 'left',
								'rounded-r-md border-l-0': position === 'right',
							}
						)}
					>
						<div
							className={cn(
								'siteleads-preview-container__iframe-wrapper__header bg-white flex items-center border-b min-h-[30px] ',
								{
									'justify-start pl-5': position === 'left',
									'justify-end pr-5': position === 'right',
								}
							)}
						>
							<div className="flex gap-2.5">
								<div className="rounded-full w-2.5 h-2.5 bg-[#A3A3A3]" />
								<div className="rounded-full w-2.5 h-2.5 bg-[#A3A3A3]" />
								<div className="rounded-full w-2.5 h-2.5 bg-[#A3A3A3]" />
							</div>
						</div>

						<div
							className={cn('relative flex-1', {
								//'bg-[rgba(255,255,255,0.64)]': !previewLoaded,
							})}
						>
							{children}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default withErrorBoundary(DesktopFrame);
