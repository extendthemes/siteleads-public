import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { Label } from '@siteleads/shadcn-ui/components/ui/label';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { TooltipInfoIcon } from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';

export default withErrorBoundary(
	({ title, description, className, tooltip = null }) => {
		return (
			<div className={cn('flex flex-col gap-1', className)}>
				{title && (
					<div className={'flex items-center gap-2'}>
						<h4
							className={
								'!m-0 uppercase !font-medium !text-base !text-foreground'
							}
						>
							{title}
						</h4>
						{tooltip && <TooltipInfoIcon tooltip={tooltip} />}
					</div>
				)}
				{description && (
					<Label className={'!text-sm !text-muted-foreground'}>
						{description}
					</Label>
				)}
			</div>
		);
	}
);
