import { onWidgetsInitialized } from './dom-ready';

export const toggleLauncher = (launcher, type = '') => {
	if (!launcher) {
		return;
	}

	if (type === 'close') {
		launcher.setAttribute('data-is-open', false);
	} else {
		const isOpen = launcher.getAttribute('data-is-open') === 'true';
		launcher.setAttribute('data-is-open', isOpen ? 'false' : 'true');
	}
};

export const closeAllContactLaunchers = (skipChannel = '') => {
	const launchers = document.querySelectorAll(
		'.siteleads-contact-launcher[data-is-open]'
	);
	if (launchers) {
		launchers.forEach((launcher) => {
			if (skipChannel) {
				const channel = launcher.getAttribute('data-channel');
				if (channel === skipChannel) {
					return;
				}
			}

			const isOpen = launcher.getAttribute('data-is-open');
			if (isOpen !== 'false') {
				launcher.setAttribute('data-is-open', false);
			}
		});
	}
};

export const reopenCtaBarIfInView = () => {
	// #if PRO
	const childCounter =
		document.querySelector('.siteleads-cta-bar__menu-content')
			?.childElementCount || -1;

	if (childCounter === 1) {
		return;
	}
	const ctaBar = document.querySelector('.siteleads-cta-bar');

	if (ctaBar && ctaBar.getAttribute('data-cta-menu') === 'false') {
		console.log('reopening cta bar');
		setTimeout(() => {
			ctaBar.setAttribute('data-cta-menu', 'open');
		}, 0);
	}
	// #else
	// No action needed in free version
	// #endif
};

(function () {
	const initCloseButtonsOfContactLauncher = () => {
		const closeButtons = document.querySelectorAll(
			'.siteleads-contact-launcher__content__header__close'
		);

		if (!closeButtons) {
			return;
		}

		closeButtons.forEach((closeButton) => {
			closeButton.addEventListener('click', (e) => {
				e.preventDefault();
				e.stopPropagation();

				const launcher = closeButton.closest(
					'.siteleads-contact-launcher'
				);
				toggleLauncher(launcher, 'close');
				reopenCtaBarIfInView();
			});
		});
	};

	const initChannelLaunchers = () => {
		const launcherButtons = document.querySelectorAll(
			'.siteleads-channel[data-has-launcher=true]'
		);

		const chatbotContainer = document.querySelector(
			'.siteleads-chatbot-container'
		);

		launcherButtons.forEach((launcherButton) => {
			launcherButton.addEventListener('click', (e) => {
				e.preventDefault();
				e.stopPropagation();

				let launcher = launcherButton.nextElementSibling;

				const widget = launcherButton.closest('.siteleads-widget');
				const channel = launcherButton.getAttribute('data-channel');

				if (!launcher) {
					launcher = widget.querySelector(
						'.siteleads-contact-launcher[data-channel="' +
							channel +
							'"]'
					);
				}

				if (!launcher) {
					return;
				}

				// #if PRO
				const ctaBar = document.querySelector('.siteleads-cta-bar');
				if (ctaBar) {
					ctaBar.setAttribute('data-cta-menu', false);
				}
				// #endif

				closeAllContactLaunchers(launcher.getAttribute('data-channel'));
				//this also closes the chatbot if open

				if (chatbotContainer) {
					//chatbotContainer.style.display = 'none';
					chatbotContainer.classList.remove(
						'siteleads-chatbot-opened'
					);
				}
				toggleLauncher(launcher); // Toggle current launcher
			});
		});
	};

	const removeChannelsWithoutContactsInLauncher = () => {
		const channels = document.querySelectorAll(
			':is(.siteleads-chatbot-container__channel, .siteleads-channel[data-has-launcher=true])'
		);

		channels.forEach((channel) => {
			const widget = channel.closest('.siteleads-widget');
			const channelName = channel.getAttribute('data-channel');
			const channelWrapper = channel.closest(
				'.siteleads-channel__wrapper'
			);
			const launcher = widget.querySelector(
				`.siteleads-contact-launcher[data-channel=${channelName}]`
			);

			const contacts = launcher.querySelector(
				'.siteleads-contact-launcher__contact'
			);

			if (!contacts || contacts?.length === 0) {
				channelWrapper.remove();
				launcher.remove();
			}
		});
	};

	const removeChannelsWithoutContactsInChatbot = () => {
		const channels = document.querySelectorAll(
			':is(.siteleads-chatbot-container__channel, .siteleads-channel[data-has-launcher=true])'
		);

		channels.forEach((channel) => {
			const widget = channel.closest('.siteleads-widget');
			const channelName = channel.getAttribute('data-channel');
			const channelWrapper = channel.closest(
				'.siteleads-channel__wrapper'
			);
			const launcher = widget.querySelector(
				`.siteleads-contact-launcher[data-channel=${channelName}]`
			);

			if (!launcher) {
				return;
			}

			const contacts = launcher.querySelectorAll(
				'.siteleads-contact-launcher__contact'
			);
			if (!!contacts) {
				contacts?.forEach((contact) => {
					contact.addEventListener('click', () => {
						const aTag = contact.querySelector('a');

						if (aTag) {
							aTag.click();
						}
					});
				});
			}

			if (!contacts || contacts?.length === 0) {
				if (channelWrapper) {
					channelWrapper.remove();
				} else {
					channel.remove();
				}
				launcher.remove();
			}
		});
	};

	const disableClickingOnOfflineContacts = () => {
		const offlineContacts = document.querySelectorAll(
			'.siteleads-contact-launcher__contact [data-is-online="false"]'
		);

		if (!offlineContacts) {
			return;
		}

		offlineContacts.forEach((contact) => {
			contact.removeAttribute('href');
		});
	};

	const init = () => {
		//removeChannelsWithoutContactsInLauncher();
		removeChannelsWithoutContactsInChatbot();

		initChannelLaunchers();

		initCloseButtonsOfContactLauncher();

		disableClickingOnOfflineContacts();
	};

	onWidgetsInitialized(() => {
		try {
			init();
		} catch (err) {
			console.error('Error initializing analytics:', err);
		}
	});
})();
