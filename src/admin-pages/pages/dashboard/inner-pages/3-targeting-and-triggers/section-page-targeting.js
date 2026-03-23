import { __ } from '@wordpress/i18n';
import { ProFeature } from '@siteleads/admin-pages/components/pro-feature';

//#if PRO
import ShowOnPageRules from './components/show-on-page-rules';
//#endif

import TriggerCard from './components/trigger-card';
import { useDataHelper } from '@siteleads/core';
import { SwitchWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path';

import { useValidationContext } from '@siteleads/admin-pages/pages/context';
import ErrorListMessages from '@siteleads/shadcn-ui/components/wrapped/error-list-messages';
import { PRO_FEATURES } from '@siteleads/admin-pages/components/pro-features/utils';

const SectionPageTargeting = () => {
	const { dataHelper } = useDataHelper();
	const showOnPagesEnabled = dataHelper.getProp('showOnPages.enabled');
	const { getPageFieldError, showErrors } = useValidationContext();

	const pageErrors = getPageFieldError('step3', 'pageTargeting');

	return (
		<TriggerCard
			title={'Page Targeting'}
			description={
				'Specifies on which pages or post types the widget should appear.'
			}
			tooltip={__(
				'Restrict the widget to specific pages or content types',
				'siteleads'
			)}
			switchComponent={
				<ProFeature
					modalProps={PRO_FEATURES.targeting_page}
					component={SwitchWithPath}
					label={__('Enabled', 'siteleads')}
					path={'showOnPages.enabled'}
					type={'props'}
					className={'data-[state=checked]:bg-[var(--contrast)]'}
					wrapperClass={'items-start'}
					labelBefore={true}
				/>
			}
		>
			{
				//#if PRO
				showOnPagesEnabled && <ShowOnPageRules />
				//#endif
			}
			{showErrors && <ErrorListMessages errors={pageErrors} />}
		</TriggerCard>
	);
};

export default SectionPageTargeting;
