import { dayOptions } from '@site-leads/admin-pages/pages/settings-page/config';
import { StyledSelect } from '@site-leads/controls';
import { useDataHelper } from '@site-leads/core';
import classnames from 'classnames';
import { __ } from '@wordpress/i18n';
import { Button } from '@wordpress/components';
import { useState } from '@wordpress/element';
import {
	hoursOptions,
	minutesOptions,
} from '@site-leads/admin-pages/pages/settings-page/utils';

export default function DayScheduling({ className }) {
	const { dataHelper } = useDataHelper();
	const [showStartTimePicker, setShowStartTimePicker] = useState(false);
	const [showEndTimePicker, setShowEndTimePicker] = useState(false);

	return (
		<div className={classnames('siteleads-day-scheduling', className)}>
			<StyledSelect
				label={__('Select day', 'siteleads')}
				className={'--vertical'}
				value={dataHelper.getProp('trigger.dayScheduling.value')}
				options={dayOptions}
				onChange={(newValue) =>
					dataHelper.setProp('trigger.dayScheduling.value', newValue)
				}
			/>

			<div className={'siteleads-date-scheduling__date-container'}>
				<span>{__('Start', 'siteleads')}</span>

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
							.getProp('trigger.dayScheduling.start.hour', '--')
							.toString()
							.padStart(2, '0')}:${dataHelper
							.getProp('trigger.dayScheduling.start.minute', '--')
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
									`trigger.dayScheduling.start.hour`
								)}
								options={hoursOptions}
								onChange={(value) =>
									dataHelper.setProp(
										`trigger.dayScheduling.start.hour`,
										value
									)
								}
							/>
							<StyledSelect
								value={dataHelper.getProp(
									`trigger.dayScheduling.start.minute`
								)}
								options={minutesOptions}
								onChange={(value) =>
									dataHelper.setProp(
										`trigger.dayScheduling.start.minute`,
										value
									)
								}
							/>
						</div>
					)}
				</div>
			</div>

			<div className={'siteleads-date-scheduling__date-container'}>
				<span>{__('End', 'siteleads')}</span>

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
							.getProp('trigger.dayScheduling.end.hour', '--')
							.toString()
							.padStart(2, '0')}:${dataHelper
							.getProp('trigger.dayScheduling.end.minute', '--')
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
									`trigger.dayScheduling.end.hour`
								)}
								options={hoursOptions}
								onChange={(value) =>
									dataHelper.setProp(
										`trigger.dayScheduling.end.hour`,
										value
									)
								}
							/>
							<StyledSelect
								value={dataHelper.getProp(
									`trigger.dayScheduling.end.minute`
								)}
								options={minutesOptions}
								onChange={(value) =>
									dataHelper.setProp(
										`trigger.dayScheduling.end.minute`,
										value
									)
								}
							/>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
