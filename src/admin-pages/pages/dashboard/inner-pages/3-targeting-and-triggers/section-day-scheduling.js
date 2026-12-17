import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { useDataHelper } from '@siteleads/core';
import { SwitchWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path';
import TriggerCard from './components/trigger-card';

import { ProFeature } from '@siteleads/admin-pages/components/pro-feature';
import { PRO_FEATURES } from '@siteleads/admin-pages/components/pro-features/utils';
import { SearchableSelectWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/searchable-select-with-path';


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
			}
		</TriggerCard>
	);
});
