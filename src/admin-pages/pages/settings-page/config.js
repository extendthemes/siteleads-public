import { getAssetPath } from '@site-leads/utils';
import { Icon } from '@wordpress/components';
import {
	Email,
	Phone,
	Whatsapp,
	Messenger,
	Discord,
	Telegram,
	SMS,
	TikTok,
	X,
	Maps,
	InstagramDm,
	InstagramPage,
	Wechat,
	Snapchat,
	Widget1,
	Widget2,
	Widget3,
	Widget4,
} from '@site-leads/icons';
import { __ } from '@wordpress/i18n';
import { getExactGMTOffset } from '@site-leads/admin-pages/pages/settings-page/utils';

export const iconTypeOptions = [
	{
		label: 'Icon 1',
		value: 'widget-1',
		icon: <Icon icon={Widget1} size={46} />,
	},
	{
		label: 'Icon 2',
		value: 'widget-2',
		icon: <Icon icon={Widget2} size={46} />,
	},
	{
		label: 'Icon 3',
		value: 'widget-3',
		icon: <Icon icon={Widget3} size={46} />,
	},
	{
		label: 'Icon 4',
		value: 'widget-4',
		icon: <Icon icon={Widget4} size={46} />,
	},
];

export const screenAlignmentOptions = [
	{
		label: 'on left',
		value: 'left',
	},
	{
		label: 'on right',
		value: 'right',
	},
];

export const widgetSizeOptions = [
	{
		label: 'Small',
		value: 'small',
	},
	{
		label: 'Medium',
		value: 'medium',
	},
	{
		label: 'Large',
		value: 'large',
	},
];

export const showOnOptions = [
	{
		label: 'Show on',
		value: 'showOn',
	},
	{
		label: "Don't show on",
		value: 'dontShowOn',
	},
];

export const showOnRulesOptions = [
	{
		label: 'Homepage',
		value: 'homepage',
	},
	{
		label: 'Link that contain',
		value: 'linkContain',
	},
	{
		label: 'A specific link',
		value: 'specificLink',
	},
	{
		label: 'Links starting with',
		value: 'linksStartWith',
	},
	{
		label: 'Links ending with',
		value: 'linksEndWith',
	},
	{
		label: 'Wordpress Pages',
		value: 'wp_pages',
	},
	{
		label: 'Wordpress Posts',
		value: 'wp_posts',
	},
	{
		label: 'Wordpress Categories',
		value: 'wp_categories',
	},
	{
		label: 'Wordpress Tags',
		value: 'wp_tags',
	},
];

export const iconColorOptions = [
	{
		label: 'Green',
		value: 'rgba(2, 153, 0, 1)',
		iconSrc: getAssetPath('/icons/dot-green.svg'),
	},
	{
		label: 'White',
		value: 'rgba(242, 212, 225, 1)',
		iconSrc: getAssetPath('/icons/dot-white.svg'),
	},
	{
		label: 'Black',
		value: 'rgba(0, 0, 0, 1)',
		iconSrc: getAssetPath('/icons/dot-black.svg'),
	},
];

export const channelIconsByName = {
	phone: Phone,
	whatsapp: Whatsapp,
	email: Email,
	messenger: Messenger,
	instagramDm: InstagramDm,
	instagramPage: InstagramPage,
	wechat: Wechat,
	snapchat: Snapchat,
	discord: Discord,
	telegram: Telegram,
	sms: SMS,
	tiktok: TikTok,
	x: X,
	maps: Maps,
};

export const channelsLabelBySlug = {
	phone: 'Phone',
	whatsapp: 'WhatsApp',
	email: 'Email',
	messenger: 'Messenger',
	instagramDm: 'Instagram DM',
	instagramPage: 'Instagram Page',
	wechat: 'WeChat',
	snapchat: 'Snapchat',
	discord: 'Discord',
	telegram: 'Telegram',
	sms: 'SMS',
	tiktok: 'TikTok',
	x: 'X (Twitter)',
	maps: 'Google Maps',
};

export const defaultStateOptions = [
	{ label: 'Collapsed', value: 'collapsed' },
	{ label: 'Expanded', value: 'expanded' },
];

export const iconsDirectionOptions = [
	{ label: 'Vertical', value: 'vertical' },
	{ label: 'Horizontal', value: 'horizontal' },
];

export const showOptions = [
	{ label: 'All the time', value: 'all-the-time' },
	{ label: 'Hide after first click', value: 'hide-after-first-click' },
];

