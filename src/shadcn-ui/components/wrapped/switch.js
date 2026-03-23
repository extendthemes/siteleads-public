import { Switch } from '@siteleads/shadcn-ui/components/ui/switch';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { useState, useEffect, forwardRef } from '@wordpress/element';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import TooltipWrapper from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';

const WrappedSwitch = forwardRef(
	(
		{
			value,
			label,
			labelClass = '',
			wrapperClass = '',
			className,
			reversePos = false,
			onChange,
			beforeChange = () => {},
			afterChange = () => {},
			orientation = 'horizontal',
			labelBefore = false,
			tooltip = null,
			...props
		},
		ref
	) => {
		const [theValue, setTheValue] = useState(value);

		useEffect(() => {
			if (value !== theValue) {
				setTheValue(value);
			}
		}, [theValue, value]);

		const onChangeValue = (newValue) => {
			beforeChange(newValue);
			onChange(newValue);
			afterChange(newValue);
		};

		const labelClassLocal = cn(
			'switch-label leading-5 text-foreground-alt',
			labelClass,
			{
				'opacity-50 cursor-not-allowed': props?.disabled,
			}
		);

		const switchElement = (
			<Switch
				checked={theValue}
				onCheckedChange={onChangeValue}
				color="contrast"
				className={className}
				{...props}
			/>
		);

		return (
			<div
				className={cn(
					'flex gap-2',
					{
						'flex-row items-center':
							orientation === 'horizontal' && !reversePos,
						'flex-row-reverse items-center justify-end':
							orientation === 'horizontal' &&
							(reversePos || labelBefore),
						'flex-col': orientation === 'vertical' && !reversePos,
						'flex-col-reverse justify-end':
							orientation === 'vertical' &&
							(reversePos || labelBefore),
					},
					wrapperClass
				)}
			>
				{tooltip ? (
					<TooltipWrapper
						tooltip={tooltip}
						className={'translate-x-0'}
					>
						<div ref={ref} className="inline-flex shrink-0">
							{switchElement}
						</div>
					</TooltipWrapper>
				) : (
					<Switch
						ref={ref}
						checked={theValue}
						onCheckedChange={onChangeValue}
						color="contrast"
						className={className}
						{...props}
					/>
				)}

				{label && (
					<div className={'flex items-end gap-1.5 w-max'}>
						<span className={labelClassLocal}>{label}</span>
					</div>
				)}
			</div>
		);
	}
);

export default withErrorBoundary(WrappedSwitch);
