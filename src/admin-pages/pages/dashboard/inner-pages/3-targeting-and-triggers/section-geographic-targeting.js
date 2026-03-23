import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import TriggerCard from './components/trigger-card';
import { useDataHelper } from '@siteleads/core';
import { SwitchWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path';
//#if PRO
import { STATES_BY_COUNTRY } from '@siteleads/admin-pages/config/states';
import { COUNTRIES_OPTIONS } from '@siteleads/admin-pages/config/countries';
import { GEO_SERVICES_OPTIONS } from '@siteleads/admin-pages/pages/config';
//#endif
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
				//#if PRO
				isEnabled && (
					<div className={'grid grid-cols-4 gap-5'}>
						<SearchableSelectWithPath
							label={__('Country', 'siteleads')}
							options={COUNTRIES_OPTIONS}
							path={'trigger.countryTargeting.country'}
							type={'props'}
							afterChange={() =>
								dataHelper.setProp(
									'trigger.countryTargeting.state',
									[],
									{
										mergeData: false,
									}
								)
							}
							allowReset={true}
						/>
						<MultipleSelectWithPath
							label={__('State', 'siteleads')}
							options={country ? STATES_BY_COUNTRY[country] : []}
							path={'trigger.countryTargeting.state'}
							type={'props'}
							placeholder={
								country
									? __('Select…', 'siteleads')
									: __('Select a country first', 'siteleads')
							}
							disabled={!country}
							visibleBadgeLimit={1}
							mergeData={false}
						/>

						<div className={'col-span-2'}>
							<SearchableSelectWithPath
								label={__('Geo location service', 'siteleads')}
								options={GEO_SERVICES_OPTIONS}
								path={'trigger.countryTargeting.service'}
								type={'props'}
								disabled={!country}
								canDeselect={false}
								disableSearch={true}
							/>
						</div>
					</div>
				)
				//#endif
			}
		</TriggerCard>
	);
});