export const googleFontsOptions = [
	{ value: 'Roboto', label: 'Roboto' },
	{ value: 'Open Sans', label: 'Open Sans' },
	{ value: 'Lato', label: 'Lato' },
	{ value: 'Montserrat', label: 'Montserrat' },
	{ value: 'Source Sans Pro', label: 'Source Sans Pro' },
	{ value: 'Nunito', label: 'Nunito' },
	{ value: 'Poppins', label: 'Poppins' },
	{ value: 'Inter', label: 'Inter' },
	{ value: 'Work Sans', label: 'Work Sans' },
	{ value: 'Playfair Display', label: 'Playfair Display' },
	{ value: 'Lora', label: 'Lora' },
	{ value: 'Merriweather', label: 'Merriweather' },
	{ value: 'Source Serif Pro', label: 'Source Serif Pro' },
	{ value: 'Crimson Text', label: 'Crimson Text' },
	{ value: 'Oswald', label: 'Oswald' },
	{ value: 'Raleway', label: 'Raleway' },
	{ value: 'Dancing Script', label: 'Dancing Script' },
	{ value: 'Pacifico', label: 'Pacifico' },
	{ value: 'Bebas Neue', label: 'Bebas Neue' },
	{ value: 'Roboto Mono', label: 'Roboto Mono' },
	{ value: 'Source Code Pro', label: 'Source Code Pro' },
	{ value: 'JetBrains Mono', label: 'JetBrains Mono' },
	{ value: 'Fira Code', label: 'Fira Code' },
];

export const displayOnOptions = [
	{ label: 'Desktop and Mobile', value: 'all' },
	{ label: 'Desktop', value: 'desktop' },
	{ label: 'Mobile', value: 'mobile' },
];

export const timezonesOptions = Object.fromEntries(
	Intl.supportedValuesOf('timeZone').map((tz) => [tz, tz])
);

export const dayOptions = [
	{ label: 'Everyday', value: 'everyday' },
	{ label: 'Sunday', value: 'sunday' },
	{ label: 'Monday', value: 'monday' },
	{ label: 'Tuesday', value: 'tuesday' },
	{ label: 'Wednesday', value: 'wednesday' },
	{ label: 'Thursday', value: 'thursday' },
	{ label: 'Friday', value: 'friday' },
	{ label: 'Saturday', value: 'saturday' },
	{ label: 'Weekday', value: 'weekday' },
	{ label: 'Sunday to Thursday', value: 'sunday-thursday' },
	{ label: 'Weekend', value: 'weekend' },
];

export const timezoneOptions = Intl.supportedValuesOf('timeZone').map(
	(timezone) => ({
		label: timezone,
		value: timezone + '#' + getExactGMTOffset(timezone),
	})
);

export const attentionEffectOptions = [
	{ label: 'None', value: '' },
	{ label: 'Blink', value: 'blink' },
	{ label: 'Bounce', value: 'bounce' },
	{ label: 'Fade', value: 'fade' },
	{ label: 'Floating', value: 'floating' },
	{ label: 'Pulse', value: 'pulse' },
	{ label: 'Sheen', value: 'sheen' },
	{ label: 'Spin', value: 'spin' },
	{ label: 'Shockwave', value: 'shockwave' },
	{ label: 'Waggle', value: 'waggle' },
];

