import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from '@siteleads/shadcn-ui/components/ui/command';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@siteleads/shadcn-ui/components/ui/popover';
import { Label } from '@siteleads/shadcn-ui/components/ui/label';

import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { useVirtualizer } from '@tanstack/react-virtual';
import { useEffect, useMemo, useRef, useState } from '@wordpress/element';
import { Check, ChevronDown } from 'lucide-react';

const VirtualizedCommand = ({
	height,
	options,
	placeholder,
	selectedOption,
	onSelectOption,
}) => {
	const [filteredOptions, setFilteredOptions] = useState(options);
	const [focusedIndex, setFocusedIndex] = useState(0);
	const [isKeyboardNavActive, setIsKeyboardNavActive] = useState(false);

	const parentRef = useRef(null);

	const virtualizer = useVirtualizer({
		count: filteredOptions.length,
		getScrollElement: () => parentRef.current,
		estimateSize: () => 35,
	});

	const virtualOptions = virtualizer.getVirtualItems();

	const scrollToIndex = (index) => {
		virtualizer.scrollToIndex(index, {
			align: 'center',
		});
	};

	const handleSearch = (search) => {
		setIsKeyboardNavActive(false);
		setFilteredOptions(
			options.filter((option) =>
				option.value.toLowerCase().includes(search.toLowerCase() ?? [])
			)
		);
	};

	const handleKeyDown = (event) => {
		switch (event.key) {
			case 'ArrowDown': {
				event.preventDefault();
				setIsKeyboardNavActive(true);
				setFocusedIndex((prev) => {
					const newIndex =
						prev === -1
							? 0
							: Math.min(prev + 1, filteredOptions.length - 1);
					scrollToIndex(newIndex);
					return newIndex;
				});
				break;
			}
			case 'ArrowUp': {
				event.preventDefault();
				setIsKeyboardNavActive(true);
				setFocusedIndex((prev) => {
					const newIndex =
						prev === -1
							? filteredOptions.length - 1
							: Math.max(prev - 1, 0);
					scrollToIndex(newIndex);
					return newIndex;
				});
				break;
			}
			case 'Enter': {
				event.preventDefault();
				if (filteredOptions[focusedIndex]) {
					onSelectOption?.(filteredOptions[focusedIndex].value);
				}
				break;
			}
			default:
				break;
		}
	};

	useEffect(() => {
		if (selectedOption) {
			const option = filteredOptions.find(
				(o) => o.value === selectedOption
			);
			if (option) {
				const index = filteredOptions.indexOf(option);
				setFocusedIndex(index);
				virtualizer.scrollToIndex(index, {
					align: 'center',
				});
			}
		}
	}, [selectedOption, filteredOptions, virtualizer]);

	return (
		<Command shouldFilter={false} onKeyDown={handleKeyDown}>
			<CommandInput
				onValueChange={handleSearch}
				placeholder={placeholder}
			/>
			<CommandList
				ref={parentRef}
				style={{
					height,
					width: '100%',
					overflow: 'auto',
				}}
				onMouseDown={() => setIsKeyboardNavActive(false)}
				onMouseMove={() => setIsKeyboardNavActive(false)}
			>
				<CommandEmpty>No item found.</CommandEmpty>
				<CommandGroup>
					<div
						style={{
							height: `${virtualizer.getTotalSize()}px`,
							width: '100%',
							position: 'relative',
						}}
					>
						{virtualOptions.map((virtualOption) => (
							<CommandItem
								key={filteredOptions[virtualOption.index].value}
								disabled={isKeyboardNavActive}
								className={cn(
									'absolute left-0 top-0 w-full bg-transparent',
									focusedIndex === virtualOption.index &&
										'bg-accent text-accent-foreground',
									isKeyboardNavActive &&
										focusedIndex !== virtualOption.index &&
										'aria-selected:bg-transparent aria-selected:text-primary'
								)}
								style={{
									height: `${virtualOption.size}px`,
									transform: `translateY(${virtualOption.start}px)`,
								}}
								value={
									filteredOptions[virtualOption.index].value
								}
								onMouseEnter={() =>
									!isKeyboardNavActive &&
									setFocusedIndex(virtualOption.index)
								}
								onMouseLeave={() =>
									!isKeyboardNavActive && setFocusedIndex(-1)
								}
								onSelect={onSelectOption}
							>
								<Check
									className={cn(
										'mr-2 h-4 w-4',
										selectedOption?.value ===
											filteredOptions[virtualOption.index]
												.value
											? 'opacity-100'
											: 'opacity-0'
									)}
								/>
								{filteredOptions[virtualOption.index].label}
							</CommandItem>
						))}
					</div>
				</CommandGroup>
			</CommandList>
		</Command>
	);
};

export function VirtualizedCombobox({
	options,
	height = '300px',
	searchPlaceholder = 'Select...',
	orientation = 'vertical',
	labelClassName,
	className = '',
	disabled = false,
	label,
	value,
	defaultValue,
	onChange = () => {},
}) {
	const [open, setOpen] = useState(false);

	const selectedOption = useMemo(() => {
		const activeValue = value !== undefined ? value : defaultValue;
		return options.find((option) => option.value === activeValue) || null;
	}, [options, value, defaultValue]);

	return (
		<Popover
			open={open}
			onOpenChange={setOpen}
			className={'sl-searchable-select-popover h-max'}
		>
			{/* <PopoverAnchor /> */}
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
					<Label
						className={cn(
							'!text-sm !font-medium !text-foreground',
							{ 'opacity-50 cursor-not-allowed': disabled },
							labelClassName
						)}
					>
						{label}
					</Label>
				)}
				<PopoverTrigger asChild>
					<Button
						variant="outline"
						role="combobox"
						aria-expanded={open}
						className={cn(
							'w-0 justify-between font-normal flex-grow  !text-sm',
							disabled && 'opacity-50 cursor-not-allowed',
							!selectedOption && 'text-muted-foreground',
							!!selectedOption && 'text-foreground'
						)}
						disabled={disabled}
					>
						<span className="truncate ">
							{selectedOption
								? selectedOption.selectionLabel ||
								  selectedOption.label
								: searchPlaceholder}
						</span>
						<ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
					</Button>
				</PopoverTrigger>
			</div>
			<PopoverContent
				className="p-0 w-[var(--radix-popover-trigger-width)] min-w-[300px]"
				align={'start'}
			>
				<VirtualizedCommand
					height={height}
					options={options}
					placeholder={searchPlaceholder}
					selectedOption={selectedOption}
					onSelectOption={(currentValue) => {
						onChange(currentValue);
						setOpen(false);
					}}
				/>
			</PopoverContent>
		</Popover>
	);
}
