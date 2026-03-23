import { Icon } from '@wordpress/components';
import { SVG } from '@wordpress/primitives';
import {
	SimpleView,
	SimpleLabel,
	VerticalCard,
	HorizontalCard,
	CircleCard,
	ChatView,
	ChannelsBar,
	CTABar,
	SameAsDesktop,
	flags,
	ChatViewMobile,
	NarrowCard,
} from '@siteleads/icons';
import {
	Send,
	MessageCircle,
	MessageSquareText,
	MessageSquare,
	Phone as LucidePhone,
	Smartphone,
	PhoneCall,
	Mail,
} from 'lucide-react';
import _ from 'lodash';
import { __, sprintf } from '@wordpress/i18n';
import googleFonts from '@siteleads/utils/google-fonts';

export const iconTypeOptions = [
	{
		label: __('Send', 'siteleads'),
		value: 'send',
		icon: <Send />,
	},
	{
		label: __('Message Circle', 'siteleads'),
		value: 'message-circle',
		icon: <MessageCircle />,
	},
	{
		label: __('Message Square Text', 'siteleads'),
		value: 'message-square-text',
		icon: <MessageSquareText />,
	},
	{
		label: __('Message Square', 'siteleads'),
		value: 'message-square',
		icon: <MessageSquare />,
	},

	{
		label: __('Phone', 'siteleads'),
		value: 'phone',
		icon: <LucidePhone />,
	},

	{
		label: __('Smartphone', 'siteleads'),
		value: 'smartphone',
		icon: <Smartphone />,
	},

	{
		label: __('Phone call', 'siteleads'),
		value: 'phone-call',
		icon: <PhoneCall />,
	},

	{
		label: __('Mail', 'siteleads'),
		value: 'mail',
		icon: <Mail />,
	},
];

export const popupViewOptionsByDevice = {
	desktop: [
		{
			label: __('Simple view', 'siteleads'),
			value: 'simple',
			icon: <Icon icon={SimpleView} className={'w-[168px] h-[133px]'} />,
			tooltip: __(
				'Shows only channel icons on widget click.',
				'siteleads'
			),
		},
		{
			label: __('Chat view', 'siteleads'),
			value: 'chat',
			icon: <Icon icon={ChatView} className={'w-[168px] h-[133px]'} />,
			tooltip: __(
				'Opens the full chat window on widget click',
				'siteleads'
			),
		},
	],
	mobile: [
		{
			label: __('Same as desktop', 'siteleads'),
			value: 'same-as-desktop',
			icon: (
				<Icon icon={SameAsDesktop} className={'w-[98px] h-[133px]'} />
			),
			icon2: (
				<Icon icon={ChatViewMobile} className={'w-[98px] h-[133px]'} />
			),
			isPro: false,
			tooltip: __(
				'Displays the widget icon in the corner of the screen',
				'siteleads'
			),
		},
		{
			label: __('Channels Bar', 'siteleads'),
			value: 'channels-bar',
			icon: <Icon icon={ChannelsBar} className={'w-[98px] h-[133px]'} />,
			isPro: true,
			tooltip: __(
				'Displays channels in an app-like bottom bar layout.',
				'siteleads'
			),
		},
		{
			label: __('CTA Bar', 'siteleads'),
			value: 'cta-bar',
			icon: <Icon icon={CTABar} className={'w-[98px] h-[133px]'} />,
			isPro: true,
			tooltip: __(
				'Displays a single call-to-action bar instead of icons.',
				'siteleads'
			),
		},
	],
};
export const greetingOptions = [
	{
		label: __('Simple Text', 'siteleads'),
		value: 'simple',
		icon: <Icon icon={SimpleLabel} className={'w-[160px] h-[125px]'} />,
	},
	{
		label: __('Narrow Card', 'siteleads'),
		value: 'narrow',
		icon: <Icon icon={NarrowCard} className={'w-[160px] h-[125px]'} />,
	},
	{
		label: __('Vertical Card', 'siteleads'),
		value: 'vertical',
		icon: <Icon icon={VerticalCard} className={'w-[160px] h-[125px]'} />,
	},
	{
		label: __('Horizontal Card', 'siteleads'),
		value: 'horizontal',
		icon: <Icon icon={HorizontalCard} className={'w-[160px] h-[125px]'} />,
	},
	{
		label: __('Circle Card', 'siteleads'),
		value: 'circle',
		icon: <Icon icon={CircleCard} className={'w-[160px] h-[125px]'} />,
	},
];
export const screenAlignmentOptions = [
	{
		label: __('On left', 'siteleads'),
		value: 'left',
	},
	{
		label: __('On right', 'siteleads'),
		value: 'right',
	},
];

