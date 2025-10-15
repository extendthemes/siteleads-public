import { __ } from '@wordpress/i18n';
import { Route, Routes } from '@site-leads/core';
import { PageLayout } from '@site-leads/admin-pages/pages/page-layout';
import WelcomeInnerPage from '@site-leads/admin-pages/pages/settings-page/inner-pages/welcome/welcome';
import WidgetsInnerPage from '@site-leads/admin-pages/pages/settings-page/inner-pages/widgets';
import ChannelSelectionInnerPage from '@site-leads/admin-pages/pages/settings-page/inner-pages/channel-selection/channel-selection';
import CustomizationInnerPage from '@site-leads/admin-pages/pages/settings-page/inner-pages/customization/customization';

export default function DashboardPageLayout() {
	return (
		<>
			<Routes>
				<Route
					path="site-leads"
					element={
						<PageLayout pageTitle={__('Settings', 'siteleads')} />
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
						/*{
							path: 'create-widget',
							component: CreateWidgetInnerPage,
						},*/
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
		</>
	);
}
