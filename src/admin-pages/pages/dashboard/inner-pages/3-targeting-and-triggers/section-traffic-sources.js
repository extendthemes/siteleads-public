import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { useDataHelper } from '@siteleads/core';
import { SwitchWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path';
import TriggerCard from './components/trigger-card';
import { ProFeature } from '@siteleads/admin-pages/components/pro-feature';
import { PRO_FEATURES } from '@siteleads/admin-pages/components/pro-features/utils';

export default withErrorBoundary(() => {
	const { dataHelper } = useDataHelper();
	const isEnabled = dataHelper.getProp('trigger.trafficSource.enabled');

	return (
		<TriggerCard
			title={__('Traffic Sources', 'siteleads')}
			description={__(
				'Target widget visibility by channel to personalize the experience.',
				'siteleads'
			)}
			tooltip={__(
				'Show the widget only for selected traffic sources',
				'siteleads'
			)}
			switchComponent={
				<ProFeature
					modalProps={PRO_FEATURES.targeting_traffic_sources}
					component={SwitchWithPath}
					label={__('Enabled', 'siteleads')}
					path={'trigger.trafficSource.enabled'}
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
