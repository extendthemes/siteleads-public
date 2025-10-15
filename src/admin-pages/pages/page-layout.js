import InnerHeader from '@site-leads/admin-pages/components/inner-header';
import { PluginDataHelperContextWrapper, usePageData } from '@site-leads/core';
import { FeatureContentHeader } from '@site-leads/features/feature-content-header';

function PageLayout({ useCustomHeader = false, useTabs = false }) {
	const { currentPage, currentWidgetId } = usePageData();
	const PageContent = currentPage?.component;

	const dataPath = currentPage?.helperPath
		? currentPage.helperPath
		: currentWidgetId;

	if (!PageContent) {
		return null;
	}

	return (
		<PluginDataHelperContextWrapper path={dataPath}>
			{!useCustomHeader && <FeatureContentHeader />}
			{useCustomHeader && <InnerHeader useTabs={useTabs} />}

			<PageContent />
		</PluginDataHelperContextWrapper>
	);
}

export { PageLayout };
