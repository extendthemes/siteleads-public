import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { Label } from '@siteleads/shadcn-ui/components/ui/label';
import { Input } from '@siteleads/shadcn-ui/components/ui/input';
import { useCallback, useEffect, useState } from '@wordpress/element';
import TooltipWrapper from './tooltip-wrapper';

const applyMinMax = (val, { min, max } = {}) => {
	let constrainedVal = val;
	const parsedMin = parseFloat(min);
	const parsedMax = parseFloat(max);
	if (!isNaN(parsedMin)) {
		constrainedVal = Math.max(constrainedVal, parsedMin);
	}
	if (!isNaN(parsedMax)) {
		constrainedVal = Math.min(constrainedVal, parsedMax);
	}
	return constrainedVal;
};
export default withErrorBoundary(
	({
		label,
		value,
		onChange,
		className,
		labelClassName,
		placeholder,
		textAlign = 'left',
		orientation = 'vertical',
		tooltip = null,
		...restProps
	}) => {
		const [localValue, setLocalValue] = useState(value);
		const [isFocused, setIsFocused] = useState(false);

		const onInputChange = useCallback(
			(e) => {
				const val = e.target.value;
				const min = e.target.min;
				const max = e.target.max;
				setLocalValue(val);
				onChange(applyMinMax(val, { min, max }));
			},
			[onChange]
		);

		useEffect(() => {
			if (!isFocused) {
				setLocalValue(value);
			}
		}, [isFocused, value]);

		return (
			<div
				className={cn(
					'w-full flex gap-1.5',
					{
						'flex-col': orientation === 'vertical',
						'flex-row items-center': orientation === 'horizontal',
					},

					className
				)}
			>
				{label && (
					<Label
						className={cn(
							'!text-sm !font-medium !text-foreground flex items-center gap-2',
							{
								'opacity-50': restProps?.disabled,
							},
							labelClassName
						)}
					>
						{label}
					</Label>
				)}
				<TooltipWrapper tooltip={tooltip}>
					<Input
						type={'number'}
						value={localValue}
						onChange={onInputChange}
						className={cn(
							'!border-input pr-6 !rounded-md shadow-none h-9 min-h-9',
							textAlign
						)}
						placeholder={placeholder}
						{...restProps}
						onFocus={() => {
							setIsFocused(true);
							restProps?.onFocus?.();
						}}
						onBlur={() => {
							setIsFocused(false);
							restProps?.onBlur?.();
						}}
					/>
				</TooltipWrapper>
			</div>
		);
	}
);