export const widgetSizeOptions = [
	{
		label: __('Small', 'siteleads'),
		value: 'small',
	},
	{
		label: __('Medium', 'siteleads'),
		value: 'medium',
	},
	{
		label: __('Large', 'siteleads'),
		value: 'large',
	},
];

export const showOnOptions = [
	{
		label: __('Show on', 'siteleads'),
		value: 'showOn',
	},
	{
		label: __("Don't show on", 'siteleads'),
		value: 'dontShowOn',
	},
];

export const PAGE_TARGETING_VALUES = {
	ALL: 'all',
	ALL_NO_HOMEPAGE: 'all-no-homepage',
	HOMEPAGE: 'homepage',
	POSTS: 'posts',
	PAGES: 'pages',
	SPECIFIC_PAGES: 'specific_pages',
	SPECIFIC_POSTS: 'specific_posts',
	PRODUCTS: 'products',
	SPECIFIC_PRODUCTS: 'specific_products',
};

export const pageTargetingOptions = [
	/*{ label: __('Entire website', 'siteleads'), value: PAGE_TARGETING_VALUES.ALL },*/
	{
		label: __('Homepage only', 'siteleads'),
		value: PAGE_TARGETING_VALUES.HOMEPAGE,
	},
	{
		label: __('Entire website except homepage', 'siteleads'),
		value: PAGE_TARGETING_VALUES.ALL_NO_HOMEPAGE,
	},
	{
		label: __('All single posts', 'siteleads'),
		value: PAGE_TARGETING_VALUES.POSTS,
	},
	{
		label: __('All pages (except single posts)', 'siteleads'),
		value: PAGE_TARGETING_VALUES.PAGES,
	},
	{
		label: __('Specific pages', 'siteleads'),
		value: PAGE_TARGETING_VALUES.SPECIFIC_PAGES,
		hasValues: true,
		valuesLabel: __('Pages', 'siteleads'),
	},
	{
		label: __('Specific posts', 'siteleads'),
		value: PAGE_TARGETING_VALUES.SPECIFIC_POSTS,
		hasValues: true,
		valuesLabel: __('Posts', 'siteleads'),
	},
	{
		label: __('All single products (requires WooCommerce)', 'siteleads'),
		value: PAGE_TARGETING_VALUES.PRODUCTS,
	},
	{
		label: __('Specific products (requires WooCommerce)', 'siteleads'),
		value: PAGE_TARGETING_VALUES.SPECIFIC_PRODUCTS,
		hasValues: true,
		valuesLabel: __('Products', 'siteleads'),
	},
];

export const showOnRulesOptions = [
	{
		label: __('Homepage', 'siteleads'),
		value: 'homepage',
		hasValues: false,
	},
	{
		label: __('Link that contain', 'siteleads'),
		value: 'linkContain',
		valuesLabel: __('Link', 'siteleads'),
	},
	{
		label: __('A specific link', 'siteleads'),
		value: 'specificLink',
		valuesLabel: __('Link', 'siteleads'),
	},
	{
		label: __('Links starting with', 'siteleads'),
		value: 'linksStartWith',
		valuesLabel: __('Link', 'siteleads'),
	},
	{
		label: __('Links ending with', 'siteleads'),
		value: 'linksEndWith',
		valuesLabel: __('Link', 'siteleads'),
	},
	{
		label: __('Wordpress Pages', 'siteleads'),
		value: 'wp_pages',
		valuesLabel: __('Pages', 'siteleads'),
		multiple: true,
	},
	{
		label: __('Wordpress Posts', 'siteleads'),
		value: 'wp_posts',
		valuesLabel: __('Posts', 'siteleads'),
		multiple: true,
	},
	{
		label: __('Wordpress Categories', 'siteleads'),
		value: 'wp_categories',
		valuesLabel: __('Categories', 'siteleads'),
		multiple: true,
	},
	{
		label: __('Wordpress Tags', 'siteleads'),
		value: 'wp_tags',
		valuesLabel: __('Tags', 'siteleads'),
		multiple: true,
	},
];

export const showOnRulesOptionsBySlug = {};
showOnRulesOptions.forEach((rule) => {
	showOnRulesOptionsBySlug[rule.value] = rule;
});

const generateIconComponent = (channel) => {
	// Parse SVG string to extract attributes
	const parser = new DOMParser();
	const svgDoc = parser.parseFromString(
		window.siteLeadsUtils.channelsIcons[channel],
		'image/svg+xml'
	);
	const svgElement = svgDoc.querySelector('svg');

	// Extract all attributes from the SVG element
	const svgAttributes = {};
	if (svgElement) {
		Array.from(svgElement.attributes).forEach((attr) => {
			svgAttributes[attr.name] = attr.value;
		});
	}

	// Get inner HTML without the outer svg tag
	const innerHTML = svgElement ? svgElement.innerHTML : '';

	const IconComponent = (
		<SVG
			{...svgAttributes}
			dangerouslySetInnerHTML={{ __html: innerHTML }}
		/>
	);

	return IconComponent;
};

