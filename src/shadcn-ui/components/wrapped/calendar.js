import { ChevronDownIcon } from 'lucide-react';

import { Button } from '@site-leads/shadcn-ui/components/ui/button.jsx';
import { Calendar } from '@site-leads/shadcn-ui/components/ui/calendar.jsx';
import { Label } from '@site-leads/shadcn-ui/components/ui/label.jsx';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@site-leads/shadcn-ui/components/ui/popover.jsx';
import { useState } from '@wordpress/element';

export function Calendar2() {
	const [open, setOpen] = useState(false);
	const [date, setDate] = useState(null);

	return (
		<Calendar
			mode="single"
			selected={date}
			onSelect={setDate}
			className="rounded-md border shadow-sm"
			captionLayout="dropdown"
		/>
	);

	return (
		<div className="flex flex-col gap-3">
			<Label htmlFor="date" className="px-1">
				Date of birth
			</Label>
			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger asChild>
					<Button
						variant="outline"
						id="date"
						className="w-48 justify-between font-normal"
					>
						{date ? date.toLocaleDateString() : 'Select date'}
						<ChevronDownIcon />
					</Button>
				</PopoverTrigger>
				<PopoverContent
					className="w-auto overflow-hidden p-0"
					align="start"
				>
					<Calendar
						mode="single"
						selected={date}
						captionLayout="dropdown"
						onSelect={(date) => {
							setDate(date);
							setOpen(false);
						}}
					/>
				</PopoverContent>
			</Popover>
		</div>
	);
}
