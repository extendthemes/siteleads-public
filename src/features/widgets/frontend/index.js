import './style.scss';

import './js/analytics';
import './js/chat-channels-carousel';
import './js/terms-of-use-notice';
import './js/triggers-and-targeting';
import './js/channels-launcher';
import {
	closeAllContactLaunchers,
	reopenCtaBarIfInView,
	toggleLauncher,
} from './js/contact-launcher';
import { trackEvent } from '@siteleads/features/widgets/frontend/js/analytics';
import domReady from '@wordpress/dom-ready';
import { initAnimations } from './js/animation';
//#if PRO
import { initChangePageTitle } from './js/page-title';
//#endif
import {
	getDataStorage,
	getServiceLocation,
	isLocationInBoundingBox,
	isSimplePreviewMode,
} from './js/utils';
import './js/maintain-preview-url';
import { addMobileWidgetBodySpacer } from './js/mobile-widget-body-spacer';
import { handleGreetingSize } from './js/handle-greeting-size';
import { initWechat } from './js/init-wechat';

function toggleWidgetChannel(root, type = '') {
	const channelsContainer = root.querySelector(
		':is(.siteleads-widget__channels, .siteleads-channel-launcher)'
	);

	// Return early if no channels container (e.g., in CTA bar view)
	if (!channelsContainer) {
		return;
	}

	if (type === 'close') {
		channelsContainer.classList.remove('sl-show-channels');
	} else if (type === 'open') {
		channelsContainer.classList.add('sl-show-channels');
	} else {
		channelsContainer.classList.toggle('sl-show-channels');
	}
}

function toggleAgentChat(widget) {
	const chatbotContainer = widget.querySelector(
		'.siteleads-chatbot-container'
	);

	if (chatbotContainer.classList.contains('siteleads-chatbot-opened')) {
		// Close the chat window if only the agent channel is active
		const parentWidget = chatbotContainer.closest('.siteleads-widget');
		if (parentWidget) {
			closeAllContactLaunchers();
			chatbotContainer.classList.remove('siteleads-chatbot-opened');
		}
	} else {
		//when you open chatbot view , the channels should close
		toggleWidgetChannel(widget, 'close');
		//chatbotContainer.style.display = 'block';
		chatbotContainer.classList.add('siteleads-chatbot-opened');
	}
}

function initHideAfterFirstClick() {
	const root = document.querySelector('.siteleads-root');

	const hide = root.querySelector('[data-hide-after-first-click]');
	if (!hide) {
		return;
	}

	const btn = root.querySelector('.siteleads-button');
	if (btn) {
		btn.addEventListener('click', (e) => {
			const label = root.querySelector('.fc-button-label');
			if (!label) {
				return;
			}

			label.classList.add('--hidden-by-click');
		});
	}
}

