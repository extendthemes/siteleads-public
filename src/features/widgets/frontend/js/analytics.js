import { onWidgetsInitialized } from './dom-ready';
import { isPreviewMode } from './utils';

const getOrCreateVisitorId = () => {
	return window.siteLeadsData.getVisitorId();
};

export const trackEvent = (type, widgetId = null, channel = null) => {
	// Get all active channels for the widget
	const widget = document.querySelector(`[data-widget-id="${widgetId}"]`);
	const device = widget.getAttribute('data-device');
	const view = widget.getAttribute('data-view');
	const agentId =
		window.siteLeadsData.widgets?.[widgetId]?.props?.channels?.aiAgent
			?.chatbotData?.id ?? null;

	let channelElements = [];
	if (view === 'chat') {
		if (agentId) {
			channelElements = Array.from(
				widget?.querySelectorAll(
					'.siteleads-chatbot-container__channel[data-visited=true]'
				)
			);
		} else {
			channelElements = Array.from(
				widget?.querySelectorAll(
					'.siteleads-channel__wrapper[data-visited=true] .siteleads-channel'
				)
			);
		}
	} else if (device !== 'mobile' || view === 'simple') {
		channelElements = Array.from(
			widget?.querySelectorAll('.siteleads-channel')
		);
	} else if (view === 'cta-bar') {
		channelElements = Array.from(
			widget?.querySelectorAll('.siteleads-cta-bar__menu-item')
		);
	} else if (view === 'channels-bar') {
		channelElements = Array.from(
			widget?.querySelectorAll(
				'.siteleads-channels-bar .siteleads-channel'
			)
		);
	} else {
		console.log(
			'Cannot track event for widget #',
			widgetId,
			':',
			type,
			' - no channels found.'
		);
		return;
	}

	const hasParentWidget =
		view !== 'channels-bar' &&
		widget.getAttribute('data-single-channel') !== 'true';

	const channels = channelElements?.map((el) =>
		el.getAttribute('data-channel')
	);
	if (agentId) {
		channels.push('aiAgent');
	}
	//

	const data = new FormData();
	const visitorId = getOrCreateVisitorId(); // persistent visitor ID from cookies - siteleads-identifier

	data.set('action', 'siteleads_track_event');
	data.set('security', window.siteLeadsData.track_event_nonce);
	data.set('event_type', type);
	data.set('has_parent_widget', hasParentWidget ? '1' : '0');
	if (channel) {
		data.set('channel', channel);
	}
	if (visitorId) {
		data.set('visitor_id', visitorId);
	}
	if (widgetId) {
		data.set('widget_id', widgetId);
	}
	if (agentId) {
		data.set('agent_id', agentId);
	}
	data.set('page_url', window.location.href);
	data.set('channels', JSON.stringify(channels));

	fetch(window.siteLeadsData.ajax_url, {
		method: 'POST',
		body: data,
		credentials: 'same-origin',
	})
		.then((response) => response.json())
		.then((json) => {
			if (json?.success) {
				console.warn(
					`Event "${type}" logged for widget #${widgetId} "${
						window.siteLeadsData.widgets[widgetId]?.name
					}"${channel ? ` (${channel})` : ''}:`,
					json
				);
			}
		})
		.catch((err) => {
			console.error('Event analytics error:', err);
		});
};

