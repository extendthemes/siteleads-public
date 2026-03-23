import { onWidgetsInitialized } from './dom-ready';
import {
	DATA_DISPLAY_ON_SCROLL,
	DATA_INITIAL_DELAY,
	getScrollPercent,
	isWidgetAlreadyTriggered,
	removeDisplayWidgetData,
	setWidgetAsTriggeredForType,
} from './utils';

(function () {
	//#if PRO
	const displayOnScrollPercentReached = (widget, scrollThreshold = 50) => {
		// Implementation for scroll percent reached trigger

		const triggerOnScrollReached = () => {
			const scrollPercent = getScrollPercent();
			if (scrollPercent >= scrollThreshold) {
				// remove the scroll attribute to avoid retriggering
				removeDisplayWidgetData(widget);

				// Update triggered widgets data for DATA_DISPLAY_ON_SCROLL
				const widgetId = widget.getAttribute('data-widget-id');
				setWidgetAsTriggeredForType(widgetId, DATA_DISPLAY_ON_SCROLL);

				// Remove event after triggering
				window.removeEventListener('scroll', triggerOnScrollReached);
			}
		};

		window.addEventListener('scroll', triggerOnScrollReached);
	};

	const initDisplayOnScrollPercentReached = () => {
		clearAlreadyTriggeredWidgetsForType(DATA_DISPLAY_ON_SCROLL);

		const widgets = document.querySelectorAll(
			'.siteleads-widget[data-display-on-scroll]'
		);
		if (!widgets) {
			return;
		}

		widgets?.forEach((widget) => {
			const percent = parseInt(
				widget.getAttribute(DATA_DISPLAY_ON_SCROLL)
			);

			displayOnScrollPercentReached(widget, percent);
		});
	};

	//#endif

	const clearAlreadyTriggeredWidgetsForType = (type) => {
		const widgets = document.querySelectorAll('.siteleads-widget');
		if (!widgets) {
			return;
		}

		widgets.forEach((widget) => {
			const attributes = widget.getAttributeNames();
			const hasType = attributes.includes(type);

			if (!hasType) {
				return;
			}

			const widgetId = widget.getAttribute('data-widget-id');
			const isAlreadyTriggered = isWidgetAlreadyTriggered(widgetId, type);

			if (isAlreadyTriggered) {
				widget.removeAttribute(type);
			}
		});
	};

	function initInitialDelay() {
		clearAlreadyTriggeredWidgetsForType(DATA_INITIAL_DELAY);

		const widgets = document.querySelectorAll(
			'.siteleads-widget[data-initial-delay]'
		);

		if (widgets) {
			widgets.forEach((widget) => {
				const delay = widget.getAttribute(DATA_INITIAL_DELAY);

				setTimeout(() => {
					removeDisplayWidgetData(widget);

					// Update triggered widgets data for DATA_INITIAL_DELAY
					const widgetId = widget.getAttribute('data-widget-id');
					setWidgetAsTriggeredForType(widgetId, DATA_INITIAL_DELAY);
				}, delay * 1000);
			});
		}
	}

	const init = () => {
		initInitialDelay();
		//#if PRO
		initDisplayOnScrollPercentReached();
		//#endif
	};

	onWidgetsInitialized(() => {
		try {
			init();
		} catch (err) {
			console.error('Error initializing triggers and targeting:', err);
		}
	});
})();
