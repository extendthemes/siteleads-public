export const handleGreetingSize = (widgetEl) => {
	const greetingEl = widgetEl.querySelector('.siteleads-greeting');

	if (greetingEl) {
		greetingEl.addEventListener('animationstart', () => {
			const greetingHeight = greetingEl.querySelector(
				'.siteleads-greeting__card-container'
			).offsetHeight;
			const prevStyle = greetingEl.getAttribute('style') || '';
			const newStyle = `--sl-greeting-height: ${greetingHeight}px; ${prevStyle}`;
			greetingEl.setAttribute('style', newStyle);
		});
	}
};
