import '@siteleads/shadcn-ui/styles/tailwind.css';
import './styles/styles.scss';

import { createRoot, StrictMode } from '@wordpress/element';
import domReady from '@wordpress/dom-ready';
import { PluginDataContextWrapper } from '@siteleads/core';
import { MainPage } from '@siteleads/admin-pages/pages';
import apiFetch from '@wordpress/api-fetch';
import { ProModalProvider } from './components/pro-features/pro-modal';
import { PostMessagesProvider } from './components/post-messages-modals';
import { Toaster } from '@siteleads/shadcn-ui/components/ui/sonner';
import { ToasterListener } from './components/toaster-listener';
import { TooltipProvider } from '@radix-ui/react-tooltip';
import { BrowserChecker } from './pages/browser-checker';

const rootElementId = 'siteleads-page';
const loadingClass = '--siteleads-is-loading';

window.addEventListener('message', (event) => {
	if (event.data?.type === 'extend-site-leads-api-key-generated') {
		const key = event.data?.apiKey || '';
		const identifier = event.data?.identifier || '';
		if (key && identifier) {
			window.siteLeadsUtils.siteLeadsAIKey = key;
			apiFetch({
				path: '/siteleads/v1/set-ai-api-key',
				method: 'POST',
				data: { key, identifier },
			}).then((response) => {
				if (response?.nextSettings) {
					window.siteLeadsUtils = response.nextSettings;
				}
			});
		}
	}
});

const App = () => {
	return (
		<TooltipProvider
			skipDelayDuration={0}
			delayDuration={750}
			disableHoverableContent={true}
		>
			<PostMessagesProvider>
				<PluginDataContextWrapper>
					<ProModalProvider />
					<MainPage />
					<Toaster
						theme="light"
						position="top-center"
						richColors
						closeButton
						//offset={'45px'}
						toastOptions={{
							style: { paddingRight: '20px' },
							classNames: {
								closeButton:
									'!left-auto !right-1.5 !top-2 !translate-x-1/2 !border-0 bg-transparent',
							},
						}}
						//duration={20000}
					/>
					<ToasterListener />
				</PluginDataContextWrapper>
			</PostMessagesProvider>
		</TooltipProvider>
	);
};

const pagesWithoutBrowserCheck = ['siteleads-leads'];
const innerPagesWithoutBrowserCheck = ['leads'];

const shouldSkipBrowserCheck = () => {
	const queryParams = new URLSearchParams(window.location.search);
	const page = queryParams.get('page');
	const innerPage = queryParams.get('inner_page');

	return (
		pagesWithoutBrowserCheck.includes(page) ||
		innerPagesWithoutBrowserCheck.includes(innerPage)
	);
};

const init = () => {
	const rootElement = document.getElementById(rootElementId);
	if (!rootElement) {
		throw new Error('Root element not found');
	}

	rootElement.classList.remove(loadingClass);

	const root = createRoot(rootElement);

	// if inner_page = leads, show app directly
	let app = (
		<BrowserChecker>
			<App />
		</BrowserChecker>
	);
	if (shouldSkipBrowserCheck()) {
		app = <App />;
	}

	domReady(function () {
		root.render(<StrictMode>{app}</StrictMode>);
	});
};

// @ts-ignore
window.siteLeadsInit = init;
