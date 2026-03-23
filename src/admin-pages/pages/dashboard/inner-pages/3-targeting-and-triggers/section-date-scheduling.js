import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { useDataHelper } from '@siteleads/core';
import { memo, useMemo, useCallback } from '@wordpress/element';
import { CardFooter } from '@siteleads/shadcn-ui/components/ui/card.jsx';
import { groupedTimezoneOptions } from '@siteleads/admin-pages/pages/config';
import {
	DatePickerWithPath,
	SwitchWithPath,
} from '@siteleads/shadcn-ui/components/wrapped/with-path';
import TriggerCard from './components/trigger-card';
import { InputTimeWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/input-time-with-path';
import { BadgeX } from 'lucide-react';
import { useValidationContext } from '@siteleads/admin-pages/pages/context';
import usePageValidation from './page-validation';
import { SearchableSelectWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/searchable-select-with-path';
import { parse, addMinutes, subMinutes, format } from 'date-fns';
import { ProFeature } from '@siteleads/admin-pages/components/pro-feature';
import { PRO_FEATURES } from '@siteleads/admin-pages/components/pro-features/utils';

const PAGE_NAME = 'step3';

const ErrorMessage = ({ message }) => {
	if (!message) {
		return null;
	}

	return (
		<div className={'flex items-center gap-1.5'}>
			<BadgeX size={16} className={'text-red-500'} />
			<span className={'text-red-500 text-sm'}>{message}</span>
		</div>
	);
};

const Component = memo(() => {
	const { dataHelper } = useDataHelper();
	const { getPageErrorsByField } = useValidationContext();

	const pageErrors = useMemo(
		() => getPageErrorsByField(PAGE_NAME),
		[getPageErrorsByField]
	);

	const { isEnabled, startDate, endDate, startTime, endTime } = useMemo(
		() => ({
			isEnabled: dataHelper.getProp('trigger.dateScheduling.enabled'),
			startDate: dataHelper.getProp('trigger.dateScheduling.startDate'),
			endDate: dataHelper.getProp('trigger.dateScheduling.endDate'),
			startTime: dataHelper.getProp('trigger.dateScheduling.startTime'),
			endTime: dataHelper.getProp('trigger.dateScheduling.endTime'),
		}),
		[dataHelper]
	);

	//#if PRO
	const createSampleTimeOnDateChange = useCallback(
		(type, value) => {
			if (!value) {
				return;
			}

			let newStartTime = startTime,
				newEndTime = endTime;
			if (
				(type === 'start' && endDate) ||
				(type === 'end' && startDate)
			) {
				if (!startTime && !endTime) {
					newStartTime = '00:00';
					newEndTime = '23:59';
				} else if (!startTime) {
					let newDt = parse(endTime, 'HH:mm', new Date());
					newDt = subMinutes(newDt, 1);
					newStartTime = format(newDt, 'HH:mm');
				} else if (!endTime) {
					let newDt = parse(startTime, 'HH:mm', new Date());
					newDt = addMinutes(newDt, 1);
					newEndTime = format(newDt, 'HH:mm');
				}

				dataHelper.setProp(
					'trigger.dateScheduling.startTime',
					newStartTime
				);
				dataHelper.setProp(
					'trigger.dateScheduling.endTime',
					newEndTime
				);
			}
		},
		[startDate, endDate, startTime, endTime, dataHelper]
	);

	usePageValidation();
	//#endif

	return (
		<TriggerCard
			title={__('Date Scheduling', 'siteleads')}
			description={__(
				'Limit widget visibility to a specific date range',
				'siteleads'
			)}
			tooltip={__(
				'Limit widget visibility to a specific date range',
				'siteleads'
			)}
			switchComponent={
				<ProFeature
					component={SwitchWithPath}
					modalProps={PRO_FEATURES.targeting_date_scheduling}
					label={__('Enabled', 'siteleads')}
					path={'trigger.dateScheduling.enabled'}
					type={'props'}
					wrapperClass={'items-start'}
					labelBefore={true}
				/>
			}
		>
			{
				//#if PRO
				isEnabled && (
					<>
						<div className={'flex gap-2.5 py-2.5'}>
							<div className={'flex-1'}>
								<SearchableSelectWithPath
									label={'Time zone'}
									options={groupedTimezoneOptions}
									groupOptions={true}
									defaultValue={'website'}
									path={'trigger.dateScheduling.timezone'}
									type={'props'}
									tooltip={__(
										'Time zone used to calculate the schedule',
										'siteleads'
									)}
								/>
							</div>

							<div className={'flex flex-col gap-2.5 flex-1'}>
								<DatePickerWithPath
									label={__('Start date', 'siteleads')}
									path={'trigger.dateScheduling.startDate'}
									type={'props'}
									disabledBefore={new Date()}
									disabledAfter={endDate ? endDate : null}
									tooltip={__(
										'Date when the widget becomes active',
										'siteleads'
									)}
									/*beforeChange={(value) =>
									createSampleTimeOnDateChange('start', value)
								}*/
								/>
								<DatePickerWithPath
									label={__('End date', 'siteleads')}
									path={'trigger.dateScheduling.endDate'}
									type={'props'}
									disabledBefore={
										startDate ? startDate : new Date()
									}
									tooltip={__(
										'Date when the widget stops appearing',
										'siteleads'
									)}
									/*beforeChange={(value) =>
									createSampleTimeOnDateChange('end', value)
								}*/
								/>
							</div>

							<div className={'flex flex-col gap-2.5 flex-1'}>
								<InputTimeWithPath
									label={__('Start time', 'siteleads')}
									path={'trigger.dateScheduling.startTime'}
									type={'props'}
									defaultValue={'00:00'}
									disabled={!startDate}
								/>
								<InputTimeWithPath
									label={__('End time', 'siteleads')}
									path={'trigger.dateScheduling.endTime'}
									type={'props'}
									defaultValue={'23:59'}
									disabled={!endDate}
								/>
							</div>
						</div>
						{pageErrors && (
							<CardFooter className={'pb-2.5'}>
								<ErrorMessage message={pageErrors?.time} />
							</CardFooter>
						)}
					</>
				)
				//#endif
			}
		</TriggerCard>
	);
});

export default withErrorBoundary(Component);