async function initWidgets(locationRoot, callback) {
	// On click outside widget
	window.addEventListener('click', function (e) {
		const launcher = e.target.closest(
			':is(.siteleads-contact-launcher, .siteleads-channel-launcher)'
		);
		if (launcher) {
			return;
		}

		// is clicking the channel inside chatbot container carrousel
		const isChannelClicked = e.target.closest(
			'.siteleads-chatbot-container__channel'
		);
		if (isChannelClicked) {
			return;
		}

		const channelsContainers = locationRoot.querySelectorAll(
			':is(.siteleads-widget__channels, .siteleads-channel-launcher)'
		);

		if (!channelsContainers) {
			return;
		}

		const launchers = document.querySelectorAll(
			'.siteleads-contact-launcher[data-is-open]'
		);
		if (launchers) {
			launchers.forEach((launcherEl) => {
				toggleLauncher(launcherEl, 'close');
			});
		}

		reopenCtaBarIfInView();

		channelsContainers.forEach((container) => {
			if (container.getAttribute('is-open')) {
				container.classList.remove('sl-show-channels');
				setTimeout(() => {
					container.setAttribute('is-open', false);
				}, 500); // create a variable in CSS
			}
		});
	});

	if (!locationRoot) {
		return;
	}

	const widgets = locationRoot.querySelectorAll('.siteleads-widget');
	if (widgets) {
		widgets.forEach((widget) => {
			const widgetId = widget.getAttribute('data-widget-id');
			const widgetData = window.siteLeadsData.widgets?.[widgetId] || {};

			const popupView = widget.getAttribute('data-view');
			const isChatView = 'chat' === popupView;
			const device = widget.getAttribute('data-device') || 'desktop';
			// Handle Open/Close widget
			let widgetTrigger = widget.querySelector('.siteleads-button');

			// if isTryingAgent && !isTryingAgentWithChannels
			const isTryingAgent = widgetData?.props?.isTryingAgent;
			const isTryingAgentWithChannels =
				widgetData?.props?.isTryingAgentWithChannels;

			if (isTryingAgent && !isTryingAgentWithChannels) {
				widgetTrigger = widget.querySelector(
					'.siteleads-channel__aiAgent'
				);
			}

			if (!widgetTrigger) {
				return;
			}
			widgetTrigger.addEventListener('click', (e) => {
				e.preventDefault();
				e.stopPropagation();

				const showOnCurrentDevice =
					widgetData?.props?.channels?.aiAgent?.showOn.includes(
						device
					);

				const hasAgent =
					!!widgetData?.props?.channels?.aiAgent?.chatbotData?.id &&
					showOnCurrentDevice;

				let selector = '.siteleads-widget__channels';
				if (isChatView) {
					selector = '.siteleads-channel-launcher';
				}

				if (
					hasAgent &&
					(widgetData.props.activeChannels.length === 1 || isChatView)
				) {
					toggleAgentChat(widget);
				} else {
					const channelsContainer = widget.querySelector(selector);

					if (!channelsContainer) {
						return;
					}
					channelsContainer.classList.toggle('sl-show-channels');

					// close all opened launchers
					closeAllContactLaunchers();
					const chatbotContainer = widget.querySelector(
						'.siteleads-chatbot-container'
					);
					if (chatbotContainer) {
						//chatbotContainer.style.display = 'none';
						chatbotContainer.classList.remove(
							'siteleads-chatbot-opened'
						);
						setTimeout(() => {
							channelsContainer.setAttribute('is-open', true);
						}, 500);
					}
				}
			});

			if (device === 'mobile') {
				const shouldPushBody = ['channels-bar', 'cta-bar'].includes(
					widget.getAttribute('data-view')
				);

				if (shouldPushBody) {
					addMobileWidgetBodySpacer(widget);
				}
			}
		});
	}

	// Handle CTA Bar Menu Toggle - only one CTA Bar displayed at a time
	if (widgets?.[0]) {
		const widget = widgets[0];
		const ctaBar = widget.querySelector('.siteleads-cta-bar');
		if (ctaBar) {
			//const widget = ctaBar.closest('[data-widget-id]');
			const widgetId = widget?.getAttribute('data-widget-id');
			const ctaToggle = ctaBar.querySelector('[data-cta-toggle]');
			const endIcon = ctaBar.querySelector('[data-endicon]');
			const ctaMenuContent = ctaBar.querySelector(
				'.siteleads-cta-bar__menu-content'
			);
			const ctaMenuViewport = ctaBar.querySelector(
				'.siteleads-cta-bar__menu-viewport'
			);
			const scrollUpButton = ctaBar.querySelector(
				'.siteleads-cta-bar__scroll-up-button'
			);
			const scrollDownButton = ctaBar.querySelector(
				'.siteleads-cta-bar__scroll-down-button'
			);

			// Handle scroll arrow clicks
			if (scrollUpButton && ctaMenuViewport) {
				scrollUpButton.addEventListener('click', (e) => {
					e.preventDefault();
					e.stopPropagation();
					ctaMenuViewport.scrollBy({
						top: -64,
						behavior: 'smooth',
					});
				});
			}

			if (scrollDownButton && ctaMenuViewport) {
				scrollDownButton.addEventListener('click', (e) => {
					e.preventDefault();
					e.stopPropagation();
					ctaMenuViewport.scrollBy({
						top: 64,
						behavior: 'smooth',
					});
				});
			}

			if (ctaToggle) {
				ctaToggle.addEventListener('click', (e) => {
					e.preventDefault();
					e.stopPropagation();

					// Check if cta-menu-content has only one child and simulate click
					if (
						ctaMenuContent &&
						ctaMenuViewport.children.length === 1
					) {
						const singleChild = ctaMenuContent.children[0];
						if (
							singleChild &&
							(singleChild.tagName === 'A' ||
								singleChild.querySelector('a'))
						) {
							// Click the child directly (either the anchor or find anchor inside)
							const linkToClick =
								singleChild.tagName === 'A'
									? singleChild
									: singleChild.querySelector('a');
							if (linkToClick) {
								linkToClick.click();
								return; // Exit early, don't perform other cta toggle actions
							}
						}
					}

					// Normal toggle behavior when there are multiple children or no single clickable child
					const currentState = ctaBar.getAttribute('data-cta-menu');
					const newState = currentState.includes('open')
						? 'closed'
						: 'open';
					ctaBar.setAttribute('data-cta-menu', newState);

					// Track event when opening widget
					if (newState === 'open' && widgetId) {
						trackEvent('widget-click', widgetId, 'cta-menu-toggle');
					}

					// Update endicon based on state
					if (endIcon) {
						const svg = endIcon.querySelector('svg');
						if (svg) {
							if (newState === 'open') {
								svg.style.transform = 'rotate(180deg)';
							} else {
								svg.style.transform = 'rotate(0deg)';
							}
						}
					}
				});
			}

			// Close menu when clicking outside
			document.addEventListener('click', (e) => {
				if (!ctaBar.contains(e.target)) {
					ctaBar.setAttribute('data-cta-menu', 'closed');
					// Reset endicon rotation
					if (endIcon) {
						const svg = endIcon.querySelector('svg');
						if (svg) {
							svg.style.transform = 'rotate(0deg)';
						}
					}
				}
			});
		}
	}

	initHideAfterFirstClick();

	callback();
}

