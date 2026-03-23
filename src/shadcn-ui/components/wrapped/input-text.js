import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { Label } from '@siteleads/shadcn-ui/components/ui/label';
import { Input } from '@siteleads/shadcn-ui/components/ui/input';
import { useState, forwardRef, useEffect } from '@wordpress/element';
import ErrorListMessages from '@siteleads/shadcn-ui/components/wrapped/error-list-messages';
import TooltipWrapper from './tooltip-wrapper';
import { useDebounce, useEvent } from '@wordpress/compose';

const LabelContent = ({ label, errors, labelClassName, className }) => (
	<Label
		className={cn(
			'siteleads-input-control__label !text-sm !font-medium whitespace-nowrap shrink-0',
			{
				'!text-foreground': !errors,
				'!text-red-500': errors,
			},
			labelClassName,
			className
		)}
		onClick={(e) => {
			e.preventDefault();
			e.stopPropagation();
		}}
	>
		{label}
	</Label>
);

const InputComponent = ({
	theValue,
	handleChange,
	style,
	textAlign,
	noShadow,
	endIcon,
	errors,
	className,
	placeholder,
	restProps,
	endIconClassName,
	tooltipText,
}) => {
	return (
		<>
			<TooltipWrapper tooltip={tooltipText}>
				<Input
					value={theValue || ''}
					onChange={handleChange}
					style={style}
					className={cn(
						'!border-input !rounded-md h-9 w-full mx-0',
						{
							'text-right': textAlign === 'right',
							'text-center': textAlign === 'center',
							'shadow-none': noShadow,
							'pr-10': endIcon,
							'pr-2': !endIcon,
							'!border-input': !errors,
							'!border-red-500': errors,
						},
						className
					)}
					placeholder={placeholder}
					{...restProps}
				/>
			</TooltipWrapper>
			{endIcon && (
				<div
					className={cn(
						'absolute pl-[1px] h-full border-l right-0 top-0 text-muted-foreground flex items-center bg-transparent shrink-0',
						endIconClassName
					)}
				>
					{endIcon}
				</div>
			)}
		</>
	);
};

export default withErrorBoundary(
	forwardRef(
		(
			{
				label,
				value,
				onChange,
				labelClassName,
				containerClassName,
				className,
				placeholder,
				textAlign = 'left',
				noShadow = true,
				orientation = 'vertical',
				endIcon,
				style,
				errors = null,
				tooltipText = null,
				endIconClassName = '',
				...restProps
			},
			ref
		) => {
			const [theValue, setTheValue] = useState(value);
			const [isFocused, setIsFocused] = useState(false);

			const onChangeEvent = useDebounce(useEvent(onChange), 300);

			const handleChange = (e) => {
				const newValue = e.target.value;
				setTheValue(newValue);
				onChangeEvent(newValue);
			};

			useEffect(() => {
				if (!isFocused) {
					setTheValue(value);
				}
			}, [isFocused, value]);

			const inputComponentProps = {
				theValue,
				handleChange,
				style,
				textAlign,
				noShadow,
				endIcon,
				errors,
				className,
				placeholder,
				restProps,
				endIconClassName,
				onFocus: () => setIsFocused(true),
				onBlur: () => setIsFocused(false),
			};

			return (
				<div
					className={cn(
						'sl-input-text-control flex gap-1.5 min-w-0',
						{
							'flex-col w-full': orientation === 'vertical',
							'flex-row items-center flex-1':
								orientation !== 'vertical',
						},
						containerClassName
					)}
				>
					<LabelContent
						label={label}
						errors={errors}
						labelClassName={labelClassName}
					/>

					<div className="sl-input-container relative group flex-1 min-w-0">
						<InputComponent
							{...inputComponentProps}
							ref={ref}
							tooltipText={tooltipText}
						/>
					</div>

					{errors && <ErrorListMessages errors={errors} />}
				</div>
			);
		}
	)
);
