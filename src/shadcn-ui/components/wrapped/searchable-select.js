import { useState, useMemo, useCallback, memo } from '@wordpress/element';
import { Check, ChevronDown } from 'lucide-react';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import {
	Command,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from '@siteleads/shadcn-ui/components/ui/command';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@siteleads/shadcn-ui/components/ui/popover';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import { Label } from '@siteleads/shadcn-ui/components/ui/label';
import { isString } from 'lodash';
import TooltipWrapper from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';

const SearchableSelect = memo(
	({
		label,
		options = [],
		value,
		defaultValue,
		onChange,
		disabled = false,
		placeholder = 'Select option...',
		orientation = 'vertical',
		disableSearch = false,
		canDeselect = true,
		checkIconPosition = 'before',
		groupOptions = false,
		tooltip = null,
	}) => {
		const [open, setOpen] = useState(false);

		const flatOptions = useMemo(() => {
			return options.reduce((acc, curr) => {
				if (curr.options && Array.isArray(curr.options)) {
					return [...acc, ...curr.options];
				}
				return [...acc, curr];
			}, []);
		}, [options]);

		const activeValue =
			value !== undefined ? value + '' : defaultValue + '';

		const selectedOption = useMemo(
			() =>
				flatOptions.find((option) => option.value === activeValue) ||
				null,
			[flatOptions, activeValue]
		);

		const handleSelect = useCallback(
			(currentValue) => {
				const selected = flatOptions.find(
					(option) =>
						option.value.toLowerCase() ===
						currentValue.toLowerCase()
				);

				if (selected) {
					onChange(
						selected.value === activeValue && canDeselect
							? null
							: selected.value
					);
					setOpen(false);
				}
			},
			[activeValue, onChange, flatOptions]
		);

		const Trigger = useMemo(
			() => (
				<Button
					variant="outline"
					role="combobox"
					aria-expanded={open}
					className={cn(
						'w-full justify-between text-sm font-normal',
						disabled && 'opacity-50 cursor-not-allowed'
					)}
					disabled={disabled}
					asChild
				>
					<div>
						<span className="truncate">
							{selectedOption
								? selectedOption.label
								: placeholder}
						</span>
						<ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
					</div>
				</Button>
			),
			[open, selectedOption, placeholder, disabled]
		);

		const CommandContent = useMemo(
			() => (
				<Command>
					{!disableSearch && (
						<CommandInput
							placeholder={placeholder}
							disabled={disabled}
						/>
					)}
					<CommandList>
						{!groupOptions && (
							<CommandGroup>
								{options.map((groupOrOption, index) => (
									<OptionItem
										key={groupOrOption.value}
										option={groupOrOption}
										value={activeValue}
										handleSelect={handleSelect}
										disabled={disabled}
										checkIconPosition={checkIconPosition}
									/>
								))}
							</CommandGroup>
						)}

						{groupOptions &&
							options.map((groupOrOption, index) => {
								if (
									groupOrOption.options &&
									Array.isArray(groupOrOption.options)
								) {
									return (
										<CommandGroup
											key={groupOrOption.label || index}
											heading={groupOrOption.label}
										>
											{groupOrOption.options.map(
												(option) => (
													<OptionItem
														key={option.value}
														option={option}
														value={activeValue}
														handleSelect={
															handleSelect
														}
														disabled={disabled}
														checkIconPosition={
															checkIconPosition
														}
													/>
												)
											)}
										</CommandGroup>
									);
								}

								return (
									<CommandGroup key={groupOrOption.value}>
										<OptionItem
											option={groupOrOption}
											value={activeValue}
											handleSelect={handleSelect}
											disabled={disabled}
											checkIconPosition={
												checkIconPosition
											}
										/>
									</CommandGroup>
								);
							})}
					</CommandList>
				</Command>
			),
			[
				disableSearch,
				placeholder,
				disabled,
				groupOptions,
				options,
				activeValue,
				handleSelect,
				checkIconPosition,
			]
		);

		return (
			<Popover
				open={open}
				onOpenChange={!disabled ? setOpen : () => {}}
				className={'sl-searchable-select-popover h-max'}
			>
				<PopoverTrigger
					className={cn(
						'sl-searchable-select-popover-trigger flex gap-1.5 w-full h-max !outline-0',
						{
							'flex-row items-center':
								orientation === 'horizontal',
							'flex-col items-start': orientation === 'vertical',
						}
					)}
				>
					<Label className={cn('font-medium')}>{label}</Label>
					<TooltipWrapper
						tooltip={tooltip}
						className={'translate-x-0'}
					>
						{Trigger}
					</TooltipWrapper>
				</PopoverTrigger>

				<PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
					{CommandContent}
				</PopoverContent>
			</Popover>
		);
	}
);

const OptionItem = ({
	option,
	value,
	handleSelect,
	disabled,
	checkIconPosition = 'before',
}) => (
	<CommandItem
		value={option.value}
		onSelect={handleSelect}
		disabled={disabled}
		className={cn('truncate', {
			'flex-row-reverse justify-between': checkIconPosition === 'after',
		})}
		keywords={[
			isString(option.label) ? option.label.toLowerCase() : null,
			option.value,
		].filter(Boolean)}
	>
		<Check
			className={cn(
				'mr-2 h-4 w-4',
				value === option.value ? 'opacity-100' : 'opacity-0'
			)}
		/>
		<span className="truncate min-w-0">{option.label}</span>
	</CommandItem>
);

export default withErrorBoundary(SearchableSelect);
