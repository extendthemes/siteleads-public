import * as basicLightbox from 'basiclightbox';

export function initWechat(widget) {
	const wechatElements = widget.querySelectorAll(
		'.siteleads-channel[data-channel="wechat"]'
	);

	[...wechatElements].forEach((wechat) => {
		const href = wechat.getAttribute('href');
		if (!href) {
			return;
		}

		const imageEl = document.createElement('img');
		imageEl.src = href;
		imageEl.setAttribute('data-weechat-qr', 'true');

		const instance = basicLightbox.create(
			`
            <button class="basicLightbox__close-button" data-basiclightbox-close>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x-icon lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
            <div class="sl-basicLightbox__content">${imageEl.outerHTML}</div>
            `,
			{
				closable: true,
				onShow() {
					const closeButton = instance
						.element()
						.querySelector('.basicLightbox__close-button');
					if (closeButton) {
						closeButton.addEventListener('click', () => {
							instance.close();
						});
					}
				},
			}
		);

		wechat.addEventListener('click', function (event) {
			event.preventDefault();
			basicLightbox;
			instance.show();
		});
	});
}
