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
				//#if PRO

				isEnabled && (
					<>
						<div className={'space-y-2.5 mt-2.5'}>
							<SwitchWithPath
								label={'Direct visit'}
								tooltip={__(
									'Trigger widget for visitors entering directly',
									'siteleads'
								)}
								path={
									'trigger.trafficSource.directVisit.enabled'
								}
								type={'props'}
							/>
							<SwitchWithPath
								label={'Social networks'}
								tooltip={__(
									'Trigger widget for visitors coming from social platforms',
									'siteleads'
								)}
								path={
									'trigger.trafficSource.socialNetworks.enabled'
								}
								type={'props'}
							/>
							<SwitchWithPath
								label={'Search engines'}
								tooltip={__(
									'Trigger widget for visitors coming from search engines',
									'siteleads'
								)}
								path={
									'trigger.trafficSource.searchEngines.enabled'
								}
								type={'props'}
							/>
							<SwitchWithPath
								label={'Google Ads'}
								tooltip={__(
									'Trigger widget for visitors coming from Google Ads campaigns',
									'siteleads'
								)}
								path={'trigger.trafficSource.googleAds.enabled'}
								type={'props'}
							/>
						</div>
					</>
				)
				//#endif
			}
		</TriggerCard>
	);
});
