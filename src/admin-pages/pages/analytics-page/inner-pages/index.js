import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { AnalyticsContextWrapper } from './context';

import { getAssetPath } from '@siteleads/utils';

// import { X } from '@siteleads/icons';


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

export default withErrorBoundary(() => {
	let PageComponent;

	PageComponent = AnalyticsPageFree;

	return (
		<AnalyticsContextWrapper>
			<PageComponent />
		</AnalyticsContextWrapper>
	);
});