export const channelsList = window.siteLeadsUtils.channelTypes;

export const channelIconsByName = channelsList.reduce((acc, channel) => {
	acc[channel] = generateIconComponent(channel);
	return acc;
}, {});

export const channelsLabelBySlug = {
	phone: __('Phone', 'siteleads'),
	whatsapp: __('WhatsApp', 'siteleads'),
	email: __('Email', 'siteleads'),
	messenger: __('Messenger', 'siteleads'),
	instagramDm: __('Instagram DM', 'siteleads'),
	instagramPage: __('Instagram Page', 'siteleads'),
	wechat: __('WeChat', 'siteleads'),
	snapchat: __('Snapchat', 'siteleads'),
	discord: __('Discord', 'siteleads'),
	telegram: __('Telegram', 'siteleads'),
	sms: __('SMS', 'siteleads'),
	tiktok: __('TikTok', 'siteleads'),
	x: __('X (Twitter)', 'siteleads'),
	maps: __('Google Maps', 'siteleads'),
	aiAgent: __('AI Assistant', 'siteleads'),
};

export const countryOptions = _.sortBy(
	[
		{ label: 'US', value: '+1', icon: <Icon size={18} icon={flags.US} /> },
		{ label: 'CA', value: '+1', icon: <Icon size={18} icon={flags.CA} /> },
		{ label: 'GB', value: '+44', icon: <Icon size={18} icon={flags.GB} /> },
		{ label: 'AU', value: '+61', icon: <Icon size={18} icon={flags.AU} /> },
		{ label: 'IN', value: '+91', icon: <Icon size={18} icon={flags.IN} /> },
		{ label: 'DE', value: '+49', icon: <Icon size={18} icon={flags.DE} /> },
		{ label: 'JP', value: '+81', icon: <Icon size={18} icon={flags.JP} /> },
		{ label: 'FR', value: '+33', icon: <Icon size={18} icon={flags.FR} /> },
		{ label: 'BR', value: '+55', icon: <Icon size={18} icon={flags.BR} /> },
		{ label: 'CN', value: '+86', icon: <Icon size={18} icon={flags.CN} /> },
		{ label: 'RU', value: '+7', icon: <Icon size={18} icon={flags.RU} /> },
		{ label: 'MX', value: '+52', icon: <Icon size={18} icon={flags.MX} /> },
		{ label: 'ZA', value: '+27', icon: <Icon size={18} icon={flags.ZA} /> },
		{ label: 'KR', value: '+82', icon: <Icon size={18} icon={flags.KR} /> },
		{ label: 'EG', value: '+20', icon: <Icon size={18} icon={flags.EG} /> },
		{
			label: 'NG',
			value: '+234',
			icon: <Icon size={18} icon={flags.NG} />,
		},
		{ label: 'SG', value: '+65', icon: <Icon size={18} icon={flags.SG} /> },
		{ label: 'NZ', value: '+64', icon: <Icon size={18} icon={flags.NZ} /> },
		{ label: 'IT', value: '+39', icon: <Icon size={18} icon={flags.IT} /> },
		{ label: 'ES', value: '+34', icon: <Icon size={18} icon={flags.ES} /> },
		{ label: 'NL', value: '+31', icon: <Icon size={18} icon={flags.NL} /> },
		{
			label: 'SA',
			value: '+966',
			icon: <Icon size={18} icon={flags.SA} />,
		},
		{ label: 'SE', value: '+46', icon: <Icon size={18} icon={flags.SE} /> },
		{ label: 'TR', value: '+90', icon: <Icon size={18} icon={flags.TR} /> },
		{ label: 'CH', value: '+41', icon: <Icon size={18} icon={flags.CH} /> },
		{ label: 'AR', value: '+54', icon: <Icon size={18} icon={flags.AR} /> },
		{
			label: 'KE',
			value: '+254',
			icon: <Icon size={18} icon={flags.KE} />,
		},
		{
			label: 'BG',
			value: '+359',
			icon: <Icon size={18} icon={flags.BG} />,
		},
		{ label: 'ID', value: '+62', icon: <Icon size={18} icon={flags.ID} /> },
		{ label: 'TH', value: '+66', icon: <Icon size={18} icon={flags.TH} /> },
		{ label: 'PH', value: '+63', icon: <Icon size={18} icon={flags.PH} /> },
		{ label: 'PL', value: '+48', icon: <Icon size={18} icon={flags.PL} /> },
		{
			label: 'PT',
			value: '+351',
			icon: <Icon size={18} icon={flags.PT} />,
		},
		{ label: 'CL', value: '+56', icon: <Icon size={18} icon={flags.CL} /> },
		{ label: 'CO', value: '+57', icon: <Icon size={18} icon={flags.CO} /> },
		{ label: 'PE', value: '+51', icon: <Icon size={18} icon={flags.PE} /> },
		{
			label: 'AE',
			value: '+971',
			icon: <Icon size={18} icon={flags.AE} />,
		},
		{
			label: 'IL',
			value: '+972',
			icon: <Icon size={18} icon={flags.IL} />,
		},
		{ label: 'LK', value: '+94', icon: <Icon size={18} icon={flags.LK} /> },
		{
			label: 'IQ',
			value: '+964',
			icon: <Icon size={18} icon={flags.IQ} />,
		},
		{ label: 'VN', value: '+84', icon: <Icon size={18} icon={flags.VN} /> },
		{
			label: 'BD',
			value: '+880',
			icon: <Icon size={18} icon={flags.BD} />,
		},
		{ label: 'BE', value: '+32', icon: <Icon size={18} icon={flags.BE} /> },
		{ label: 'HU', value: '+36', icon: <Icon size={18} icon={flags.HU} /> },
		{
			label: 'CZ',
			value: '+420',
			icon: <Icon size={18} icon={flags.CZ} />,
		},
		{ label: 'RO', value: '+40', icon: <Icon size={18} icon={flags.RO} /> },
		{
			label: 'HR',
			value: '+385',
			icon: <Icon size={18} icon={flags.HR} />,
		},
		{
			label: 'RS',
			value: '+381',
			icon: <Icon size={18} icon={flags.RS} />,
		},
		{
			label: 'SK',
			value: '+421',
			icon: <Icon size={18} icon={flags.SK} />,
		},
		{
			label: 'SI',
			value: '+386',
			icon: <Icon size={18} icon={flags.SI} />,
		},
		{ label: 'NO', value: '+47', icon: <Icon size={18} icon={flags.NO} /> },
		{
			label: 'FI',
			value: '+358',
			icon: <Icon size={18} icon={flags.FI} />,
		},
		{ label: 'DK', value: '+45', icon: <Icon size={18} icon={flags.DK} /> },
		{
			label: 'IS',
			value: '+354',
			icon: <Icon size={18} icon={flags.IS} />,
		},
		{
			label: 'IE',
			value: '+353',
			icon: <Icon size={18} icon={flags.IE} />,
		},
		{ label: 'MY', value: '+60', icon: <Icon size={18} icon={flags.MY} /> },
		{
			label: 'PW',
			value: '+680',
			icon: <Icon size={18} icon={flags.PW} />,
		},
		{
			label: 'FJ',
			value: '+679',
			icon: <Icon size={18} icon={flags.FJ} />,
		},
		{
			label: 'VU',
			value: '+678',
			icon: <Icon size={18} icon={flags.VU} />,
		},
		{
			label: 'PG',
			value: '+675',
			icon: <Icon size={18} icon={flags.PG} />,
		},
		{
			label: 'WS',
			value: '+685',
			icon: <Icon size={18} icon={flags.WS} />,
		},
		{
			label: 'TO',
			value: '+676',
			icon: <Icon size={18} icon={flags.TO} />,
		},
		{
			label: 'TV',
			value: '+688',
			icon: <Icon size={18} icon={flags.TV} />,
		},
		{
			label: 'KI',
			value: '+686',
			icon: <Icon size={18} icon={flags.KI} />,
		},
		{
			label: 'MH',
			value: '+692',
			icon: <Icon size={18} icon={flags.MH} />,
		},
		{
			label: 'NR',
			value: '+674',
			icon: <Icon size={18} icon={flags.NR} />,
		},
		{
			label: 'NU',
			value: '+683',
			icon: <Icon size={18} icon={flags.NU} />,
		},
		{
			label: 'KW',
			value: '+965',
			icon: <Icon size={18} icon={flags.KW} />,
		},
		{
			label: 'QA',
			value: '+974',
			icon: <Icon size={18} icon={flags.QA} />,
		},
		{
			label: 'BH',
			value: '+973',
			icon: <Icon size={18} icon={flags.BH} />,
		},
		{
			label: 'MG',
			value: '+261',
			icon: <Icon size={18} icon={flags.MG} />,
		},
		{
			label: 'CM',
			value: '+237',
			icon: <Icon size={18} icon={flags.CM} />,
		},
		{
			label: 'UG',
			value: '+256',
			icon: <Icon size={18} icon={flags.UG} />,
		},
		{
			label: 'RW',
			value: '+250',
			icon: <Icon size={18} icon={flags.RW} />,
		},
		{
			label: 'TZ',
			value: '+255',
			icon: <Icon size={18} icon={flags.TZ} />,
		},
		{
			label: 'SD',
			value: '+249',
			icon: <Icon size={18} icon={flags.SD} />,
		},
		{
			label: 'LY',
			value: '+218',
			icon: <Icon size={18} icon={flags.LY} />,
		},
		{
			label: 'PS',
			value: '+970',
			icon: <Icon size={18} icon={flags.PS} />,
		},
		{ label: 'KZ', value: '+7', icon: <Icon size={18} icon={flags.KZ} /> },
		{ label: 'GU', value: '+1', icon: <Icon size={18} icon={flags.GU} /> },
		{ label: 'PR', value: '+1', icon: <Icon size={18} icon={flags.PR} /> },
		{ label: 'JM', value: '+1', icon: <Icon size={18} icon={flags.JM} /> },
		{ label: 'BB', value: '+1', icon: <Icon size={18} icon={flags.BB} /> },
		{ label: 'BS', value: '+1', icon: <Icon size={18} icon={flags.BS} /> },
		{ label: 'VC', value: '+1', icon: <Icon size={18} icon={flags.VC} /> },
		{ label: 'LC', value: '+1', icon: <Icon size={18} icon={flags.LC} /> },
		{
			label: 'AW',
			value: '+297',
			icon: <Icon size={18} icon={flags.AW} />,
		},
		{
			label: 'BZ',
			value: '+501',
			icon: <Icon size={18} icon={flags.BZ} />,
		},
		{
			label: 'GT',
			value: '+502',
			icon: <Icon size={18} icon={flags.GT} />,
		},
		{
			label: 'HN',
			value: '+504',
			icon: <Icon size={18} icon={flags.HN} />,
		},
		{
			label: 'SV',
			value: '+503',
			icon: <Icon size={18} icon={flags.SV} />,
		},
		{
			label: 'NI',
			value: '+505',
			icon: <Icon size={18} icon={flags.NI} />,
		},
		{
			label: 'PA',
			value: '+507',
			icon: <Icon size={18} icon={flags.PA} />,
		},
		{
			label: 'PY',
			value: '+595',
			icon: <Icon size={18} icon={flags.PY} />,
		},
		{
			label: 'UY',
			value: '+598',
			icon: <Icon size={18} icon={flags.UY} />,
		},
		{
			label: 'CR',
			value: '+506',
			icon: <Icon size={18} icon={flags.CR} />,
		},
		{ label: 'CU', value: '+53', icon: <Icon size={18} icon={flags.CU} /> },
		{ label: 'DO', value: '+1', icon: <Icon size={18} icon={flags.DO} /> },
		{ label: 'DM', value: '+1', icon: <Icon size={18} icon={flags.DM} /> },
	],
	['label']
);

