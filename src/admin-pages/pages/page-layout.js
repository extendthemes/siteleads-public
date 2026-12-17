import {
	PluginDataHelperContextWrapper,
	usePageData,
	usePluginData,
} from '@siteleads/core';
import { FeatureContentHeader } from '@siteleads/features/feature-content-header';
import { LoaderCircle } from 'lucide-react';
import { useState, useEffect } from '@wordpress/element';
import { getSearchParam } from '@siteleads/utils';
import { addQueryArgs } from '@wordpress/url';
import InnerHeader from '@siteleads/admin-pages/components/inner-header';
import { ValidationContextWrapper } from '@siteleads/admin-pages/pages/context';
import { DebugComponent } from '../components/debug-component';

function PageLayout({ useCustomHeader = false, parentPage, useTabs = false }) {
	const { pluginData, hasWidgets } = usePluginData();
	const { currentPage, currentWidgetId } = usePageData();
	const PageContent = currentPage?.component;
	const [refreshHash, setRefreshHash] = useState(null);

	const hasWidgetPreview =
		currentPage?.path &&
		parentPage === 'dashboard' &&
		!['welcome', 'widgets'].includes(currentPage?.path);

	useEffect(() => {
		if (!pluginData || !currentWidgetId) {
			return;
		}

		let id;

		if (refreshHash !== pluginData[currentWidgetId]?.hash) {
			id = setTimeout(() => {
				setRefreshHash(pluginData[currentWidgetId]?.hash);
			}, 1500);
		}

		return () => {
			clearTimeout(id);
		};
	}, [pluginData, hasWidgetPreview, refreshHash, currentWidgetId]);

	const dataPath = currentPage?.helperPath
		? currentPage.helperPath
		: currentWidgetId;

	if (!PageContent) {
		return null;
	}

	return (
		<PluginDataHelperContextWrapper path={dataPath}>
			<ValidationContextWrapper>
				{(hasWidgets ||
					(currentPage?.path &&
						!['welcome', 'analytics', 'messages', 'leads'].includes(
							currentPage.path
						))) && (
					<>
						{!useCustomHeader && <FeatureContentHeader />}
						{useCustomHeader && <InnerHeader useTabs={useTabs} />}
					</>
				)}

				{!hasWidgetPreview && <PageContent />}

				{hasWidgetPreview && (
					<div
						className={
							'grid grid-cols-[auto_600px] w-max gap-[40px] px-[40px]'
						}
					>
						<PageContent />

						<div
							className={
								'relative grid bg-gray-300 max-h-[800px]'
							}
						>
							<div
								className={
									'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 '
								}
							>
								<div
									className={'grid place-items-center gap-1'}
								>
									<LoaderCircle
										className={'animate-spin text-blue-700'}
										size={30}
									/>
									<span className={'text-lg text-blue-700'}>
										Loading preview
									</span>
								</div>
							</div>

							{refreshHash && (
								<iframe
									title={'siteleads-preview-widget'}
									className={'siteleads-iframe-preview z-10'}
									src={addQueryArgs(
										window.siteLeadsUtils.base_url,
										{
											'siteleads-preview': true,
											'siteleads-preview-nonce':
												window.siteLeadsUtils
													.preview_nonce,
											widgetId: currentWidgetId,
											refreshHash,
											action: getSearchParam('action'),
										}
									)}
									style={{
										width: '100%',
										//maxWidth: '1400px',
										height: '100%',
										//minHeight: '80dvh',
										border: 0,
									}}
									//onLoad={() => console.log('Iframe content has loaded!')}
									allow="clipboard-read; clipboard-write"
									sandbox="allow-popups allow-modals allow-same-origin allow-scripts allow-forms allow-popups-to-escape-sandbox"
								/>
							)}
						</div>
					</div>
				)}

				{
				}

				<DebugComponent />
			</ValidationContextWrapper>
		</PluginDataHelperContextWrapper>
	);
}

export { PageLayout };
