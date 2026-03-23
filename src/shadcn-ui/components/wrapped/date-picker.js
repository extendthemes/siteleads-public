import { Calendar } from '@siteleads/shadcn-ui/components/ui/calendar';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { useState, useEffect } from '@wordpress/element';
import { Label } from '@siteleads/shadcn-ui/components/ui/label';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@siteleads/shadcn-ui/components/ui/popover';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import { Calendar as CalendarIcon } from 'lucide-react';
import TooltipWrapper from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';

const formatDate = (date) => {
	if (!(date instanceof Date) || isNaN(date)) {
		return '';
	}

	return date.toLocaleString('en-US', {
		month: 'short',
		day: '2-digit',
		year: 'numeric',
	});
};

export default withErrorBoundary(
	({
		label,
		value,
		onChange,
		disabledBefore = null,
		disabledAfter = null,
		beforeChange,
		afterChange,
		tooltip = null,
		...restProps
	}) => {
		const [date, setDate] = useState(value ? new Date(value) : null);
		const [open, setOpen] = useState(false);
		const [month, setMonth] = useState(
			value ? new Date(value) : new Date()
		); // controls the visible page

		useEffect(() => {
			if (date !== value) {
				let simpleDate = null;
				if (date) {
					simpleDate = date?.toISOString()?.split('T')?.[0];
					setMonth(date);
				}
				beforeChange?.(simpleDate);
				onChange(simpleDate);
				afterChange?.(simpleDate);
			}
		}, [date]);

		return (
			<div className={'flex flex-col gap-1.5 w-full'}>
				{label && <Label className={'!font-medium'}>{label}</Label>}

				<Popover open={open} onOpenChange={setOpen}>
					<PopoverTrigger>
						<TooltipWrapper
							tooltip={tooltip}
							className={'translate-x-0'}
						>
							<Button
								variant={'outline'}
								className={'w-full justify-start'}
							>
								<CalendarIcon />
								{formatDate(date) || 'Select date'}
							</Button>
						</TooltipWrapper>
					</PopoverTrigger>

					<PopoverContent className="p-0 border-none w-max">
						<Calendar
							mode="single"
							selected={date}
							onSelect={(newValue) => {
								setDate(newValue ?? null);
								setMonth(newValue ?? null);
							}}
							className="rounded-md border shadow-sm"
							captionLayout="dropdown"
							disabled={
								disabledBefore || disabledAfter
									? {
											before: disabledBefore,
											after: disabledAfter,
									  }
									: null
							}
							month={month}
							onMonthChange={setMonth}
							timeZone="UTC"
							startMonth={
								new Date(new Date().getFullYear() - 10, 0)
							}
							endMonth={
								new Date(new Date().getFullYear() + 10, 0)
							}
							{...restProps}
						/>
					</PopoverContent>
				</Popover>
			</div>
		);
	}
);
