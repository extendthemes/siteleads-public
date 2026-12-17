import {
	useDisplayNotices as DisplayNotices,
	Route,
	Routes,
	usePluginData,
} from '@siteleads/core';
import { getSearchParam } from '@siteleads/utils';
import { useEffect, useRef, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import _ from 'lodash';
import 'react-phone-input-2/lib/style.css';
import { PageLayout } from './page-layout';

import { SiteLeadsLogo } from '@siteleads/admin-pages/components/plugin-logo';
import AnalyticsInnerPage from '@siteleads/admin-pages/pages/analytics-page/inner-pages';
import LicenseInnerPage from '@siteleads/admin-pages/pages/license';
import DashboardPage from '@siteleads/admin-pages/pages/dashboard/inner-pages';
import Welcome from '@siteleads/admin-pages/pages/dashboard/inner-pages/0-welcome/welcome';
import Widgets from '@siteleads/admin-pages/pages/dashboard/inner-pages/5-widgets/widgets';
import { FullPageBlurryLoader } from '@siteleads/shadcn-ui/components/wrapped/blurry-loader';

const MainPage = () => {
	const { isReady, onChangePluginData, pluginData, pluginDataHasChanges } =
		usePluginData();
	const pluginDataRef = useRef(pluginData);
	const onChangePluginDataRef = useRef(onChangePluginData);
	const [isReadyDelayed, setIsReadyDelayed] = useState(false);

	useEffect(() => {
		let timeout;
		if (isReady) {
			timeout = setTimeout(() => {
				// Take some extra time after isReady to show the content, to avoid flashes of unstyled content
				// or loading states while the plugin is initializing
				setIsReadyDelayed(true);
			}, 500);
		}

		return () => clearTimeout(timeout);
	}, [isReady]);

	useEffect(() => {
		const preventLeaveWithoutSave = (event) => {
			if (pluginDataHasChanges) {
				event.preventDefault();
				event.returnValue = '';
				event.stopPropagation();
				return false;
			}
		};

		const page = getSearchParam('page');
		const innerPage = getSearchParam('inner_page');
		if (page === 'siteleads' && innerPage !== 'widgets') {
			window.addEventListener('beforeunload', preventLeaveWithoutSave);
		}

		return () => {
			window.removeEventListener('beforeunload', preventLeaveWithoutSave);
		};
	}, [pluginData, pluginDataHasChanges]);

	useEffect(() => {
		pluginDataRef.current = pluginData;
		onChangePluginDataRef.current = onChangePluginData;
	}, [pluginData, onChangePluginData]);

	// Messages from the SiteLeads Cloud iframes of the AI Assistant screens (PRO).

	if (!isReadyDelayed) {
		return <FullPageBlurryLoader />;
	}

	return (
		<>
			<div className="siteleads-page__banner">
				<div className="siteleads-page__banner__inner">
					<SiteLeadsLogo />
					<div className="siteleads-notice-holder">
						<DisplayNotices />
					</div>
				</div>
			</div>

			<div className="relative siteleads-page__content siteleads-routes-container w-full">
				<Routes>
					<Route
						path="siteleads"
						element={
							<PageLayout
								pageTitle={__('Settings', 'siteleads')}
								//parentPage={'dashboard'}
								useCustomHeader={true}
							/>
						}
						innerPages={[
							{
								path: 'welcome',
								component: Welcome,
							},
							{
								path: 'channel-selection',
								component: DashboardPage,
								step: 1,
							},
							{
								path: 'visual-customization',
								component: DashboardPage,
								step: 2,
							},
							{
								path: 'targeting-and-triggers',
								component: DashboardPage,
								step: 3,
							},
							{
								path: 'agent-settings',
								component: DashboardPage,
								step: 4,
							},
							{
								path: 'widgets',
								component: Widgets,
								helperPath: 'widgets',
							},
						]}
					/>
				</Routes>
				<Routes>
					<Route
						path="siteleads-analytics"
						element={
							<PageLayout
								pageTitle={__('Analytics', 'siteleads')}
								useCustomHeader={true}
							/>
						}
						innerPages={[
							{
								path: 'analytics',
								component: AnalyticsInnerPage,
								helperPath: 'widgets',
							},
						]}
					/>
				</Routes>
				{
					// The AI Assistant pages (PRO).
				}
				{
				}
			</div>
		</>
	);
};

export { MainPage };
