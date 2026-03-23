import { __ } from '@wordpress/i18n';
import { groupedTimezoneOptions } from '@siteleads/admin-pages/pages/config';
import { useDataHelper } from '@siteleads/core';
import { Card, CardContent } from '@siteleads/shadcn-ui/components/ui/card';
import { Badge } from '@siteleads/shadcn-ui/components/ui/badge';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { SearchableSelectWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/searchable-select-with-path';
import { CopyIcon, PlusIcon, Trash2 } from 'lucide-react';
import TooltipWrapper from '../tooltip-wrapper';
import InputTime from '@siteleads/shadcn-ui/components/wrapped/input-time';
import { Button } from '../../ui/button';
import { Checkbox } from '../../ui/checkbox';
import { Popover, PopoverContent, PopoverTrigger } from '../../ui/popover';
import _ from 'lodash';
import Select2 from '../select';
import React, { useMemo } from 'react';

const weekDays = [
	['monday', __('Monday', 'siteleads')],
	['tuesday', __('Tuesday', 'siteleads')],
	['wednesday', __('Wednesday', 'siteleads')],
	['thursday', __('Thursday', 'siteleads')],
	['friday', __('Friday', 'siteleads')],
	['saturday', __('Saturday', 'siteleads')],
	['sunday', __('Sunday', 'siteleads')],
];

const CopyToDropdown = ({ day, path }) => {
	const { dataHelper } = useDataHelper();
	const [open, setOpen] = React.useState(false);
	const [selectedDays, setSelectedDays] = React.useState([]);

	const currentSchedule = dataHelper.getProp(`${path}.${day}`);

	const availableDays = useMemo(
		() => weekDays.filter(([dayKey]) => dayKey !== day),
		[day]
	);

	const toggleDay = (dayKey) => {
		setSelectedDays((prev) =>
			prev.includes(dayKey)
				? prev.filter((d) => d !== dayKey)
				: [...prev, dayKey]
		);
	};

	const handleCopy = () => {
		selectedDays.forEach((selectedDay) => {
			dataHelper.setProp(
				`${path}.${selectedDay}`,
				_.cloneDeep(currentSchedule),
				{ mergeData: false }
			);
		});
		setSelectedDays([]);
		setOpen(false);
	};

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<Button size="xs" variant="icon" className="relative">
					<TooltipWrapper
						tooltip={__('Copy schedule to other days', 'siteleads')}
					>
						<div className="absolute inset-0" />
					</TooltipWrapper>
					<CopyIcon />
				</Button>
			</PopoverTrigger>
			<PopoverContent className="w-56 p-3">
				<div className="space-y-3">
					<p className="text-sm font-medium">
						{__('Copy to…', 'siteleads')}
					</p>
					<div className="space-y-2 max-h-64 overflow-y-auto">
						{availableDays.map(([dayKey, dayLabel]) => (
							<div
								key={dayKey}
								className="flex items-center space-x-2"
							>
								<Checkbox
									id={dayKey}
									checked={selectedDays.includes(dayKey)}
									onCheckedChange={() => toggleDay(dayKey)}
								/>
								<label
									htmlFor={dayKey}
									className={cn(
										'text-sm cursor-pointer',
										dayKey === day &&
											'opacity-50 cursor-not-allowed'
									)}
								>
									{dayLabel}
								</label>
							</div>
						))}
					</div>
					<Button
						size="sm"
						onClick={handleCopy}
						disabled={selectedDays.length === 0}
						className="w-full"
					>
						{__('Apply', 'siteleads')}
					</Button>
				</div>
			</PopoverContent>
		</Popover>
	);
};

const availabilityOptions = [
	{
		label: __('All day', 'siteleads'),
		value: 'all-day',
	},
	{
		label: __('Scheduled', 'siteleads'),
		value: 'scheduled',
	},
	{
		label: __('Unavailable', 'siteleads'),
		value: 'unavailable',
	},
];

const defaultDaySchedule = {
	availability: 'all-day',
	intervals: [
		{
			start: '09:00',
			end: '17:00',
		},
	],
};

const DayScheduleIntervals = ({ path }) => {
	const { dataHelper } = useDataHelper();
	const intervals = dataHelper.getProp(
		`${path}.intervals`,
		defaultDaySchedule.intervals
	);

	const updateInterval = (index, newInterval) => {
		const updatedIntervals = [...intervals];
		updatedIntervals[index] = newInterval;
		dataHelper.setProp(`${path}.intervals`, updatedIntervals, {
			mergeData: false,
		});
	};

	const deleteInterval = (index) => {
		const updatedIntervals = intervals.filter((_1, i) => i !== index);
		dataHelper.setProp(`${path}.intervals`, updatedIntervals, {
			mergeData: false,
		});
	};

	return (intervals || []).map((interval, index) => (
		<div key={index} className={'flex gap-1 items-center'}>
			<InputTime
				value={interval.start}
				onChange={(newValue) =>
					updateInterval(index, {
						...interval,
						start: newValue,
					})
				}
			/>
			<span className={'mt-0.5 font-medium text-muted-foreground'}>
				-
			</span>
			<InputTime
				value={interval.end}
				onChange={(newValue) =>
					updateInterval(index, {
						...interval,
						end: newValue,
					})
				}
				startTime={interval.start}
			/>
			{intervals.length > 1 && (
				<Button
					variant={'icon'}
					size={'xs'}
					onClick={() => deleteInterval(index)}
				>
					<Trash2 />
				</Button>
			)}
		</div>
	));
};