export const defaultStateOptions = [
	{ label: __('Collapsed', 'siteleads'), value: 'collapsed' },
	{ label: __('Expanded', 'siteleads'), value: 'expanded' },
];

export const iconsDirectionOptions = [
	{ label: __('Vertical', 'siteleads'), value: 'vertical' },
	{ label: __('Horizontal', 'siteleads'), value: 'horizontal' },
];

export const showOptions = [
	{ label: __('All the time', 'siteleads'), value: 'all-the-time' },
	{
		label: __('Hide after first click', 'siteleads'),
		value: 'hide-after-first-click',
	},
];

export const googleFontsOptions = googleFonts.map((font) => ({
	label: font.family,
	value: font.family,
}));

export const displayOnOptions = [
	{ label: __('Desktop and Mobile', 'siteleads'), value: 'all' },
	{ label: __('Desktop', 'siteleads'), value: 'desktop' },
	{ label: __('Mobile', 'siteleads'), value: 'mobile' },
];

export const dayOptions = [
	{ label: __('Everyday', 'siteleads'), value: 'everyday' },
	{ label: __('Sunday', 'siteleads'), value: 'sunday' },
	{ label: __('Monday', 'siteleads'), value: 'monday' },
	{ label: __('Tuesday', 'siteleads'), value: 'tuesday' },
	{ label: __('Wednesday', 'siteleads'), value: 'wednesday' },
	{ label: __('Thursday', 'siteleads'), value: 'thursday' },
	{ label: __('Friday', 'siteleads'), value: 'friday' },
	{ label: __('Saturday', 'siteleads'), value: 'saturday' },
	{ label: __('Weekday', 'siteleads'), value: 'weekday' },
	{ label: __('Sunday to Thursday', 'siteleads'), value: 'sunday-thursday' },
	{ label: __('Weekend', 'siteleads'), value: 'weekend' },
];

