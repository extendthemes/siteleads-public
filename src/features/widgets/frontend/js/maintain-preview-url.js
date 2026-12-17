(function (location, document, wpURL) {
	if (!wpURL || !wpURL.addQueryArgs) {
		return;
	}

	const previewKey = 'siteleads-live-preview';
	const widgetIdKey = 'widgetId';
	const queryParam = new URLSearchParams(location.search);
	const otherKeys = ['sl-preview-rand', 'siteleads-preview-nonce'];

	const previewValue = queryParam.get(previewKey);
	const widgetIdValue = queryParam.get(widgetIdKey);

	if (!(previewValue || widgetIdValue)) {
		return;
	}

	const keyValues = {};
	[previewKey, widgetIdKey, ...otherKeys].forEach((key) => {
		const value = queryParam.get(key);
		if (value) {
			keyValues[key] = value;
		}
	});

	const protocolRegExp = /^(?:[a-z]+:|#|\?|\.|\/)/i;

	const baseURL = window.siteLeadsData.site_url
		.replace(location.search, '')
		.replace('#' + location.hash, '')
		.replace(protocolRegExp, '')
		.replace(/\/$/, '');

	const keepAliveCurrentUrl = function (root) {
		const elements = Array.from(root.querySelectorAll('a'));

		if (root.nodeName.toLowerCase() === 'a') {
			elements.push(root);
		}

		elements.forEach(function (link) {
			if (link.closest('#wpadminbar')) {
				return;
			}

			// use get attr instead of .href to get the actual attribute value instead of the computed one
			let href = link.getAttribute('href') || '';
			let hash = '';
			try {
				const url = new URL(href);
				hash = url.hash;
				url.hash = '';
				href = url.toString();
			} catch (e) {}

			if (!href.trim()) {
				return;
			}

			const hrefWithoutProtocol = href.replace(protocolRegExp, '');

			if (hrefWithoutProtocol.indexOf(baseURL) === 0) {
				const nextArgs = {};
				Object.keys(keyValues).forEach((key) => {
					nextArgs[key] = keyValues[key];
				});

				let nextURL = wpURL.addQueryArgs(href, nextArgs);

				if (hash) {
					nextURL += hash;
				}

				link.setAttribute('href', nextURL);
			}
		});
	};

	keepAliveCurrentUrl(document.body);

	const mutationObserver = new window.MutationObserver(function (
		mutationList
	) {
		mutationList.forEach(function (mutation) {
			switch (mutation.type) {
				case 'childList':
					mutation.addedNodes.forEach(function (node) {
						if (node.nodeName.toLowerCase() === 'a') {
							keepAliveCurrentUrl(node);
						}
					});
					break;
				case 'attributes':
					if (
						mutation.target.nodeName.toLowerCase() === 'a' &&
						mutation.attributeName === 'href'
					) {
						keepAliveCurrentUrl(mutation.target);
					}
					break;
			}
		});
	});
	mutationObserver.observe(document.body, {
		attributes: true,
		childList: true,
		subtree: true,
	});
})(window.location, window.document, window.wp.url);