async function initChatbotWindow(locationRoot) {
	const widgets = locationRoot.querySelectorAll('.siteleads-widget');

	if (!widgets) {
		return;
	}

	for (const widget of widgets) {
		const chatbotContainer = widget.querySelector(
			'.siteleads-chatbot-container'
		);

		if (!chatbotContainer) {
			continue;
		}

		// Event delegation for AI Assistant clicks (works for all views including CTA bar menu)
		widget.addEventListener('click', (e) => {
			const aiAgentButton = e.target.closest(
				'a.siteleads-channel__aiAgent'
			);

			if (aiAgentButton) {
				e.preventDefault();
				e.stopPropagation();

				toggleWidgetChannel(widget, 'close');

				// #if PRO
				const ctaBar = document.querySelector('.siteleads-cta-bar');
				if (ctaBar) {
					const currentState = ctaBar.getAttribute('data-cta-menu');
					const newState = currentState.includes('ai-open')
						? 'closed'
						: 'ai-open';
					ctaBar.setAttribute('data-cta-menu', newState);
					// ctaBar.setAttribute('data-cta-menu', false);
				}
				// #endif

				// Check if we're in channels-bar view for toggle behavior
				const isChannelsBarView = widget.classList.contains(
					'--sl-channels-bar-view'
				);

				if (isChannelsBarView) {
					// Toggle behavior for channels-bar view
					if (
						chatbotContainer.classList.contains(
							'siteleads-chatbot-opened'
						)
					) {
						chatbotContainer.classList.remove(
							'siteleads-chatbot-opened'
						);
					} else {
						chatbotContainer.classList.add(
							'siteleads-chatbot-opened'
						);
						closeAllContactLaunchers();
					}
				} else if (chatbotContainer.style.display === 'block') {
					// Close the chat window if only the agent channel is active
					const channels = widget.querySelectorAll(
						'.siteleads-channel__wrapper'
					);
					if (channels.length === 1) {
						//chatbotContainer.style.display = 'none';
						chatbotContainer.classList.remove(
							'siteleads-chatbot-opened'
						);
					}
				} else {
					//chatbotContainer.style.display = 'block';
					chatbotContainer.classList.add('siteleads-chatbot-opened');
				}
			}
		});

		const chatbotWrapper = chatbotContainer.querySelector(
			'.siteleads-chatbot-container__wrapper'
		);

		const onLoad = () => {
			const chatbotDocument = chatbotWrapper?.shadowRoot;
			let expectedTarget = null;
			if (chatbotDocument) {
				chatbotDocument.addEventListener('click', (e) => {
					expectedTarget =
						expectedTarget ||
						chatbotDocument.querySelector('header button');
					if (
						e.target !== expectedTarget &&
						!expectedTarget.contains(e.target)
					) {
						return;
					}
					reopenCtaBarIfInView();
					chatbotContainer.classList.remove(
						'siteleads-chatbot-opened'
					);
				});
			}
		};

		// add mutation observer to detect when data-siteleads-widget-initialized is added
		const observer = new MutationObserver((mutationsList) => {
			for (const mutation of mutationsList) {
				if (mutation.type === 'attributes') {
					if (
						mutation.attributeName ===
						'data-siteleads-widget-initialized'
					) {
						onLoad();
						observer.disconnect(); // Stop observing after initialization
					}
				}
			}
		});

		chatbotWrapper.addEventListener(
			'siteleads-chat-widget-initialized',
			() => {
				onLoad();
				observer.disconnect(); // Stop observing after initialization
			}
		);

		observer.observe(chatbotWrapper, {
			attributes: true, // Listen for attribute changes
		});
	}
}