export const timezoneOptions = [
	{
		label: sprintf(
			// translators: %s is replaced with the website timezone, e.g. "UTC+2"
			__('Website timezone (%s)', 'siteleads'),
			window.siteLeadsUtils.timezone
		),
		value: 'website',
	},
	...Intl.supportedValuesOf('timeZone').map((timezone) => {
		let label = timezone.replaceAll(/[_]/gi, ' ');

		// Calculate GMT offset by comparing timezone date with UTC date
		const now = new Date();
		const tzString = now.toLocaleString('en-CA', {
			timeZone: timezone,
			year: 'numeric',
			month: '2-digit',
			day: '2-digit',
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit',
			hour12: false,
		});
		const tzDate = new Date(tzString);

		const utcString = now.toLocaleString('en-CA', {
			timeZone: 'UTC',
			year: 'numeric',
			month: '2-digit',
			day: '2-digit',
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit',
			hour12: false,
		});
		const utcDate = new Date(utcString);

		const offsetMs = tzDate - utcDate;
		const offsetHours = Math.floor(offsetMs / (1000 * 60 * 60));
		const offsetMinutes = Math.floor(
			(Math.abs(offsetMs) % (1000 * 60 * 60)) / (1000 * 60)
		);

		const sign = offsetMs >= 0 ? '+' : '-';
		const gmtOffset = `GMT${sign}${Math.abs(offsetHours)
			.toString()
			.padStart(2, '0')}:${offsetMinutes.toString().padStart(2, '0')}`;

		label += ` (${gmtOffset})`;

		return {
			label,
			value: timezone,
		};
	}),
];

