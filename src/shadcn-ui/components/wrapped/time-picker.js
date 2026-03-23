import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { Label } from '@siteleads/shadcn-ui/components/ui/label';
import { Input } from '@siteleads/shadcn-ui/components/ui/input';
import { useState, useEffect, useRef } from '@wordpress/element';
import { Clock } from 'lucide-react';

export const TimePicker = withErrorBoundary(
	({
		label,
		value,
		onChange,
		className,
		placeholder,
		textAlign = 'left',
		iconPosition = 'left',
		...restProps
	}) => {
		const [theValue, setTheValue] = useState(value);
		const inputRef = useRef(null);

		useEffect(() => {
			if (value !== theValue) {
				setTheValue(value);
			}
		}, [theValue, value]);

		return (
			<div className={cn('w-full flex flex-col gap-1.5', className)}>
				<Label className={'!text-sm'}>{label}</Label>
				<div className={'relative'}>
					<div
						className={cn(
							'absolute top-1/2 -translate-y-1/2 pointer-events-none',
							{
								'left-3': iconPosition === 'left',
								'right-3': iconPosition === 'right',
							}
						)}
					>
						<Clock size={16} />
					</div>

					<Input
						ref={inputRef}
						type={'time'}
						value={theValue}
						onChange={(e) => onChange(e.target.value)}
						className={cn(
							'!border-input pr-6 !rounded-md',
							'appearance-none [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full',
							{
								'!pl-8': iconPosition === 'left',
								'!pr-8': iconPosition === 'right',
							},
							textAlign
						)}
						placeholder={placeholder}
						format="HH:mm"
						{...restProps}
					/>
				</div>
			</div>
		);
	}
);