function removeAnimationOnClick(locationRoot) {
	const allWidgets = locationRoot.querySelectorAll(
		'.siteleads-widget.--has-attention-effect'
	);
	if (!allWidgets) {
		return;
	}

	allWidgets.forEach((widget) => {
		const btn = locationRoot.querySelector('.siteleads-button');
		if (btn) {
			btn.addEventListener('click', (e) => {
				widget.classList.remove('--has-attention-effect');
			});
		}
	});
}

function removePendingMessagesOnClick(locationRoot) {
	const allWidgets = locationRoot.querySelectorAll(
		'.siteleads-widget.--has-pending-messages'
	);
	if (!allWidgets) {
		return;
	}

	allWidgets.forEach((widget) => {
		const btn = locationRoot.querySelector('.siteleads-button');
		if (btn) {
			btn.addEventListener('click', (e) => {
				widget.classList.remove('--has-pending-messages');
			});
		}
	});
}

// root is the widget container - can have multiple widgets
const updateWidgetStyle = (locationRoot) => {
	const widgets = locationRoot.querySelectorAll(
		'.siteleads-fc-widgets .siteleads-widget'
	);

	if (!widgets) {
		return;
	}

	widgets.forEach((widget) => {
		const channels = widget.querySelectorAll('.siteleads-channel__wrapper');

		if (channels.length === 1) {
			channels.forEach((channel) => {
				channel.style.transitionDuration = '0s';
				channel.style.opacity = 1;
			});
		}
	});
};

const greetingStorage = getDataStorage();

const isGreetingDismissed = (greetingEl) => {
	if (isSimplePreviewMode()) {
		return false;
	}

	const widgetEl = greetingEl.closest('.siteleads-widget');
	if (!widgetEl) {
		return false;
	}

	const widgetId = widgetEl.getAttribute('data-widget-id');
	if (!widgetId) {
		return false;
	}

	const key = `siteleads-greeting-dismissed-${widgetId}`;

	return greetingStorage.getItem(key) === 'true';
};

const setGreetingDismissed = (greetingEl) => {
	if (isSimplePreviewMode()) {
		return;
	}

	const widgetEl = greetingEl.closest('.siteleads-widget');
	if (!widgetEl) {
		return;
	}

	const widgetId = widgetEl.getAttribute('data-widget-id');
	if (!widgetId) {
		return;
	}

	const key = `siteleads-greeting-dismissed-${widgetId}`;

	greetingStorage.setItem(key, 'true');
};

const calculateAnimationDuration = (greetingEl) => {
	const value =
		window
			.getComputedStyle(greetingEl)
			.getPropertyValue('--sl-animation-duration') || '0.5s';
	const duration = parseFloat(value);
	let multiplier = 1;
	if (value.includes('ms')) {
		multiplier = 1;
	} else if (value.includes('s')) {
		multiplier = 1000;
	}

	return duration * multiplier;
};

