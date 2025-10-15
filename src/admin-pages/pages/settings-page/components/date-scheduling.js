import { __ } from '@wordpress/i18n';
import classnames from 'classnames';
import { StyledSelect } from '@site-leads/controls';
import { useDataHelper } from '@site-leads/core';
import { DatePicker, Button } from '@wordpress/components';
import { useState, useRef, useEffect, useCallback } from '@wordpress/element';
import { timezoneOptions } from '@site-leads/admin-pages/pages/settings-page/config';
import {
	formatDateToDDMMYYYY,
	hoursOptions,
	minutesOptions,
} from '@site-leads/admin-pages/pages/settings-page/utils';

export default function DateScheduling({ className }) {
	const { dataHelper } = useDataHelper();
	const [showStartDatePicker, setShowStartDatePicker] = useState(false);
	const [showEndDatePicker, setShowEndDatePicker] = useState(false);
	const [showStartTimePicker, setShowStartTimePicker] = useState(false);
	const [showEndTimePicker, setShowEndTimePicker] = useState(false);
	const startDatePickerRef = useRef(null);
	const endDatePickerRef = useRef(null);
	const dateScheduling = dataHelper.getProp('trigger.dateScheduling', {});

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (
				startDatePickerRef.current &&
				!startDatePickerRef.current.contains(event.target)
			) {
				setShowStartDatePicker(false);
			}

			if (
				endDatePickerRef.current &&
				!endDatePickerRef.current.contains(event.target)
			) {
				setShowEndDatePicker(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () =>
			document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	const onChangeDate = useCallback(
		(newDate, period) => {
			const [dt] = newDate.split('T');
			dataHelper.setProp(`trigger.dateScheduling.${period}.date`, dt);

			setShowStartDatePicker(false);
		},
		[dateScheduling]
	);

	return (
		<div className={classnames('siteleads-date-scheduling', className)}>
			<StyledSelect
				label={__('Timezone', 'siteleads')}
				options={timezoneOptions}
				placeholder={'Select city timezone'}
				value={dataHelper.getProp('trigger.dateScheduling.timezone')}
				onChange={(value) =>
					dataHelper.setProp('trigger.dateScheduling.timezone', value)
				}
			/>

			<div className={'siteleads-date-scheduling__date-container'}>
				<span>{__('Start', 'siteleads')}</span>
				<div
					className={
						'siteleads-date-scheduling__date-time-wrapper  siteleads-date-scheduling__date-picker'
					}
				>
					<Button
						variant={'ghost'}
						onClick={() =>
							setShowStartDatePicker(!showStartDatePicker)
						}
					>
						{dateScheduling?.start?.date
							? formatDateToDDMMYYYY(
									new Date(dateScheduling?.start?.date)
							  )
							: 'Select date'}
					</Button>
					{showStartDatePicker && (
						<div ref={startDatePickerRef}>
							<DatePicker
								className={
									'siteleads-date-scheduling__date-picker-modal'
								}
								onChange={(newDate) =>
									onChangeDate(newDate, 'start')
								}
							/>
						</div>
					)}
				</div>

				<div
					className={
						'siteleads-date-scheduling__date-time-wrapper siteleads-date-scheduling__time-picker'
					}
				>
					<Button
						variant={'ghost'}
						onClick={() =>
							setShowStartTimePicker(!showStartTimePicker)
						}
					>
						{`${dataHelper
							.getProp('trigger.dateScheduling.start.hour', '--')
							.toString()
							.padStart(2, '0')}:${dataHelper
							.getProp(
								'trigger.dateScheduling.start.minute',
								'--'
							)
							.toString()
							.padStart(2, '0')}`}
					</Button>
					{showStartTimePicker && (
						<div
							className={
								'siteleads-date-scheduling__time-picker-modal'
							}
						>
							<StyledSelect
								value={dataHelper.getProp(
									`trigger.dateScheduling.start.hour`
								)}
								options={hoursOptions}
								onChange={(value) =>
									dataHelper.setProp(
										`trigger.dateScheduling.start.hour`,
										value
									)
								}
								placeholder={'Hour'}
							/>
							<StyledSelect
								value={dataHelper.getProp(
									`trigger.dateScheduling.start.minute`
								)}
								options={minutesOptions}
								onChange={(value) =>
									dataHelper.setProp(
										`trigger.dateScheduling.start.minute`,
										value
									)
								}
								placeholder={'Minute'}
							/>
						</div>
					)}
				</div>
			</div>

			<div className={'siteleads-date-scheduling__date-container'}>
				<span>{__('End', 'siteleads')}</span>
				<div
					className={
						'siteleads-date-scheduling__date-time-wrapper  siteleads-date-scheduling__date-picker'
					}
				>
					<Button
						variant={'ghost'}
						onClick={() => setShowEndDatePicker(!showEndDatePicker)}
					>
						{dateScheduling?.end?.date
							? formatDateToDDMMYYYY(
									new Date(dateScheduling?.end?.date)
							  )
							: 'Select date'}
					</Button>
					{showEndDatePicker && (
						<div ref={endDatePickerRef}>
							<DatePicker
								className={
									'siteleads-date-scheduling__date-picker-modal'
								}
								onChange={(newDate) =>
									onChangeDate(newDate, 'end')
								}
							/>
						</div>
					)}
				</div>

				<div
					className={
						'siteleads-date-scheduling__date-time-wrapper siteleads-date-scheduling__time-picker'
					}
				>
					<Button
						variant={'ghost'}
						onClick={() => setShowEndTimePicker(!showEndTimePicker)}
					>
						{`${dataHelper
							.getProp('trigger.dateScheduling.end.hour', '--')
							.toString()
							.padStart(2, '0')}:${dataHelper
							.getProp('trigger.dateScheduling.end.minute', '--')
							.toString()
							.padStart(2, '0')}`}
					</Button>
					{showEndTimePicker && (
						<div
							className={
								'siteleads-date-scheduling__time-picker-modal'
							}
						>
							<StyledSelect
								value={dataHelper.getProp(
									`trigger.dateScheduling.end.hour`
								)}
								options={hoursOptions}
								onChange={(value) =>
									dataHelper.setProp(
										`trigger.dateScheduling.end.hour`,
										value
									)
								}
								placeholder={'Hour'}
							/>
							<StyledSelect
								value={dataHelper.getProp(
									`trigger.dateScheduling.end.minute`
								)}
								options={minutesOptions}
								onChange={(value) =>
									dataHelper.setProp(
										`trigger.dateScheduling.end.minute`,
										value
									)
								}
								placeholder={'Minute'}
							/>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
