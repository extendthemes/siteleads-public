import { __ } from '@wordpress/i18n';
import { useDataHelper } from '@siteleads/core';
import { useCallback, useMemo } from '@wordpress/element';
import { isTimeIntervalValid } from '@siteleads/admin-pages/pages/utils';
import useWatchForError from '@siteleads/admin-pages/hooks/use-watch-for-error';

const PAGE_NAME = 'step3';

const usePageValidation = () => {
	const { dataHelper } = useDataHelper();
	const { isEnabled, startDate, endDate, startTime, endTime, showOnPages } =
		useMemo(
			() => ({
				isEnabled: dataHelper.getProp('trigger.dateScheduling.enabled'),
				startDate: dataHelper.getProp(
					'trigger.dateScheduling.startDate'
				),
				endDate: dataHelper.getProp('trigger.dateScheduling.endDate'),
				startTime: dataHelper.getProp(
					'trigger.dateScheduling.startTime',
					'00:00'
				),
				endTime: dataHelper.getProp(
					'trigger.dateScheduling.endTime',
					'23:59'
				),
				showOnPages: dataHelper.getProp('showOnPages'),
			}),
			[dataHelper]
		);

	const timeIntervalInvalid = useMemo(
		() =>
			startDate &&
			endDate &&
			startDate === endDate &&
			!isTimeIntervalValid(startTime, endTime),
		[startDate, endDate, startTime, endTime]
	);

	// Time interval must be valid if date scheduling is enabled
	const validateTimeInterval = useCallback(() => {
		if (!isEnabled) {
			return false;
		}

		// Return the error message string or false
		if (timeIntervalInvalid) {
			return __(
				'Invalid time interval. End time must be greater than start time',
				'siteleads'
			);
		}
		return false;
	}, [timeIntervalInvalid, isEnabled]);
	useWatchForError(PAGE_NAME, 'time', validateTimeInterval, [
		validateTimeInterval,
	]);

	// Dates must be set if date scheduling is enabled
	const validateDates = useCallback(() => {
		if (!isEnabled) {
			return false;
		}

		if (!startDate || !endDate) {
			return __(
				'Dates are not set. Please set start and end dates to validate time interval.',
				'siteleads'
			);
		}
		return false;
	}, [isEnabled, startDate, endDate]);
	useWatchForError(PAGE_NAME, 'dates', validateDates, [validateDates]);

	const validatePageRules = useCallback(() => {
		const isEnabled = showOnPages?.enabled;
		if (!isEnabled) {
			return false;
		}

		const ruleKeys = Object.keys(showOnPages?.rules || []);
		const isInvalid = ruleKeys.some((key) => {
			const rule = showOnPages.rules[key];
			return rule?.action === '' || rule?.value === '';
		});

		return isInvalid
			? __(
					'One or more page rules are invalid. Please check the rules to validate page targeting.',
					'siteleads'
			  )
			: false;
	}, [showOnPages]);
	useWatchForError(PAGE_NAME, 'pageTargeting', validatePageRules, [
		validatePageRules,
	]);
};

export default usePageValidation;