const DayCard = ({ path, day, label, hasTimezone, showDayIcon = false }) => {
	const { dataHelper } = useDataHelper();
	const currentAvailability = dataHelper.getProp(
		`${path}.${day}.availability`,
		'all-day'
	);

	const addInterval = () => {
		const intervals = dataHelper.getProp(`${path}.${day}.intervals`, []);
		const newInterval = {
			start: '09:00',
			end: '17:00',
		};
		dataHelper.setProp(
			`${path}.${day}.intervals`,
			[...intervals, newInterval],
			{
				mergeData: false,
			}
		);
	};

	const updateAvailability = (newAvailability) => {
		const prevAvailability = dataHelper.getProp(
			`${path}.${day}.availability`,
			null
		);
		if (!prevAvailability) {
			dataHelper.setProp(
				`${path}.${day}`,
				{
					..._.cloneDeep(defaultDaySchedule),
					availability: newAvailability,
				},
				{
					mergeData: false,
				}
			);
		} else {
			dataHelper.setProp(`${path}.${day}.availability`, newAvailability);
		}
	};

	return (
		<Card
			className={cn(
				'siteleads-daily-card min-h-[97px] shadow-none rounded-md bg-primary-foreground',
				{
					'opacity-50 pointer-events-none': !hasTimezone,
				}
			)}
		>
			<CardContent
				className={'flex flex-col gap-2.5 py-2.5 px-4 p-2.5 flex-grow'}
			>
				<div
					className={'flex justify-between items-center w-full gap-2'}
				>
					<div
						className={
							'flex gap-2 items-center overflow-hidden text-ellipsis'
						}
					>
						{showDayIcon && (
							<Badge
								className={
									'!text-xs py-0.5 px-1 rounded-full w-5.5 h-5.5 flex items-center justify-center'
								}
							>
								{label.charAt(0)}
							</Badge>
						)}
						<span className={'font-medium'}>{label}</span>
					</div>

					<div className="flex items-center">
						<Select2
							options={availabilityOptions}
							value={currentAvailability}
							onChange={updateAvailability}
							className={'max-w-[120px]'}
						/>

						<CopyToDropdown day={day} path={path} />
						<TooltipWrapper
							tooltip={__(
								'Add another availability interval for this day',
								'siteleads'
							)}
						>
							<Button
								size="xs"
								variant={'icon'}
								onClick={addInterval}
								disabled={currentAvailability !== 'scheduled'}
							>
								<PlusIcon />
							</Button>
						</TooltipWrapper>
					</div>
				</div>
				{currentAvailability === 'scheduled' && (
					<DayScheduleIntervals path={`${path}.${day}`} />
				)}
				{['unavailable', 'all-day'].includes(currentAvailability) && (
					<div
						className={
							'flex gap-1 items-center justify-center py-2 min-h-10 flex-grow'
						}
					>
						<em className={'text-sm text-muted-foreground'}>
							{currentAvailability === 'unavailable' &&
								__('Unavailable', 'siteleads')}
							{currentAvailability === 'all-day' && (
								<span className="text-contrast">
									{__('Available all day', 'siteleads')}
								</span>
							)}
						</em>
					</div>
				)}
			</CardContent>
		</Card>
	);
};

const Component = ({
	path = null,
	showTimezone = true,
	allAsGrid = false,
	showDayIcon = false,
}) => {
	const { dataHelper } = useDataHelper();

	if (!path) {
		return null;
	}

	const timezone = dataHelper.getProp(`${path}.timezone`, 'website');
	return (
		<>
			{showTimezone && !allAsGrid && (
				<SearchableSelectWithPath
					label={'Time zone'}
					options={groupedTimezoneOptions}
					groupOptions={true}
					defaultValue={'website'}
					className={'max-w-[25%]'}
					path={`${path}.timezone`}
					type={'props'}
					tooltip={__(
						'Time zone used for weekly scheduling',
						'siteleads'
					)}
				/>
			)}

			<div className={'grid gap-2.5 grid-cols-2 wp-lg:grid-cols-4'}>
				{showTimezone && allAsGrid && (
					<SearchableSelectWithPath
						label={'Time zone'}
						options={groupedTimezoneOptions}
						groupOptions={true}
						defaultValue={'website'}
						className={'max-w-[25%]'}
						path={`${path}.timezone`}
						type={'props'}
					/>
				)}

				{weekDays.map(([day, label]) => (
					<DayCard
						key={day}
						day={day}
						label={label}
						path={path}
						hasTimezone={!!timezone}
						showDayIcon={showDayIcon}
					/>
				))}

				<div
					className={
						'rounded-md bg-primary-foreground border-[1px] border-input w-full h-full'
					}
				></div>
			</div>
		</>
	);
};

export default withErrorBoundary(Component);
