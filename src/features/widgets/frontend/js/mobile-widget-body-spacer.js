let mobileResizeObserver = null;
const widgetSizes = {};

export const addMobileWidgetBodySpacer = (widget) => {
	const widgetId = widget?.getAttribute('data-widget-id');

	if (!widgetId) {
		return;
	}

	if (!mobileResizeObserver) {
		mobileResizeObserver = new ResizeObserver(() => {
			widgetSizes[widgetId] = widget.getBoundingClientRect().height;

			// get max height of all widgets
			const maxHeight = Math.max(...Object.values(widgetSizes));

			// set body padding bottom to max height
			document.body.style.paddingBottom = maxHeight + 'px';
		});
	}

	mobileResizeObserver.observe(widget);
};