const initGreetingDismissal = () => {
	let greetings = [...document.querySelectorAll('.siteleads-greeting')];
	if (!greetings?.length) {
		return;
	}

	if (!isSimplePreviewMode()) {
		greetings = greetings.filter((greeting) => {
			const isDismissed = isGreetingDismissed(greeting);
			if (isDismissed) {
				greeting.remove();
			}
			return !isDismissed;
		});
	}

	const dismissType =
		greetings?.[0]?.getAttribute('data-dismiss') || 'always-on';

	if (greetings?.[0]?.classList.contains('closed')) {
		greetings.forEach((greeting) => {
			greeting.style.display = 'none';
		});
	}

	greetings.forEach((greeting) => {
		const closingToClosedDelay = calculateAnimationDuration(greeting) + 100;
		const seconds = parseInt(
			greeting.getAttribute('data-dismiss-seconds') || '5'
		);
		const closeBtn = greeting.querySelector(
			'.siteleads-greeting__close-button'
		);
		if (closeBtn) {
			closeBtn.addEventListener('click', () => {
				greeting?.classList.add('closing');
				setTimeout(() => {
					greeting?.classList.add('closed');
					greeting?.classList.remove('closing');
				}, closingToClosedDelay);
				setGreetingDismissed(greeting);
			});
		}

		if (dismissType === 'on-widget-click') {
			const widget = greeting.closest('.siteleads-widget');
			const btns = widget.querySelectorAll(
				'.siteleads-button,.siteleads-widget__channels'
			);
			if (btns.length) {
				btns.forEach((btn) => {
					btn.addEventListener('mouseup', () => {
						greeting?.classList.add('closing');
						setTimeout(() => {
							greeting.remove();
						}, closingToClosedDelay);
						setGreetingDismissed(greeting);
					});
				});
			}
		}

		if (dismissType === 'disappear-after-x-seconds' /* && !isPreview */) {
			setTimeout(() => {
				greeting?.classList.add('closing');
				setTimeout(() => {
					greeting.remove();
				}, closingToClosedDelay);
				setGreetingDismissed(greeting);
			}, seconds * 1000);
		}

		// 'always-on' does nothing
	});
};

/**
 * add restrictions to the links like phone, email, chatbot to only be there visually but not open/redirect
 * This restriction is intended for customizer preview + kubio preview using the url param
 * @param root
 */
const addCustomizerPreviewRestrictions = (root) => {
	const hasDontOpenLinksParam = () => {
		try {
			const params = new URLSearchParams(window.location.search);
			return params.has('dont-open-links');
		} catch (e) {
			console.error(e);
		}
		return null;
	};

	if (!window.wp) {
		return;
	}

	const isCustomizerPreview = !!window.wp?.customize?.preview;

	const shouldRestrictLinks = isCustomizerPreview || hasDontOpenLinksParam();

	if (!shouldRestrictLinks) {
		return;
	}

	const preventDefault = (e) => {
		e.stopPropagation();
		e.preventDefault();
	};
	const preventClicksOnLinks = () => {
		const links = root?.querySelectorAll('a.siteleads-channel');
		links.forEach((node) => {
			node.addEventListener('click', preventDefault, true);
		});
	};

	preventClicksOnLinks();
};

const watchElementAttributeChange = (
	targetElement,
	attributeName,
	callback
) => {
	if (!targetElement || !attributeName || !callback) {
		return;
	}

	const mutationCallback = (mutationsList) => {
		for (const mutation of mutationsList) {
			if (
				mutation.type === 'attributes' &&
				mutation.attributeName === attributeName
			) {
				const newValue = targetElement.getAttribute(attributeName);

				callback(newValue);
			}
		}
	};

	const observer = new MutationObserver(mutationCallback);

	observer.observe(targetElement, {
		attributes: true,
	});
};

const setIsSingleChannel = (widget) => {
	const numberOfChannels =
		widget.querySelectorAll('.siteleads-channel__wrapper')?.length ?? 0;

	if (numberOfChannels === 1) {
		widget.setAttribute('data-single-channel', true);
	}
};

