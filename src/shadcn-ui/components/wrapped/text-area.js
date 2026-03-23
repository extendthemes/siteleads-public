import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { Label } from '@siteleads/shadcn-ui/components/ui/label';
import { Textarea } from '@siteleads/shadcn-ui/components/ui/textarea';
import { useState, useEffect, useRef } from '@wordpress/element';
import { useId } from 'react';
import { useDebounce, useEvent } from '@wordpress/compose';

export default withErrorBoundary(
	({
		label,
		value,
		onChange,
		className,
		placeholder,
		textAlign = 'left',
		noShadow = true,
		orientation = 'vertical',
		endIcon,
		style,
		endIconClassName = 'absolute',
		tooltip = null,
		...restProps
	}) => {
		const [theValue, setTheValue] = useState(value);
		const textareaRef = useRef(null);
		const inputId = useId();
		const [isFocused, setIsFocused] = useState(false);

		const onChangeEvent = useDebounce(useEvent(onChange), 300);

		useEffect(() => {
			if (!isFocused) {
				setTheValue(value);
			}
		}, [isFocused, value]);

		// Auto-resize when text changes
		useEffect(() => {
			const el = textareaRef.current;
			if (!el) {
				return;
			}

			el.style.height = 'auto';
			el.style.height = el.scrollHeight + 'px';
		}, [theValue]);

		const handleChange = (e) => {
			const newValue = e.target.value;
			setTheValue(newValue);
			onChangeEvent(newValue);
		};

		return (
			<div
				className={cn('relative w-full flex gap-1.5', {
					'flex-col': orientation === 'vertical',
					'items-center': orientation !== 'vertical',
				})}
			>
				<Label className="!text-sm !font-medium !text-foreground whitespace-nowrap">
					{label}
				</Label>

				<div
					id={`siteleads-text-area-wrapper-${inputId}`}
					className={cn(
						'siteleads-text-area-wrapper relative h-auto border border-input rounded-md flex focus-within:outline-none focus-within:ring-1 focus-within:ring-ring'
					)}
				>
					<Textarea
						ref={textareaRef}
						value={theValue || ''}
						onChange={handleChange}
						style={{
							overflow: 'auto', // ⬅ necessary for resize handle to appear
							...style,
						}}
						rows={restProps.rows || 1}
						className={cn(
							'!border-none !shadow-none !outline-none !ring-0 focus-visible:!outline-none focus-visible:!ring-0 !py-2 !px-3 !pr-13',
							{
								'text-right': textAlign === 'right',
								'text-center': textAlign === 'center',
								'shadow-none': noShadow,
								'text-red-500':
									restProps.maxLength &&
									theValue.length > restProps.maxLength,
							},
							className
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

					{endIcon && (
						<div
							className={cn(
								'h-auto top-0 right-0 border-l text-muted-foreground flex items-center justify-center',
								{
									'border-b rounded-bl-md':
										restProps.rows && restProps.rows > 1,
								},
								endIconClassName
							)}
						>
							{endIcon}
						</div>
					)}
				</div>
			</div>
		);
	}
);
