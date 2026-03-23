import { toggleLauncher } from './contact-launcher';
import { trackEvent } from '@siteleads/features/widgets/frontend/js/analytics';
import { onWidgetsInitialized } from './dom-ready';

(function () {
	const initChannelsLauncherCarousel = () => {
		const carousels = document.querySelectorAll(
			'.siteleads-channel-launcher__channels-carousel'
		);
		if (!carousels) {
			return;
		}

		carousels.forEach((carousel) => {
			initSingleChannelLauncherCarousel(carousel);
		});
	};

	const initSingleChannelLauncherCarousel = (carousel) => {
		const navButtons = carousel.querySelectorAll('button');
		const items = Array.from(
			carousel.querySelectorAll(
				'.siteleads-channel-launcher__channels > div'
			)
		);
		const totalItems = items.length;
		const container = carousel.querySelector(
			'.siteleads-channel-launcher__channels'
		);
		const itemsPerPage = carousel.getAttribute('data-items-per-page') * 1;
		const widget = carousel.closest('.siteleads-widget');
		const widgetId = widget?.getAttribute('data-widget-id');

		items.forEach((item, index) => {
			if (index < itemsPerPage) {
				item.setAttribute('data-visited', true);
			}
		});

		navButtons.forEach((btn) => {
			btn.addEventListener('click', (e) => {
				const direction = btn.getAttribute('data-direction');
				const currentPage = carousel.getAttribute('data-current') * 1;

				const itemsToReveal = itemsPerPage;

				let newPage = currentPage;

				if (direction === 'prev' && currentPage > 0) {
					if (parseInt(newPage - itemsToReveal) >= 0) {
						newPage -= itemsToReveal;
						container.style.left = `calc( -${newPage} * calc( var(--sl-items-gap) + var(--sl-contact-size)) + var(--sl-items-gap) )`;
					}
				} else if (
					direction === 'next' &&
					currentPage + itemsPerPage <= totalItems
				) {
					if (
						parseInt(newPage + itemsToReveal) < parseInt(totalItems)
					) {
						newPage = Math.min(
							parseInt(newPage + itemsToReveal),
							parseInt(totalItems)
						);

						container.style.left = `calc( -${newPage} * calc( var(--sl-items-gap) + var(--sl-contact-size)) + var(--sl-items-gap))`;
					}
				}

				carousel.setAttribute('data-current', newPage);

				//disabled buttons if on the edge
				if (newPage === 0) {
					btn.setAttribute('disabled', true);
					navButtons[1].removeAttribute('disabled');
				} else if (newPage + itemsToReveal >= totalItems) {
					navButtons[0].removeAttribute('disabled');
					btn.setAttribute('disabled', true);
				} else {
					navButtons.forEach((btn) =>
						btn.removeAttribute('disabled')
					);
				}

				// Track new revealed items
				const visitedChannels = carousel.querySelectorAll(
					'.siteleads-channel__wrapper[data-visited=true]'
				);

				if (visitedChannels.length < totalItems) {
					items
						.slice(newPage, newPage + itemsToReveal)
						.forEach((item) => {
							item.setAttribute('data-visited', true);
						});

					trackEvent('widget-click', widgetId);
				}
			});
		});
	};

	const initCloseButtonsOfChannelsLauncher = () => {
		const closeButtons = document.querySelectorAll(
			'.siteleads-channel-launcher__content__header__close'
		);

		if (!closeButtons) {
			return;
		}
		closeButtons.forEach((closeButton) => {
			closeButton.addEventListener('click', (e) => {
				e.preventDefault();
				e.stopPropagation();
				const launcher = closeButton.closest(
					'.siteleads-channel-launcher'
				);
				toggleLauncher(launcher, 'close');
				launcher.classList.remove('sl-show-channels');
			});
		});
	};

	const init = () => {
		initChannelsLauncherCarousel();
		initCloseButtonsOfChannelsLauncher();
	};

	onWidgetsInitialized(() => {
		try {
			init();
		} catch (err) {
			console.error('Error initializing analytics:', err);
		}
	});
})();
