/**
 * Initializes widget animations and their event listeners.
 * @param {HTMLElement} widget The widget element.
 */

const timeoutIds = new WeakMap();

export const initAnimations = (widget) => {
	timeoutIds.set(widget, null);
	let clicked = false;

	const addSeekerEffect = (initial = false) => {
		widget.classList.remove('--has-attention-effect');

		if (clicked) {
			return;
		}

		if (timeoutIds.get(widget)) {
			clearTimeout(timeoutIds.get(widget));
		}

		const tid = setTimeout(
			() => {
				widget.classList.add('--has-attention-effect');
			},
			initial ? 500 : 3000
		);
		timeoutIds.set(widget, tid);
	};

	const onAnimationEnd = (event) => {
		if (event.animationName === 'sl-widget-button-fade-in') {
			// widget.classList.add('siteleads-entry-animation-finished');
			widget
				.querySelector('.siteleads-init-animation')
				?.classList.remove('siteleads-init-animation');
			addSeekerEffect(true);
			return;
		}

		if (event.animationName.startsWith('siteleads-seeker-')) {
			addSeekerEffect();
		}
	};

	widget.addEventListener('animationend', onAnimationEnd);

	[...widget.children].forEach((child) => {
		child.addEventListener('click', () => {
			clicked = true;
			clearTimeout(timeoutIds.get(widget));
			widget.removeEventListener('animationend', onAnimationEnd);
			widget.classList.remove('--has-attention-effect');
		});
	});

	// on hover on widget, set inline animation none: .siteleads-button,[class*="siteleads-animation__"]
	widget.addEventListener('mouseenter', () => {
		widget
			.querySelector('.siteleads-button,[class*="siteleads-animation__"]')
			?.setAttribute('data-force-animation-stop', 'true');
	});

	widget.addEventListener('mouseleave', () => {
		widget
			.querySelector('.siteleads-button,[class*="siteleads-animation__"]')
			?.removeAttribute('data-force-animation-stop');
		addSeekerEffect();
	});
};
