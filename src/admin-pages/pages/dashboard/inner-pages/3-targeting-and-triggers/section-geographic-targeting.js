import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import TriggerCard from './components/trigger-card';
import { useDataHelper } from '@siteleads/core';
import { SwitchWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path';
import { MultipleSelectWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/multiple-select-with-path';
import { ProFeature } from '@siteleads/admin-pages/components/pro-feature';
import { PRO_FEATURES } from '@siteleads/admin-pages/components/pro-features/utils';
import { SearchableSelectWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/searchable-select-with-path';

export default withErrorBoundary(() => {
	const { dataHelper } = useDataHelper();
	const isEnabled = dataHelper.getProp('trigger.countryTargeting.enabled');
	const country = dataHelper.getProp('trigger.countryTargeting.country');

	return (
		<TriggerCard
			title={'Geographic Targeting'}
			description={__(
				'Adjust widget display by region to reach the right audience.',
				'siteleads'
			)}
			tooltip={__(
				'Restrict the widget to visitors from selected regions',
				'siteleads'
			)}
			switchComponent={
				<ProFeature
					modalProps={PRO_FEATURES.targeting_geographical}
					component={SwitchWithPath}
					label={__('Enabled', 'siteleads')}
					path={'trigger.countryTargeting.enabled'}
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