export const groupedTimezoneOptions = timezoneOptions.reduce((acc, option) => {
	let groupName = __('Other', 'siteleads');

	if (option.value === 'website') {
		groupName = __('General', 'siteleads');
	} else {
		const parts = option.label.split('/');
		if (parts.length > 1) {
			groupName = parts[0];
		}
	}

	// Find if the group already exists in our accumulator
	const existingGroup = acc.find((g) => g.label === groupName);
	const updatedOption = {
		...option,
		label: option.label.replace(`${groupName}/`, ''),
	};

	if (existingGroup) {
		existingGroup.options.push(updatedOption);
	} else {
		acc.push({
			label: groupName,
			options: [updatedOption],
		});
	}

	return acc;
}, []);

export const attentionEffectOptions = [
	{ label: __('None', 'siteleads'), value: 'none' },
	{ label: __('Shockwave', 'siteleads'), value: 'shockwave' },
	{ label: __('Waggle', 'siteleads'), value: 'waggle' },
	{ label: __('Shine', 'siteleads'), value: 'shine' },
	{ label: __('Bounce', 'siteleads'), value: 'bounce' },
	{ label: __('Blink', 'siteleads'), value: 'blink' },
	{ label: __('Pulse', 'siteleads'), value: 'pulse' },
	{ label: __('Spin', 'siteleads'), value: 'spin' },
];