(function () {
	if (isPreviewMode()) {
		return;
	}

	const initChannelEventListeners = (root) => {
		//const root = document.getElementById(rootId);
		const channels = root.querySelectorAll(
			'.siteleads-channel__wrapper a[data-channel], a.siteleads-chatbot-container__channel'
		);

		if (!channels || channels?.length === 0) {
			//console.log('No channels found');
			return;
		}

		channels.forEach((channel) => {
			const widget = channel.closest('[data-widget-id]');
			const widgetId = widget.getAttribute('data-widget-id');

			const launcherSelector =
				'.siteleads-contact-launcher__contact [data-channel=' +
				channel.getAttribute('data-channel') +
				']';
			const hasContactLauncher = !!widget.querySelector(launcherSelector);

			if (hasContactLauncher) {
				return;
			}

			channel.addEventListener('click', (e) => {
				const channelName = channel.getAttribute('data-channel');
				const eventType = ['channel-click'];
				const isSingleChannel = widget.getAttribute(
					'data-single-channel'
				);
				const hasAgent =
					widget.getAttribute('data-has-agent') === 'true';

				let isOpen = false;

				if (isSingleChannel) {
					if (hasAgent) {
						// At this point the chat is already opened.
						isOpen = !widget.querySelector(
							'.siteleads-chatbot-opened'
						);
					} else {
						isOpen = !!widget.querySelector(
							'.siteleads-contact-launcher[data-is-open="true"]'
						);
					}
				}

				if (!isOpen) {
					trackEvent(eventType, widgetId, channelName);
				}
			});
		});
	};

	const initContactEventListener = (root) => {
		const contacts = root.querySelectorAll(
			'.siteleads-contact-launcher__contact'
		);

		if (!contacts || contacts?.length === 0) {
			return;
		}

		contacts.forEach((contact) => {
			contact.addEventListener('click', (e) => {
				const widget = contact.closest('[data-widget-id]');
				const widgetId = widget.getAttribute('data-widget-id');
				const channelName = contact
					.querySelector('[data-channel]')
					?.getAttribute('data-channel');

				const isOffline = !!contact.querySelector(
					'[data-is-online="false"]'
				);

				if (isOffline) {
					return;
				}

				trackEvent('channel-click', widgetId, channelName);
			});
		});
	};

	const initWidgetEventListener = (root) => {
		const buttons = root.querySelectorAll(
			'button.siteleads-button .fc-open-icon'
		);

		if (buttons.length === 0) {
			return;
		}

		buttons.forEach((btn) => {
			const widget = btn.closest('[data-widget-id]');
			const widgetId = widget.getAttribute('data-widget-id');
			const view = widget.getAttribute('data-view');
			const channelsContainer = widget.querySelector(
				'.siteleads-widget__channels, .siteleads-channel-launcher'
			);

			btn.addEventListener('click', (e) => {
				const isOpen =
					channelsContainer?.classList.contains('sl-show-channels') ||
					!!widget.querySelector('.siteleads-chatbot-opened');
				const chatbotWrapper = widget.querySelector(
					'.siteleads-chatbot-container__wrapper'
				);
				const hasAiAgent = !!chatbotWrapper?.shadowRoot;

				if (!isOpen) {
					trackEvent('widget-click', widgetId);
					if (hasAiAgent && view === 'chat') {
						trackEvent('channel-click', widgetId, 'aiAgent');
					}
				}
			});
		});
	};

	const registerWidgetImpression = () => {
		const fabWidgets = document.querySelectorAll('.siteleads-widget');

		if (fabWidgets.length > 0) {
			const observer = new IntersectionObserver((entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const widget = entry.target;
						const widgetId = widget.getAttribute('data-widget-id');
						const device = widget.getAttribute('data-device');
						const view = widget.getAttribute('data-view');
						const isSingleChannel = entry.target.getAttribute(
							'data-single-channel'
						);

						// Channels-bar widgets should also trigger a click event when the user sees the widget
						const eventTypes = ['widget-impression'];
						if (
							isSingleChannel ||
							(device === 'mobile' && view === 'channels-bar')
						) {
							//eventTypes.push('widget-click');
						}

						trackEvent(eventTypes, widgetId);

						observer.unobserve(entry.target);
					}
				});
			});

			fabWidgets.forEach((widget) => observer.observe(widget));
		}
	};

	const init = () => {
		const locationRoots = document.querySelectorAll('.siteleads-root');

		if (!locationRoots) {
			return;
		}

		locationRoots.forEach((locationRoot) => {
			initWidgetEventListener(locationRoot);
			initChannelEventListeners(locationRoot);
			initContactEventListener(locationRoot);
		});

		registerWidgetImpression();
	};

	onWidgetsInitialized(() => {
		try {
			init();
		} catch (err) {
			console.error('Error initializing analytics:', err);
		}
	});
})();
