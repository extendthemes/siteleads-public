import { useEffect, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { BadgeInfoIcon } from 'lucide-react';

const MIN_SUPPORTED_WIDTH = 1200;

// --- Detection helpers ---

const detectTabletDevice = () => {
	const ua = navigator.userAgent.toLowerCase();
	const isTabletUA =
		(ua.includes('ipad') ||
			(ua.includes('android') && !ua.includes('mobile')) ||
			ua.includes('tablet')) &&
		!ua.includes('mobile');

	const hasTouchSupport =
		'ontouchstart' in window ||
		navigator.maxTouchPoints > 0 ||
		navigator.msMaxTouchPoints > 0;

	return isTabletUA || hasTouchSupport;
};

const detectMobileDevice = () => {
	const ua = navigator.userAgent.toLowerCase();
	return (
		ua.includes('mobile') ||
		ua.includes('iphone') ||
		(ua.includes('android') && ua.includes('mobile'))
	);
};

const isOlderSafari = () => {
	const ua = navigator.userAgent.toLowerCase();
	const isSafari = ua.includes('safari') && !ua.includes('chrome');
	if (isSafari) {
		const versionMatch = ua.match(/version\/(\d+)/);
		if (versionMatch && versionMatch[1]) {
			return parseInt(versionMatch[1], 10) < 17;
		}
	}
	return false;
};

const isInternetExplorer = () => {
	const ua = navigator.userAgent.toLowerCase();
	return ua.includes('msie') || ua.includes('trident');
};

const isOldEdge = () => {
	const ua = navigator.userAgent.toLowerCase();
	// Old Edge uses "Edge/" while Chromium-based Edge uses "Edg/"
	const edgeMatch = ua.match(/edge\/(\d+)/);
	if (edgeMatch && edgeMatch[1]) {
		return parseInt(edgeMatch[1], 10) < 79;
	}
	return false;
};

const Tip = ({ children }) => (
	<span className="siteleads-browser-unsupported-tip">{children}</span>
);

// --- Rule engine ---

const SUPPORTED_STATE = { supported: true, reason: '', title: '' };

const browserNotSupportedTexts = {
	title: __('Browser not supported', 'siteleads'),
	reason: __(
		'You are using an older browser which is not supported. Please update your browser to access the SiteLeads dashboard.',
		'siteleads'
	),
};

// Rules are evaluated in order — first failing rule wins.
// `dynamic: true` means the rule is re-evaluated on window resize.
const rules = [
	{
		name: 'internetExplorer',
		dynamic: false,
		validate: () => {
			if (!isInternetExplorer()) {
				return SUPPORTED_STATE;
			}
			return {
				supported: false,
				...browserNotSupportedTexts,
			};
		},
	},
	{
		name: 'oldEdge',
		dynamic: false,
		validate: () => {
			if (!isOldEdge()) {
				return SUPPORTED_STATE;
			}
			return {
				supported: false,
				...browserNotSupportedTexts,
			};
		},
	},
	{
		name: 'olderSafari',
		dynamic: false,
		validate: () => {
			if (!isOlderSafari()) {
				return SUPPORTED_STATE;
			}
			return {
				supported: false,
				...browserNotSupportedTexts,
			};
		},
	},
	{
		name: 'mobileDevice',
		dynamic: false,
		validate: () => {
			if (!detectMobileDevice()) {
				return SUPPORTED_STATE;
			}
			return {
				supported: false,
				title: __('Device not supported', 'siteleads'),
				reason: (
					<>
						{__(
							'The SiteLeads dashboard is not available on mobile devices. Please use a desktop or laptop computer.',
							'siteleads'
						)}
					</>
				),
			};
		},
	},
	{
		name: 'tabletPortrait',
		dynamic: true,
		validate: () => {
			if (
				detectTabletDevice() &&
				window.innerWidth < MIN_SUPPORTED_WIDTH &&
				window.innerHeight >= MIN_SUPPORTED_WIDTH &&
				window.innerWidth >= 768
			) {
				return {
					supported: false,
					title: __('Please rotate your device', 'siteleads'),
					reason: (
						<>
							{__(
								"It looks like you're using a tablet device. Please rotate your device to landscape mode.",
								'siteleads'
							)}
						</>
					),
				};
			}
			return SUPPORTED_STATE;
		},
	},
	{
		name: 'highZoom',
		dynamic: true,
		validate: () => {
			if (window.innerWidth >= MIN_SUPPORTED_WIDTH) {
				return SUPPORTED_STATE;
			}
			const zoomRatio = window.outerWidth / window.innerWidth;
			if (zoomRatio > 1.5 && window.outerWidth > MIN_SUPPORTED_WIDTH) {
				const isMac = navigator.userAgent.toLowerCase().includes('mac');
				const shortcut = isMac ? '⌘ + 0' : 'Ctrl + 0';
				return {
					supported: false,
					title: __('Zoom level too high', 'siteleads'),
					reason: (
						<>
							{__(
								'Your browser zoom level is too high to display the SiteLeads dashboard properly.',
								'siteleads'
							)}
							<Tip>
								{__('Press', 'siteleads')} <kbd>{shortcut}</kbd>{' '}
								{__('to reset the zoom level.', 'siteleads')}
							</Tip>
						</>
					),
				};
			}
			return SUPPORTED_STATE;
		},
	},
	{
		name: 'windowNotMaximized',
		dynamic: true,
		validate: () => {
			if (window.innerWidth >= MIN_SUPPORTED_WIDTH) {
				return SUPPORTED_STATE;
			}
			// Screen is large enough but the browser window is too narrow
			if (
				screen.availWidth >= MIN_SUPPORTED_WIDTH &&
				window.outerWidth < screen.availWidth * 0.85
			) {
				return {
					supported: false,
					title: __('Window too narrow', 'siteleads'),
					reason: (
						<>
							{__(
								'Your browser window is too narrow to display the SiteLeads dashboard.',
								'siteleads'
							)}
							<Tip>
								{__(
									'Please maximize your browser window or make it wider.',
									'siteleads'
								)}
							</Tip>
						</>
					),
				};
			}
			return SUPPORTED_STATE;
		},
	},
	{
		name: 'lowResolution',
		dynamic: true,
		validate: () => {
			if (window.innerWidth >= MIN_SUPPORTED_WIDTH) {
				return SUPPORTED_STATE;
			}
			return {
				supported: false,
				title: __('Screen resolution not supported', 'siteleads'),
				reason: (
					<>
						{__(
							'Your screen resolution is too low to display the SiteLeads dashboard.',
							'siteleads'
						)}
						<Tip>
							{__(
								'Please use a device with a larger screen.',
								'siteleads'
							)}
						</Tip>
					</>
				),
			};
		},
	},
];

const runRules = () => {
	for (const rule of rules) {
		const result = rule.validate();
		if (!result.supported) {
			return result;
		}
	}
	return SUPPORTED_STATE;
};

// --- Component ---

export const BrowserChecker = ({ children }) => {
	const [{ supported, reason, title }, setState] = useState(runRules);

	useEffect(() => {
		// If a static rule already failed, no resize listener is needed
		const staticRuleFailed = rules.some(
			(rule) => !rule.dynamic && !rule.validate().supported
		);
		if (staticRuleFailed) {
			return;
		}

		const onResize = () => setState(runRules());
		window.addEventListener('resize', onResize);
		return () => window.removeEventListener('resize', onResize);
	}, []);

	useEffect(() => {
		if (!supported) {
			document.body.classList.add('siteleads-browser-unsupported');
		} else {
			document.body.classList.remove('siteleads-browser-unsupported');
		}
	}, [supported]);

	if (!supported) {
		return (
			<div className="siteleads-admin-min-fh siteleads-browser-unsupported-screen siteleads-hide-wp-footer">
				<div className="siteleads-browser-unsupported-icon">
					<BadgeInfoIcon size={60} />
				</div>
				<div className="siteleads-browser-unsupported-texts">
					<div className="siteleads-browser-unsupported-title">
						{title}
					</div>
					<div className="siteleads-browser-unsupported-description">
						{reason}
					</div>
				</div>
			</div>
		);
	}

	return <>{children}</>;
};