export const countriesOptions = [
	{ label: 'Afghanistan', value: 'AF' },
	{ label: 'Albania', value: 'AL' },
	{ label: 'Algeria', value: 'DZ' },
	{ label: 'Andorra', value: 'AD' },
	{ label: 'Angola', value: 'AO' },
	{ label: 'Argentina', value: 'AR' },
	{ label: 'Armenia', value: 'AM' },
	{ label: 'Australia', value: 'AU' },
	{ label: 'Austria', value: 'AT' },
	{ label: 'Azerbaijan', value: 'AZ' },
	{ label: 'Bahamas', value: 'BS' },
	{ label: 'Bahrain', value: 'BH' },
	{ label: 'Bangladesh', value: 'BD' },
	{ label: 'Belarus', value: 'BY' },
	{ label: 'Belgium', value: 'BE' },
	{ label: 'Belize', value: 'BZ' },
	{ label: 'Benin', value: 'BJ' },
	{ label: 'Bhutan', value: 'BT' },
	{ label: 'Bolivia', value: 'BO' },
	{ label: 'Bosnia and Herzegovina', value: 'BA' },
	{ label: 'Botswana', value: 'BW' },
	{ label: 'Brazil', value: 'BR' },
	{ label: 'Brunei', value: 'BN' },
	{ label: 'Bulgaria', value: 'BG' },
	{ label: 'Burkina Faso', value: 'BF' },
	{ label: 'Burundi', value: 'BI' },
	{ label: 'Cambodia', value: 'KH' },
	{ label: 'Cameroon', value: 'CM' },
	{ label: 'Canada', value: 'CA' },
	{ label: 'Chile', value: 'CL' },
	{ label: 'China', value: 'CN' },
	{ label: 'Colombia', value: 'CO' },
	{ label: 'Costa Rica', value: 'CR' },
	{ label: 'Croatia', value: 'HR' },
	{ label: 'Cuba', value: 'CU' },
	{ label: 'Cyprus', value: 'CY' },
	{ label: 'Czech Republic', value: 'CZ' },
	{ label: 'Denmark', value: 'DK' },
	{ label: 'Dominican Republic', value: 'DO' },
	{ label: 'Ecuador', value: 'EC' },
	{ label: 'Egypt', value: 'EG' },
	{ label: 'El Salvador', value: 'SV' },
	{ label: 'Estonia', value: 'EE' },
	{ label: 'Ethiopia', value: 'ET' },
	{ label: 'Finland', value: 'FI' },
	{ label: 'France', value: 'FR' },
	{ label: 'Georgia', value: 'GE' },
	{ label: 'Germany', value: 'DE' },
	{ label: 'Greece', value: 'GR' },
	{ label: 'Guatemala', value: 'GT' },
	{ label: 'Honduras', value: 'HN' },
	{ label: 'Hong Kong', value: 'HK' },
	{ label: 'Hungary', value: 'HU' },
	{ label: 'Iceland', value: 'IS' },
	{ label: 'India', value: 'IN' },
	{ label: 'Indonesia', value: 'ID' },
	{ label: 'Iran', value: 'IR' },
	{ label: 'Iraq', value: 'IQ' },
	{ label: 'Ireland', value: 'IE' },
	{ label: 'Israel', value: 'IL' },
	{ label: 'Italy', value: 'IT' },
	{ label: 'Jamaica', value: 'JM' },
	{ label: 'Japan', value: 'JP' },
	{ label: 'Jordan', value: 'JO' },
	{ label: 'Kazakhstan', value: 'KZ' },
	{ label: 'Kenya', value: 'KE' },
	{ label: 'Kuwait', value: 'KW' },
	{ label: 'Kyrgyzstan', value: 'KG' },
	{ label: 'Latvia', value: 'LV' },
	{ label: 'Lebanon', value: 'LB' },
	{ label: 'Libya', value: 'LY' },
	{ label: 'Lithuania', value: 'LT' },
	{ label: 'Luxembourg', value: 'LU' },
	{ label: 'Malaysia', value: 'MY' },
	{ label: 'Maldives', value: 'MV' },
	{ label: 'Malta', value: 'MT' },
	{ label: 'Mexico', value: 'MX' },
	{ label: 'Moldova', value: 'MD' },
	{ label: 'Monaco', value: 'MC' },
	{ label: 'Mongolia', value: 'MN' },
	{ label: 'Montenegro', value: 'ME' },
	{ label: 'Morocco', value: 'MA' },
	{ label: 'Nepal', value: 'NP' },
	{ label: 'Netherlands', value: 'NL' },
	{ label: 'New Zealand', value: 'NZ' },
	{ label: 'Nicaragua', value: 'NI' },
	{ label: 'Nigeria', value: 'NG' },
	{ label: 'North Korea', value: 'KP' },
	{ label: 'North Macedonia', value: 'MK' },
	{ label: 'Norway', value: 'NO' },
	{ label: 'Oman', value: 'OM' },
	{ label: 'Pakistan', value: 'PK' },
	{ label: 'Panama', value: 'PA' },
	{ label: 'Paraguay', value: 'PY' },
	{ label: 'Peru', value: 'PE' },
	{ label: 'Philippines', value: 'PH' },
	{ label: 'Poland', value: 'PL' },
	{ label: 'Portugal', value: 'PT' },
	{ label: 'Qatar', value: 'QA' },
	{ label: 'Romania', value: 'RO' },
	{ label: 'Russia', value: 'RU' },
	{ label: 'Saudi Arabia', value: 'SA' },
	{ label: 'Serbia', value: 'RS' },
	{ label: 'Singapore', value: 'SG' },
	{ label: 'Slovakia', value: 'SK' },
	{ label: 'Slovenia', value: 'SI' },
	{ label: 'South Africa', value: 'ZA' },
	{ label: 'South Korea', value: 'KR' },
	{ label: 'Spain', value: 'ES' },
	{ label: 'Sri Lanka', value: 'LK' },
	{ label: 'Sweden', value: 'SE' },
	{ label: 'Switzerland', value: 'CH' },
	{ label: 'Syria', value: 'SY' },
	{ label: 'Taiwan', value: 'TW' },
	{ label: 'Tajikistan', value: 'TJ' },
	{ label: 'Tanzania', value: 'TZ' },
	{ label: 'Thailand', value: 'TH' },
	{ label: 'Tunisia', value: 'TN' },
	{ label: 'Turkey', value: 'TR' },
	{ label: 'Turkmenistan', value: 'TM' },
	{ label: 'Uganda', value: 'UG' },
	{ label: 'Ukraine', value: 'UA' },
	{ label: 'United Arab Emirates', value: 'AE' },
	{ label: 'United Kingdom', value: 'GB' },
	{ label: 'United States', value: 'US' },
	{ label: 'Uruguay', value: 'UY' },
	{ label: 'Uzbekistan', value: 'UZ' },
	{ label: 'Venezuela', value: 'VE' },
	{ label: 'Vietnam', value: 'VN' },
	{ label: 'Yemen', value: 'YE' },
	{ label: 'Zambia', value: 'ZM' },
	{ label: 'Zimbabwe', value: 'ZW' },
];

export const smartFeatures = [
	__('Show targeted content based on visitor behavior', 'siteleads'),
	__('Customize look, channels, and timing', 'siteleads'),
	__('Simple analytics and reporting', 'siteleads'),
	__('WordPress-friendly, set up in minutes', 'siteleads'),
];

import widgetTemplate from '../../../../defaults/widget-template.json';

const defaultWidgetChannels = widgetTemplate.props.channels;

export { widgetTemplate, defaultWidgetChannels };
