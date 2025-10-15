import '@site-leads/shadcn-ui/styles/tailwind.css';
import './styles/styles.scss';

import { createRoot, StrictMode } from '@wordpress/element';
import domReady from '@wordpress/dom-ready';
import { PluginDataContextWrapper } from '@site-leads/core';
import { MainPage } from '@site-leads/admin-pages/pages';

const rootElementId = 'siteleads-page';
const loadingClass = '--siteleads-is-loading';

const init = () => {
	domReady(function () {
		const rootElement = document.getElementById(rootElementId);

		const root = createRoot(rootElement);

		if (!rootElement) {
			throw new Error('Root element not found');
		}

		rootElement.classList.remove(loadingClass);

		root.render(
			<StrictMode>
				<PluginDataContextWrapper>
					<MainPage />
				</PluginDataContextWrapper>
			</StrictMode>
		);
	});
};

// @ts-ignore
window.siteLeadsInit = init;