export const countriesOptions = [
	{ label: __('Afghanistan', 'siteleads'), value: 'AF' },
	{ label: __('Albania', 'siteleads'), value: 'AL' },
	{ label: __('Algeria', 'siteleads'), value: 'DZ' },
	{ label: __('Andorra', 'siteleads'), value: 'AD' },
	{ label: __('Angola', 'siteleads'), value: 'AO' },
	{ label: __('Argentina', 'siteleads'), value: 'AR' },
	{ label: __('Armenia', 'siteleads'), value: 'AM' },
	{ label: __('Australia', 'siteleads'), value: 'AU' },
	{ label: __('Austria', 'siteleads'), value: 'AT' },
	{ label: __('Azerbaijan', 'siteleads'), value: 'AZ' },
	{ label: __('Bahamas', 'siteleads'), value: 'BS' },
	{ label: __('Bahrain', 'siteleads'), value: 'BH' },
	{ label: __('Bangladesh', 'siteleads'), value: 'BD' },
	{ label: __('Belarus', 'siteleads'), value: 'BY' },
	{ label: __('Belgium', 'siteleads'), value: 'BE' },
	{ label: __('Belize', 'siteleads'), value: 'BZ' },
	{ label: __('Benin', 'siteleads'), value: 'BJ' },
	{ label: __('Bhutan', 'siteleads'), value: 'BT' },
	{ label: __('Bolivia', 'siteleads'), value: 'BO' },
	{ label: __('Bosnia and Herzegovina', 'siteleads'), value: 'BA' },
	{ label: __('Botswana', 'siteleads'), value: 'BW' },
	{ label: __('Brazil', 'siteleads'), value: 'BR' },
	{ label: __('Brunei', 'siteleads'), value: 'BN' },
	{ label: __('Bulgaria', 'siteleads'), value: 'BG' },
	{ label: __('Burkina Faso', 'siteleads'), value: 'BF' },
	{ label: __('Burundi', 'siteleads'), value: 'BI' },
	{ label: __('Cambodia', 'siteleads'), value: 'KH' },
	{ label: __('Cameroon', 'siteleads'), value: 'CM' },
	{ label: __('Canada', 'siteleads'), value: 'CA' },
	{ label: __('Chile', 'siteleads'), value: 'CL' },
	{ label: __('China', 'siteleads'), value: 'CN' },
	{ label: __('Colombia', 'siteleads'), value: 'CO' },
	{ label: __('Costa Rica', 'siteleads'), value: 'CR' },
	{ label: __('Croatia', 'siteleads'), value: 'HR' },
	{ label: __('Cuba', 'siteleads'), value: 'CU' },
	{ label: __('Cyprus', 'siteleads'), value: 'CY' },
	{ label: __('Czech Republic', 'siteleads'), value: 'CZ' },
	{ label: __('Denmark', 'siteleads'), value: 'DK' },
	{ label: __('Dominican Republic', 'siteleads'), value: 'DO' },
	{ label: __('Ecuador', 'siteleads'), value: 'EC' },
	{ label: __('Egypt', 'siteleads'), value: 'EG' },
	{ label: __('El Salvador', 'siteleads'), value: 'SV' },
	{ label: __('Estonia', 'siteleads'), value: 'EE' },
	{ label: __('Ethiopia', 'siteleads'), value: 'ET' },
	{ label: __('Finland', 'siteleads'), value: 'FI' },
	{ label: __('France', 'siteleads'), value: 'FR' },
	{ label: __('Georgia', 'siteleads'), value: 'GE' },
	{ label: __('Germany', 'siteleads'), value: 'DE' },
	{ label: __('Greece', 'siteleads'), value: 'GR' },
	{ label: __('Guatemala', 'siteleads'), value: 'GT' },
	{ label: __('Honduras', 'siteleads'), value: 'HN' },
	{ label: __('Hong Kong', 'siteleads'), value: 'HK' },
	{ label: __('Hungary', 'siteleads'), value: 'HU' },
	{ label: __('Iceland', 'siteleads'), value: 'IS' },
	{ label: __('India', 'siteleads'), value: 'IN' },
	{ label: __('Indonesia', 'siteleads'), value: 'ID' },
	{ label: __('Iran', 'siteleads'), value: 'IR' },
	{ label: __('Iraq', 'siteleads'), value: 'IQ' },
	{ label: __('Ireland', 'siteleads'), value: 'IE' },
	{ label: __('Israel', 'siteleads'), value: 'IL' },
	{ label: __('Italy', 'siteleads'), value: 'IT' },
	{ label: __('Jamaica', 'siteleads'), value: 'JM' },
	{ label: __('Japan', 'siteleads'), value: 'JP' },
	{ label: __('Jordan', 'siteleads'), value: 'JO' },
	{ label: __('Kazakhstan', 'siteleads'), value: 'KZ' },
	{ label: __('Kenya', 'siteleads'), value: 'KE' },
	{ label: __('Kuwait', 'siteleads'), value: 'KW' },
	{ label: __('Kyrgyzstan', 'siteleads'), value: 'KG' },
	{ label: __('Latvia', 'siteleads'), value: 'LV' },
	{ label: __('Lebanon', 'siteleads'), value: 'LB' },
	{ label: __('Libya', 'siteleads'), value: 'LY' },
	{ label: __('Lithuania', 'siteleads'), value: 'LT' },
	{ label: __('Luxembourg', 'siteleads'), value: 'LU' },
	{ label: __('Malaysia', 'siteleads'), value: 'MY' },
	{ label: __('Maldives', 'siteleads'), value: 'MV' },
	{ label: __('Malta', 'siteleads'), value: 'MT' },
	{ label: __('Mexico', 'siteleads'), value: 'MX' },
	{ label: __('Moldova', 'siteleads'), value: 'MD' },
	{ label: __('Monaco', 'siteleads'), value: 'MC' },
	{ label: __('Mongolia', 'siteleads'), value: 'MN' },
	{ label: __('Montenegro', 'siteleads'), value: 'ME' },
	{ label: __('Morocco', 'siteleads'), value: 'MA' },
	{ label: __('Nepal', 'siteleads'), value: 'NP' },
	{ label: __('Netherlands', 'siteleads'), value: 'NL' },
	{ label: __('New Zealand', 'siteleads'), value: 'NZ' },
	{ label: __('Nicaragua', 'siteleads'), value: 'NI' },
	{ label: __('Nigeria', 'siteleads'), value: 'NG' },
	{ label: __('North Korea', 'siteleads'), value: 'KP' },
	{ label: __('North Macedonia', 'siteleads'), value: 'MK' },
	{ label: __('Norway', 'siteleads'), value: 'NO' },
	{ label: __('Oman', 'siteleads'), value: 'OM' },
	{ label: __('Pakistan', 'siteleads'), value: 'PK' },
	{ label: __('Panama', 'siteleads'), value: 'PA' },
	{ label: __('Paraguay', 'siteleads'), value: 'PY' },
	{ label: __('Peru', 'siteleads'), value: 'PE' },
	{ label: __('Philippines', 'siteleads'), value: 'PH' },
	{ label: __('Poland', 'siteleads'), value: 'PL' },
	{ label: __('Portugal', 'siteleads'), value: 'PT' },
	{ label: __('Qatar', 'siteleads'), value: 'QA' },
	{ label: __('Romania', 'siteleads'), value: 'RO' },
	{ label: __('Russia', 'siteleads'), value: 'RU' },
	{ label: __('Saudi Arabia', 'siteleads'), value: 'SA' },
	{ label: __('Serbia', 'siteleads'), value: 'RS' },
	{ label: __('Singapore', 'siteleads'), value: 'SG' },
	{ label: __('Slovakia', 'siteleads'), value: 'SK' },
	{ label: __('Slovenia', 'siteleads'), value: 'SI' },
	{ label: __('South Africa', 'siteleads'), value: 'ZA' },
	{ label: __('South Korea', 'siteleads'), value: 'KR' },
	{ label: __('Spain', 'siteleads'), value: 'ES' },
	{ label: __('Sri Lanka', 'siteleads'), value: 'LK' },
	{ label: __('Sweden', 'siteleads'), value: 'SE' },
	{ label: __('Switzerland', 'siteleads'), value: 'CH' },
	{ label: __('Syria', 'siteleads'), value: 'SY' },
	{ label: __('Taiwan', 'siteleads'), value: 'TW' },
	{ label: __('Tajikistan', 'siteleads'), value: 'TJ' },
	{ label: __('Tanzania', 'siteleads'), value: 'TZ' },
	{ label: __('Thailand', 'siteleads'), value: 'TH' },
	{ label: __('Tunisia', 'siteleads'), value: 'TN' },
	{ label: __('Turkey', 'siteleads'), value: 'TR' },
	{ label: __('Turkmenistan', 'siteleads'), value: 'TM' },
	{ label: __('Uganda', 'siteleads'), value: 'UG' },
	{ label: __('Ukraine', 'siteleads'), value: 'UA' },
	{ label: __('United Arab Emirates', 'siteleads'), value: 'AE' },
	{ label: __('United Kingdom', 'siteleads'), value: 'GB' },
	{ label: __('United States', 'siteleads'), value: 'US' },
	{ label: __('Uruguay', 'siteleads'), value: 'UY' },
	{ label: __('Uzbekistan', 'siteleads'), value: 'UZ' },
	{ label: __('Venezuela', 'siteleads'), value: 'VE' },
	{ label: __('Vietnam', 'siteleads'), value: 'VN' },
	{ label: __('Yemen', 'siteleads'), value: 'YE' },
	{ label: __('Zambia', 'siteleads'), value: 'ZM' },
	{ label: __('Zimbabwe', 'siteleads'), value: 'ZW' },
];

