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
	};

	onWidgetsInitialized(() => {
		try {
			init();
		} catch (err) {
			console.error('Error initializing triggers and targeting:', err);
		}
	});
})();