const start = async () => {
	const {
		is_preview: isPreview,
		is_live_preview: isLivePreview,
		scripts,
		widgets = {},
	} = window.siteLeadsData || {};

	let currentLocation = null;

	const { shouldRetrieveLocation, locationService } = Object.values(
		widgets
	).reduce(
		(acc, widget) => {
			const nextShould = acc.shouldRetrieveLocation || !!widget.location;
			let location = acc.locationService;

			if (!!widget.location && !location) {
				location = widget.location.service;
			}

			return {
				shouldRetrieveLocation: nextShould,
				locationService: location,
			};
		},
		{
			shouldRetrieveLocation: false,
			locationService: null,
		}
	);

	if (shouldRetrieveLocation) {
		currentLocation = await getServiceLocation(locationService);
	}

	const promises = Object.entries(widgets).map(async ([id, widgetData]) => {
		const widgetPlaceholderEl = document.querySelector(
			`[data-siteleads-widget-placeholders="${id}"]`
		);

		if (!widgetPlaceholderEl) {
			return;
		}

		if (widgetData.location && !isPreview && !isLivePreview) {
			const { bBoxes = [] } = widgetData.location;
			if (!currentLocation) {
				return;
			}

			let isInsideAnyBox = false;
			if (bBoxes.length > 0) {
				for (const box of bBoxes) {
					if (isLocationInBoundingBox(currentLocation, box)) {
						isInsideAnyBox = true;
						break;
					}
				}
			}

			if (!isInsideAnyBox) {
				return;
			}
		}

		widgetPlaceholderEl.outerHTML = widgetData.content;

		const widget = document.querySelector(
			`.siteleads-widget[data-widget-id="${id}"]`
		);

		if (!widget) {
			return;
		}

		handleGreetingSize(widget);
		setIsSingleChannel(widget);
		const hasAgent = widget.getAttribute('data-has-agent');
		if (hasAgent === 'true') {
			const chatWrapper = widget.querySelector(
				'.siteleads-chatbot-container__wrapper'
			);
			watchElementAttributeChange(
				chatWrapper,
				'data-siteleads-widget-initialized',
				(newValue) => {
					if (newValue === 'true') {
						widget.removeAttribute('data-init-state');
					}
				}
			);
		} else {
			widget.removeAttribute('data-init-state');
		}

		initAnimations(widget);
		initWechat(widget);
		//#if PRO
		initChangePageTitle(widget);
		//#endif

		const widgetScripts = scripts.filter((script) => script.widget === id);

		for (const script of widgetScripts) {
			if (script.type === 'url') {
				const scriptEl = document.createElement('script');
				scriptEl.src = script.value;
				scriptEl.onerror = () => {
					widget.removeAttribute('data-init-state');
					widget
						.querySelectorAll(`[data-channel="aiAgent"]`)
						.forEach((channel) => {
							const toRemove =
								channel?.closest(
									'.siteleads-channel__wrapper'
								) || channel;
							toRemove?.remove();
						});

					if (
						widget.querySelectorAll(`[data-channel]`).length === 0
					) {
						widget.remove();
					}
				};
				document.body.appendChild(scriptEl);
			}

			if (script.type === 'config') {
				const { prop, settings } = script.value;
				window[prop] = settings;
			}
		}
	});

	await Promise.allSettled(promises);

	// Remove all remaining placeholders
	document
		.querySelectorAll('[data-siteleads-widget-placeholders]')
		.forEach((el) => {
			el.remove();
		});

	const locationRoots = document.querySelectorAll('.siteleads-root');

	if (!locationRoots) {
		return;
	}

	// Location refers to the widget container position, left or right of the screen
	locationRoots.forEach((locationRoot) => {
		initWidgets(locationRoot, () => {
			initChatbotWindow(locationRoot);
			removeAnimationOnClick(locationRoot);
			removePendingMessagesOnClick(locationRoot);

			updateWidgetStyle(locationRoot);
			initGreetingDismissal(locationRoot);
			addCustomizerPreviewRestrictions(locationRoot);
		});
	});

	const customEvent = new Event('siteleads-widgets-frontend-initialized');
	document.dispatchEvent(customEvent);
};

domReady(() => {
	if (document.body.hasAttribute('data-siteleads-widgets-remote-loaded')) {
		start();
	} else {
		document.addEventListener('siteleads-widgets-remote-loaded', () => {
			start();
		});
	}
});
