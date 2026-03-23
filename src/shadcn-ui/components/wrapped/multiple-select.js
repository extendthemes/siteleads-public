import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { useState, useEffect, useCallback } from '@wordpress/element';
import { Check, ChevronDown } from 'lucide-react';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@siteleads/shadcn-ui/components/ui/popover';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { Badge } from '@siteleads/shadcn-ui/components/ui/badge';
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
} from '@siteleads/shadcn-ui/components/ui/command';

export default withErrorBoundary(
	({
		value = [],
		label,
		options = [],
		placeholder = 'Select options...',
		onChange,
		visibleBadgeLimit = 2,
		disabled = false,
	}) => {
		const [open, setOpen] = useState(false);
		const [selected, setSelected] = useState(
			typeof value === 'string' ? [value] : value
		);

		const handleSelect = (value) => {
			const newValue = selected.includes(value)
				? selected.filter((v) => v !== value)
				: [...selected, value];

			setSelected(newValue);
			onChange(newValue);
		};

		const handleClearAll = () => {
			setSelected([]);
		};

		const handleOpenChange = useCallback(
			(isOpen) => {
				if (disabled) {
					return;
				}

				setOpen(isOpen);
			},
			[disabled]
		);

		useEffect(() => {
			setSelected(typeof value === 'string' ? [value] : value);
		}, [value, value?.length]);

		const Placeholder = () => {
			return (
				<span className="text-muted-foreground text-sm leading-[1.31]">
					{placeholder}
				</span>
			);
		};

		return (
			<div className={'flex flex-col gap-1.5 w-full'}>
				{label && (
					<span className={'!text-sm !font-medium !text-foreground'}>
						{label}
					</span>
				)}
				<Popover open={open} onOpenChange={handleOpenChange}>
					<PopoverTrigger className={''}>
						<Button
							variant="outline"
							role="combobox"
							className={cn(
								'w-full h-auto min-h-[36px] justify-between hover:bg-transparent shadow-none'
							)}
							disabled={disabled}
						>
							<div className="flex flex-wrap gap-1">
								{selected.length > 0 ? (
									<>
										{selected
											.slice(0, visibleBadgeLimit)
											.map((val) => {
												// Show max 2
												const option = options.find(
													(o) => o.value === val
												);
												return (
													<Badge
														key={val}
														variant="secondary"
														className="flex items-center gap-1 py-0"
													>
														{option?.label}
														{/*<X
															className="h-3 w-3 cursor-pointer"
															onClick={(e) => {
																e.preventDefault();
																e.stopPropagation();
																handleSelect(
																	val
																);
															}}
														/>*/}
													</Badge>
												);
											})}
										{selected.length >
											visibleBadgeLimit && (
											<Badge
												variant="secondary"
												className={'py-0'}
											>
												+
												{selected.length -
													visibleBadgeLimit}{' '}
												{__('more', 'siteleads')}
											</Badge>
										)}
										{selected.length === 0 && (
											<Placeholder />
										)}
									</>
								) : (
									<Placeholder />
								)}
							</div>
							<ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
						</Button>
					</PopoverTrigger>

					<PopoverContent className="w-[250px] p-0">
						<Command>
							<CommandInput
								placeholder={__('Search…', 'siteleads')}
								className={
									'text-sm [&>span]:text-sm !border-input focus:!shadow-none focus:ring-1 '
								}
							/>
							<CommandEmpty>
								{__('No options found.', 'siteleads')}
							</CommandEmpty>
							<CommandGroup className="max-h-[400px] overflow-y-auto">
								{options.map((option) => (
									<CommandItem
										key={option.value}
										onSelect={() =>
											handleSelect(option.value)
										}
									>
										<Check
											className={cn(
												'mr-2 h-4 w-4',
												selected.includes(option.value)
													? 'opacity-100'
													: 'opacity-0'
											)}
										/>
										{option.label}
									</CommandItem>
								))}
							</CommandGroup>
							{selected.length > 0 && (
								<div className="p-1 border-t">
									<Button
										variant="ghost"
										size="sm"
										className="w-full justify-center text-sm text-destructive hover:text-destructive"
										onClick={handleClearAll}
									>
										Clear All ({selected.length})
									</Button>
								</div>
							)}
						</Command>
					</PopoverContent>
				</Popover>
			</div>
		);
	}
);
