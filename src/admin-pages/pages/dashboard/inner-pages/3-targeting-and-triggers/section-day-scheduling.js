import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { useDataHelper } from '@siteleads/core';
import { SwitchWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path';
import TriggerCard from './components/trigger-card';

import { ProFeature } from '@siteleads/admin-pages/components/pro-feature';
import { PRO_FEATURES } from '@siteleads/admin-pages/components/pro-features/utils';
import { SearchableSelectWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/searchable-select-with-path';

//#if PRO
import DailySchedulingWithPath from '@siteleads/shadcn-ui/components/wrapped/with-path/daily-scheduling-with-path';
import { groupedTimezoneOptions } from '@siteleads/admin-pages/pages/config';
//#endif

export default withErrorBoundary(() => {
	const { dataHelper } = useDataHelper();
	const isEnabled = dataHelper.getProp('trigger.dayScheduling.enabled');

	return (
		<TriggerCard
			title={__('Day Scheduling', 'siteleads')}
			description={__(
				'Show the widget on key days to match your availability.',
				'siteleads'
			)}
			tooltip={__(
				'Restrict visibility to selected days of the week',
				'siteleads'
			)}
			switchComponent={
				<ProFeature
					component={SwitchWithPath}
					modalProps={PRO_FEATURES.targeting_day_scheduling}
					label={__('Enabled', 'siteleads')}
					path={'trigger.dayScheduling.enabled'}
					type={'props'}
					labelBefore={true}
					wrapperClass={'items-start'}
				/>
			}
		>
			{
				//#if PRO
				isEnabled && (
					<div className={'flex flex-col gap-2'}>
						<div className={'py-2.5 '}>
							<DailySchedulingWithPath
								path={'trigger.dayScheduling'}
								allAsGrid={true}
								showTimezone={false}
							/>
						</div>

						<div className={'w-[calc(50%-5px)]'}>
							<SearchableSelectWithPath
								label={__('Time zone', 'siteleads')}
								options={groupedTimezoneOptions}
								groupOptions={true}
								defaultValue={'website'}
								className={'max-w-[25%]'}
								path={`trigger.dayScheduling.timezone`}
								type={'props'}
							/>
						</div>
					</div>
				)
				//#endif
			}
		</TriggerCard>
	);
});
