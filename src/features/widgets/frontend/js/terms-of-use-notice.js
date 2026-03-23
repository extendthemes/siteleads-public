import { onWidgetsInitialized } from './dom-ready';

(function () {
	const initTermsOfUseNotice = () => {
		const closeBtns = document.querySelectorAll(
			'.siteleads-widget button.siteleads-chatbot-container__terms-of-use__hide-notice'
		);

		closeBtns.forEach((btn) => {
			btn.addEventListener('click', (e) => {
				const container = btn.closest('.siteleads-chatbot-container');

				container.style.setProperty(
					'--sl-terms-of-use-container-height',
					'0px'
				);

				const notice = container.querySelector(
					'.siteleads-chatbot-container__terms-of-use'
				);

				notice.remove();
			});
		});
	};

	const init = () => {
		initTermsOfUseNotice();
	};

	onWidgetsInitialized(() => {
		try {
			init();
		} catch (err) {
			console.error('Terms of Use Notice Error:', err);
		}
	});
})();
