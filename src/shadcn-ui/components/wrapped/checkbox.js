import { forwardRef } from 'react';
import { Checkbox } from '@siteleads/shadcn-ui/components/ui/checkbox';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import TooltipWrapper from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';

const WrappedCheckbox = forwardRef(
	({ label, value, onChange, className, tooltip, ...restProps }, ref) => {
		const content = (
			<Checkbox
				defaultChecked={value}
				onCheckedChange={onChange}
				className={className}
				variant="contrast"
				{...restProps}
			/>
		);

		if (tooltip) {
			return (
				<TooltipWrapper
					tooltip={tooltip}
					className={'-translate-x-[45%]'}
				>
					<div ref={ref} className="inline-flex shrink-0">
						{content}
					</div>
				</TooltipWrapper>
			);
		}

		return (
			<Checkbox
				ref={ref}
				defaultChecked={value}
				onCheckedChange={onChange}
				className={className}
				variant="contrast"
				{...restProps}
			/>
		);
	}
);

export default withErrorBoundary(WrappedCheckbox);
