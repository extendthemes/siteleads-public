import { trackEvent } from '@siteleads/features/widgets/frontend/js/analytics';
import { toggleLauncher } from '@siteleads/features/widgets/frontend/js/contact-launcher';
import { onWidgetsInitialized } from './dom-ready';

(function () {
	const initCarousel = (locationRoot) => {
		const carousel = locationRoot.querySelector(
			'.siteleads-chatbot-container__channels-carousel'
		);
		if (!carousel) {
			return;
		}

		const widget = carousel.closest('.siteleads-widget');
		const widgetId = widget?.getAttribute('data-widget-id');

		const items = Array.from(
			carousel.querySelectorAll('.siteleads-chatbot-container__channel')
		);
		const numberOfItems = items?.length * 1;
		const visibleItemsPerPage =
			carousel.getAttribute('data-items-per-page') * 1;

		// Init visited channels
		items.forEach((item, index) => {
			if (index < visibleItemsPerPage) {
				item.setAttribute('data-visited', true);
			}
		});

		const btns = locationRoot.querySelectorAll(
			'.siteleads-chatbot-container__nav-buttons button'
		);
		if (btns) {
			btns.forEach((btn) => {
				btn.addEventListener('click', (e) => {
					const itemsToReveal = 2;
					const direction = btn.getAttribute('data-direction');
					const currentPage =
						carousel.getAttribute('data-current') * 1;

					let nextPageIndex = parseInt(currentPage);

					if (direction === 'prev') {
						nextPageIndex -= visibleItemsPerPage;
						if (parseInt(nextPageIndex) >= 0) {
							carousel.style.translate = `calc(-100% / 3 * ${nextPageIndex})`;
							carousel.setAttribute(
								'data-current',
								nextPageIndex
							);
						}
						if (nextPageIndex === 0) {
							btn.setAttribute('disabled', true);
						}
						btns[1].removeAttribute('disabled');
					} else if (direction === 'next') {
						if (parseInt(nextPageIndex) < parseInt(numberOfItems)) {
							nextPageIndex = Math.min(
								parseInt(nextPageIndex) +
									parseInt(visibleItemsPerPage),
								parseInt(numberOfItems)
							);

							carousel.style.translate = `calc(-100% / 3 * ${nextPageIndex})`;
							carousel.setAttribute(
								'data-current',
								nextPageIndex
							);
						}
						if (
							nextPageIndex + visibleItemsPerPage >=
							numberOfItems
						) {
							btn.setAttribute('disabled', true);
						}
						btns[0].removeAttribute('disabled');
					}

					const visitedChannels = carousel.querySelectorAll(
						'.siteleads-chatbot-container__channel[data-visited=true]'
					);
					if (visitedChannels.length < numberOfItems) {
						items
							.slice(
								nextPageIndex,
								nextPageIndex + itemsToReveal + 1
							)
							.forEach((item) => {
								item.setAttribute('data-visited', true);
							});

						trackEvent('widget-click', widgetId);
					}
				});
			});
		}
	};

	const initChannelsWithMultipleContacts = () => {
		const widgets = document.querySelectorAll(
			'.siteleads-widget[data-view=chat]'
		);

		if (!widgets) {
			return;
		}

		widgets.forEach((widget) => {
			const contacts = widget.querySelectorAll(
				'.siteleads-chatbot-container__channels-carousel .siteleads-chatbot-container__channel'
			);

			// foreach contact check if contact data-channel is equal to contact launcher by querying from widget.querySelector(.siteleads-contact-launcher[data-channel=channel])

			contacts.forEach((contact) => {
				contact.addEventListener('click', (e) => {
					const channel = contact.getAttribute('data-channel');
					const launcher = widget.querySelector(
						'.siteleads-contact-launcher[data-channel="' +
							channel +
							'"]'
					);

					if (!launcher) {
						return;
					}

					toggleLauncher(launcher, 'open');
				});
			});
		});
	};

	const init = () => {
		const locationRoots = document.querySelectorAll('.siteleads-root');

		if (!locationRoots) {
			return;
		}

		locationRoots.forEach((locationRoot) => {
			initCarousel(locationRoot);
		});

		initChannelsWithMultipleContacts(); // Takes all widgets into account
	};

	onWidgetsInitialized(() => {
		try {
			init();
		} catch (err) {
			console.error('Error initializing carousel:', err);
		}
	});
})();
