import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { AnalyticsContextWrapper } from './context';

import { getAssetPath } from '@siteleads/utils';

// import { X } from '@siteleads/icons';

//#if PRO
import AnalyticsProPage from '@siteleads/admin-pages/pages/analytics-page/inner-pages/index.pro';
//#endif

//#if !PRO
import UpgradeToPro from '@siteleads/admin-pages/components/pro-features/upgrade-to-pro';

const AnalyticsPageFree = () => {
	return (
		<>
			<img
				className={'absolute top-[80px] left-0 w-full'}
				alt={'image'}
				src={getAssetPath('/images/backgrounds/analytics-dummy.webp')}
			/>

			<UpgradeToPro feature={'screen_analytics'} />
		</>
	);
};
//#endif

export default withErrorBoundary(() => {
	let PageComponent;

	//#if PRO
	PageComponent = AnalyticsProPage;
	//#else
	PageComponent = AnalyticsPageFree;
	//#endif

	return (
		<AnalyticsContextWrapper>
			<PageComponent />
		</AnalyticsContextWrapper>
	);
});
