import './style.scss';

(function () {
	function domReady(callback) {
		if (typeof document === 'undefined') {
			return;
		}

		if (
			document.readyState === 'complete' || // DOMContentLoaded + Images/Styles/etc loaded, so we call directly.
			document.readyState === 'interactive' // DOMContentLoaded fires at this point, so we call directly.
		) {
			return void callback();
		}

		// DOMContentLoaded has not fired yet, delay callback until then.
		document.addEventListener('DOMContentLoaded', callback);
	}

	function initHideAfterFirstClick() {
		const root = document.querySelector('#siteleads-root');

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

	function initInitialDelay() {
		const root = document.querySelector('#siteleads-root');
		const delayedWidget = root.querySelector('.--hidden-by-delay');
		if (delayedWidget) {
			const delay = delayedWidget.getAttribute('data-initial-delay');

			setTimeout(() => {
				delayedWidget.classList.remove('--hidden-by-delay');
			}, delay * 1000);
		}
	}

	async function initWidgets(callback) {
		window.addEventListener('click', function () {
			const root = document.querySelector('#siteleads-root');

			const channelsContainer = root.querySelector(
				'.floating-container-widget__channels'
			);
			if (!channelsContainer) {
				return;
			}

			if (channelsContainer.getAttribute('is-open')) {
				channelsContainer.classList.remove('show-channels');
				setTimeout(() => {
					channelsContainer.setAttribute('is-open', false);
				}, 500); // create a variable in CSS
			}
		});

		const root = document.querySelector('#siteleads-root');

		if (!root) {
			return;
		}

		const widgets = root.querySelectorAll('.floating-container-widget');
		if (widgets) {
			widgets.forEach((widget) => {
				const btn = widget.querySelector('.siteleads-button');
				if (btn) {
					btn.addEventListener('click', (e) => {
						e.preventDefault();
						e.stopPropagation();

						const channelsContainer = widget.querySelector(
							'.floating-container-widget__channels'
						);
						channelsContainer.classList.toggle('show-channels');

						setTimeout(() => {
							channelsContainer.setAttribute('is-open', true);
						}, 500);
					});
				}
			});
		}

		initHideAfterFirstClick();

		callback();
	}

	function removeAnimationOnClick() {
		const root = document.querySelector('#siteleads-root');

		const allWidgets = root.querySelectorAll(
			'.floating-container-widget.--has-attention-effect'
		);
		if (!allWidgets) {
			return;
		}

		allWidgets.forEach((widget) => {
			const btn = root.querySelector('.siteleads-button');
			if (btn) {
				btn.addEventListener('click', (e) => {
					widget.classList.remove('--has-attention-effect');
				});
			}
		});
	}

	domReady(() => {
		initWidgets(() => {
			initInitialDelay();
			removeAnimationOnClick();
		});
	});
})();
