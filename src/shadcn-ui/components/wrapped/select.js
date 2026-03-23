import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@siteleads/shadcn-ui/components/ui/select.jsx';
import { useEffect, useState } from '@wordpress/element';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { Label } from '@siteleads/shadcn-ui/components/ui/label';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import { X } from 'lucide-react';
import TooltipWrapper from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';

export default function Select2({
	label,
	value,
	options = [],
	onChange,
	className,
	triggerClassName,
	labelClassName,
	disabled = false,
	placeholder = 'Select...',
	isGhost = false,
	beforeChange = () => {},
	afterChange = () => {},
	disabledOptions = [],
	hideDisabledOptions = false,
	allowReset = false,
	orientation = 'vertical',
	defaultValue = '',
	suffix = null,
	tooltip = null,
	...restProps
}) {
	const [theValue, setTheValue] = useState(value);

	useEffect(() => {
		if (theValue !== value) {
			setTheValue(value);
		}
	}, [value, theValue]);

	const onChangeValue = (newValue) => {
		if (disabledOptions.includes(newValue)) {
			return;
		}

		beforeChange(value, newValue);
		if (isGhost) {
			setTheValue(null);
		} else {
			setTheValue(newValue);
		}
		onChange(newValue);
		afterChange(newValue);
	};

	return (
		<div
			className={cn(
				'sl-select2 flex gap-1.5 w-full',
				{
					'items-center': orientation === 'horizontal',
					'flex-col': orientation === 'vertical',
				},
				className
			)}
		>
			{label && (
				<div className={'flex items-end gap-1.5 w-max'}>
					<Label
						className={cn(
							'!text-sm !font-medium !text-foreground',
							{
								'opacity-50 cursor-not-allowed': disabled,
							},
							labelClassName
						)}
					>
						{label}
					</Label>
				</div>
			)}
			<Select
				value={theValue}
				onValueChange={onChangeValue}
				disabled={disabled}
				defaultValue={defaultValue}
				{...restProps}
			>
				<div className={'relative flex flex-1 gap-1.5'}>
					<SelectTrigger
						className={cn(
							`relative siteleads-shadcn-select bg-background shadow-none !text-sm whitespace-break-spaces [&>span]:text-left [&>span]:w-full`,
							triggerClassName
						)}
					>
						{!isGhost && <SelectValue placeholder={placeholder} />}
						{isGhost && (
							<span className={'!text-muted-foreground'}>
								{placeholder}
							</span>
						)}
						<TooltipWrapper tooltip={tooltip}>
							<div className="absolute inset-0" />
						</TooltipWrapper>
					</SelectTrigger>

					{allowReset && theValue && !isGhost && (
						<Button
							variant={'icon'}
							className={
								'absolute text-muted-foreground hover:text-red-600 right-8 !p-0'
							}
							onClick={() => onChangeValue('')}
						>
							<X size={16} />
						</Button>
					)}

					{suffix && (
						<div className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center">
							{suffix}
						</div>
					)}
				</div>

				{options?.length !== disabledOptions?.length && (
					<SelectContent className={'max-h-[400px] max-w-[300px]'}>
						{options?.map((option, index) => {
							return (
								<SelectItem
									key={index}
									value={option.value}
									icon={option?.icon}
									className={cn('flex', {
										hidden:
											hideDisabledOptions &&
											disabledOptions.includes(
												option.value
											),
									})}
									disabled={
										option?.disabled ||
										disabledOptions.includes(option.value)
									}
								>
									<div className="flex items-center gap-2 [&>svg]:size-[15px] truncate">
										{option?.icon}
										<span className="truncate min-w-0">
											{option?.label}
										</span>
									</div>
								</SelectItem>
							);
						})}
					</SelectContent>
				)}
			</Select>
		</div>
	);
}