export const smartFeatures = [
	__('Show targeted content based on visitor behavior', 'siteleads'),
	__('Customize look, channels, and timing', 'siteleads'),
	__('Simple analytics and reporting', 'siteleads'),
	__('WordPress-friendly, set up in minutes', 'siteleads'),
];

export const aiFeatures = [
	__('Instant replies, no live staff needed', 'siteleads'),
	__('Captures and qualifies leads automatically', 'siteleads'),
	__('Personalized flows for each visitor', 'siteleads'),
	__('Built-in conversation analytics', 'siteleads'),
];

export const GEO_SERVICES_OPTIONS = [
	{ value: 'siteleads', label: __('SiteLeads Geolocation', 'siteleads') },
	{
		value: 'browser',
		label: __(
			'Browser Geolocation - Requires user permission',
			'siteleads'
		),
	},
];

export const fontWeightOptions = [
	{ value: '300', label: __('Light (300)', 'siteleads') },
	{ value: '400', label: __('Regular (400)', 'siteleads') },
	{ value: '500', label: __('Medium (500)', 'siteleads') },
	{ value: '600', label: __('Semibold (600)', 'siteleads') },
	{ value: '700', label: __('Bold (700)', 'siteleads') },
];

const widgetTemplate = window.siteLeadsUtils.defaultWidgetTemplate;

const defaultWidgetChannels = widgetTemplate.channels;

export { widgetTemplate, defaultWidgetChannels };
