import {
	useState,
	useEffect,
	useCallback,
	useRef,
	useMemo,
} from '@wordpress/element';
import { Clock, Check } from 'lucide-react';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { Label } from '@siteleads/shadcn-ui/components/ui/label';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@siteleads/shadcn-ui/components/ui/popover';
import {
	Command,
	CommandGroup,
	CommandItem,
	CommandList,
} from '@siteleads/shadcn-ui/components/ui/command';
import TooltipWrapper from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';
import { toast } from 'sonner';
import { __ } from '@wordpress/i18n';

const allHours = Array.from({ length: 25 }, (_, i) =>
	String(i).padStart(2, '0')
);
const allMinutes = Array.from({ length: 60 }, (_, i) =>
	String(i).padStart(2, '0')
);

const TimeCommand = ({ type, list, value, onChange }) => {
	const commandRef = useRef(null); // 2. Create the ref

	const onValueChange = useCallback(
		(val) => {
			if (!list.includes(val)) {
				switch (type) {
					case 'hour':
						toast.error(
							__('Hour must be between 00 and 24', 'siteleads')
						);
						break;
					case 'minute':
						toast.error(
							__('Minute must be between 00 and 59', 'siteleads')
						);
						break;
					default:
						toast.error('Invalid time value');
				}
				return;
			}

			if (onChange) {
				onChange({
					type,
					value: val,
				});
			}
		},
		[list, onChange, type]
	);

	const scrollToItem = useCallback((val) => {
		const normalized = val.padStart(2, '0').toLowerCase();

		setTimeout(() => {
			// 3. Search ONLY inside this specific component
			if (commandRef.current) {
				const element = commandRef.current.querySelector(
					`[data-value="${normalized}"]`
				);
				if (element) {
					element.scrollIntoView({
						block: 'nearest',
						behavior: 'instant',
					});
				}
			}
		}, 0);
	}, []);

	useEffect(() => {
		if (value) {
			scrollToItem(value);
		}
	}, [value, scrollToItem]);

	return (
		<Command
			ref={commandRef}
			shouldFilter={false}
			className="w-[90px] [&_[cmdk-input-wrapper]>svg]:hidden [&_[cmdk-input-wrapper]]:px-1"
		>
			<CommandList className="max-h-[200px]">
				<CommandGroup>
					{list.map((item) => (
						<CommandItem
							key={item}
							value={item}
							onSelect={() => onValueChange(item)}
						>
							<Check
								className={cn(
									'mr-2 h-4 w-4',
									value === item ? 'opacity-100' : 'opacity-0'
								)}
							/>
							{item}
						</CommandItem>
					))}
				</CommandGroup>
			</CommandList>
		</Command>
	);
};

TimeCommand.displayName = 'TimeCommand';

const timeTo24HourFormat = (time) => {
	const [hour, minute] = (time || '00:00')
		.split(':')
		.map(Number)
		.map((n) => {
			if (isNaN(n)) {
				return '00';
			}
			return String(n).padStart(2, '0');
		});
	return `${hour}:${minute}`;
};

const InputTime = ({
	label,
	value,
	onChange,
	variant = 'outline',
	containerClassName,
	labelClassName,
	triggerClassName,
	iconClassName,
	disabled = false,
	tooltip = null,
	startTime = null,
}) => {
	const [time, setTime] = useState(timeTo24HourFormat(value));
	const [popoverOpen, setPopoverOpen] = useState(false);

	const [inputHour, setInputHour] = useState(value?.split(':')[0] || '');
	const [inputMinute, setInputMinute] = useState(value?.split(':')[1] || '');

	const hoursList = useMemo(() => {
		if (!startTime) {
			return allHours;
		}

		const startHour = parseInt(startTime.split(':')[0], 10);
		return allHours.filter((h) => parseInt(h, 10) >= startHour);
	}, [startTime]);

	const minutesList = useMemo(() => {
		if (!startTime) {
			return allMinutes;
		}

		const [startHour, startMinute] = startTime
			.split(':')
			.map((part) => parseInt(part, 10));

		if (inputHour === String(startHour)) {
			return allMinutes.filter((m) => parseInt(m, 10) >= startMinute);
		}
		return allMinutes;
	}, [startTime, inputHour]);

	const updateTime = useCallback(
		(nextTime) => {
			if (disabled) {
				return;
			}

			nextTime = timeTo24HourFormat(nextTime);

			setTime((prevTime) => {
				if (prevTime === nextTime) {
					return prevTime;
				}

				const [h, m] = nextTime.split(':');
				setInputHour(h);
				setInputMinute(m);

				if (onChange) {
					onChange(nextTime);
				}
				return nextTime;
			});
		},
		[onChange, disabled]
	);

	useEffect(() => {
		if (disabled) {
			return;
		}

		setTime(timeTo24HourFormat(value));
	}, [value, onChange, disabled]);

	const hoursRef = useRef(null);
	const minutesRef = useRef(null);

	const onTimeCommandChange = useCallback(
		({ type, value: next }) => {
			let nextHour = inputHour;
			let nextMinute = inputMinute;

			if (type === 'hour') {
				nextHour = next;
				if (nextHour === '24') {
					nextMinute = '00';
				}
			} else {
				nextMinute = next;
			}

			updateTime(`${nextHour}:${nextMinute}`);
		},
		[inputHour, inputMinute, updateTime]
	);

	const TimeCommandPopover = (
		<div className="flex space-x-1 p-1 items-start">
			<TimeCommand
				type="hour"
				list={hoursList}
				value={inputHour}
				onChange={onTimeCommandChange}
				disabled={disabled}
				ref={hoursRef}
			/>
			<TimeCommand
				type="minute"
				list={inputHour === '24' ? ['00'] : minutesList}
				value={inputMinute}
				onChange={onTimeCommandChange}
				ref={minutesRef}
			/>
		</div>
	);

	return (
		<div
			className={cn(
				'sl-input-time flex-1 w-full flex-col gap-1.5',
				containerClassName
			)}
		>
			{label && (
				<Label
					htmlFor="time-input"
					className={cn('text-sm font-medium', labelClassName)}
				>
					{label}
				</Label>
			)}

			<Popover
				open={popoverOpen}
				onOpenChange={(value) => {
					if (disabled) {
						return;
					}
					setPopoverOpen(value);
				}}
			>
				<PopoverTrigger
					className={'sl-input-time__trigger w-full'}
					disabled={disabled}
				>
					<TooltipWrapper tooltip={tooltip}>
						<Button
							variant={variant}
							className={cn(
								'w-full flex justify-start items-center gap-2.5 text-left font-normal px-2',
								triggerClassName
							)}
							disabled={disabled}
						>
							<Clock
								className={cn(
									'w-4 h-4 text-neutral-600',
									iconClassName
								)}
							/>
							<span className="text-sm">{time ?? 'HH:mm'}</span>
						</Button>
					</TooltipWrapper>
				</PopoverTrigger>
				<PopoverContent className="w-auto p-0" align="start">
					{TimeCommandPopover}
				</PopoverContent>
			</Popover>
		</div>
	);
};

export default withErrorBoundary(InputTime);
