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
			}
		</TriggerCard>
	);
});

export default withErrorBoundary(Component);
