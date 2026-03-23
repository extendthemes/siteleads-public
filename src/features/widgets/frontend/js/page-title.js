//if PRO
// transparent svg favicon as placeholder for missing favicon
const TRANSPARENT_SVG_FAVICON =
	'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48L3N2Zz4=';

const ENABLE_FAVICON_TITLE_CHANGE = false;

export const initChangePageTitle = (widget) => {
	if (!widget.hasAttribute('data-custom-title')) {
		return;
	}

	const customTitle = widget.getAttribute('data-custom-title');
	if (!customTitle || customTitle.length === 0) {
		return;
	}

	const originalTitle = document.title;
	let originalFavicon = '';

	if (ENABLE_FAVICON_TITLE_CHANGE) {
		originalFavicon =
			document.querySelector('link[rel="icon"]')?.getAttribute('href') ||
			TRANSPARENT_SVG_FAVICON;
	}

	const color =
		widget
			.querySelector(`[style*="--desktop-widget-color"]`)
			?.style.getPropertyValue('--desktop-widget-color')
			.trim() || '#000000';

	const intervalDuration = 1500;

	const setTitle = () => {
		document.title = customTitle;

		if (!ENABLE_FAVICON_TITLE_CHANGE) {
			return;
		}

		// change favicon to notification icon
		let link = document.querySelector('link[rel="icon"]');
		if (!link) {
			link = document.createElement('link');
			link.setAttribute('rel', 'icon');
			document.head.appendChild(link);
		}

		// make an inline svg image with a circle of the given color
		const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="${color}"/></svg>`;
		const svgBase64 = btoa(svg);
		const dataUrl = `data:image/svg+xml;base64,${svgBase64}`;
		link.setAttribute('type', 'image/svg+xml');
		link.setAttribute('rel', 'icon');
		link.setAttribute('href', dataUrl);
	};

	const restoreTitle = () => {
		document.title = originalTitle;

		if (!ENABLE_FAVICON_TITLE_CHANGE) {
			return;
		}

		// restore originalFavicon
		let link = document.querySelector('link[rel="icon"]');
		if (!link) {
			link = document.createElement('link');
			link.setAttribute('rel', 'icon');
			document.head.appendChild(link);
		}
		link.setAttribute('href', originalFavicon);
	};

	let shouldRestore = false;
	let clicked = false;
	let tid = null;

	[...widget.children].forEach((child) => {
		child.addEventListener('click', () => {
			clicked = true;
			clearInterval(tid);
			restoreTitle();
		});
	});

	tid = setInterval(() => {
		if (clicked) {
			clearInterval(tid);
			return;
		}

		if (shouldRestore) {
			restoreTitle();
			shouldRestore = false;
			return;
		}

		shouldRestore = true;
		setTitle();
	}, intervalDuration);
};

//#endif