import 'react-phone-input-2/lib/style.css';
import {
	Routes,
	Route,
	useDisplayNotices as DisplayNotices,
} from '@site-leads/core';
import { __ } from '@wordpress/i18n';
import { PageLayout } from './page-layout';
import WidgetsInnerPage from './settings-page/inner-pages/widgets';
import { SiteLeadsLogo } from '@site-leads/admin-pages/components/plugin-logo';
import ChannelSelectionInnerPage from './settings-page/inner-pages/channel-selection/channel-selection';
import CustomizationInnerPage from '@site-leads/admin-pages/pages/settings-page/inner-pages/customization/customization';
import WelcomeInnerPage from '@site-leads/admin-pages/pages/settings-page/inner-pages/welcome/welcome';

const MainPage = () => {
	return (
		<div className="siteleads-dashboard-page">
			<div className="siteleads-dashboard-page__banner">
				<div className="siteleads-dashboard-page__banner__inner">
					<SiteLeadsLogo />
					<div className="siteleads-notice-holder">
						<DisplayNotices />
					</div>
				</div>
			</div>

			<div className="siteleads-dashboard-page__content kubio-main-page__content">
				<Routes>
					<Route
						path="siteleads"
						element={
							<PageLayout
								pageTitle={__('Settings', 'siteleads')}
								parentPage={'dashboard'}
							/>
						}
						innerPages={[
							{
								path: 'welcome',
								component: WelcomeInnerPage,
							},
							{
								path: 'widgets',
								component: WidgetsInnerPage,
								helperPath: 'widgets',
							},
							{
								path: 'channel-selection',
								component: ChannelSelectionInnerPage,
								step: 1,
							},
							{
								path: 'customization',
								component: CustomizationInnerPage,
								step: 2,
							},
						]}
					/>
				</Routes>
			</div>
		</div>
	);
};

export { MainPage };
