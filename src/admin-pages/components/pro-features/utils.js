import { getAssetPath } from '@siteleads/utils';
import { __ } from '@wordpress/i18n';
import { addQueryArgs } from '@wordpress/url';
import {
	Palette,
	ChartSpline,
	Users,
	Laugh,
	Smartphone,
	LocateFixed,
	Bot,
	UserCheck,
	MessagesSquare,
	BookOpen,
} from 'lucide-react';

const schedulingGeneral = {
	//feature: 'widget_global_scheduling',
	headline: __(
		'Upgrade to PRO to target by page, location, traffic source.',
		'siteleads'
	),
	message: __(
		'The more targeted your widget, the more relevant it feels and the more visitors actually engage with it.',
		'siteleads'
	),
	// primaryButtonLabel: __('Unlock Day Scheduling', 'siteleads'),
	secondaryButtonLabel: __('Keep 24/7 visibility', 'siteleads'),
	imageUrl: getAssetPath('images/backgrounds/targeting-and-triggers.webp'),
	leftColumnWidth: '474px',
	modalWidth: '994px',
	modalHeight: 'unset',
};

export const generalBenefits = [
	{
		text: __('Mobile-optimized layouts for higher conversion', 'siteleads'),
		icon: Smartphone,
	},
	{
		text: __('High-converting attention seeking greetings', 'siteleads'),
		icon: Laugh,
	},
	{
		text: __('Multiple contacts and scheduling options', 'siteleads'),
		icon: Users,
	},
	{
		text: __(
			'Actionable insights from relevant stats in Analytics',
			'siteleads'
		),
		icon: ChartSpline,
	},
	{
		text: __('Branded experience: your colors, your images.', 'siteleads'),
		icon: Palette,
	},
];

export const PRO_FEATURES = {
	ai_assistant: {
		feature: 'ai_assistant',
		headline: __('The AI Assistant is available in SiteLeads PRO', 'siteleads'),
		message: __(
			"Add an AI Assistant to your widget. It learns your website, answers visitors' questions 24/7, and collects their contact details so no lead slips away, even while you sleep.",
			'siteleads'
		),
		secondaryButtonLabel: __('Maybe later', 'siteleads'),
		imageUrl: getAssetPath('images/backgrounds/agents-more-messages.webp'),
		leftColumnWidth: '496px',
		modalWidth: '1032px',
		modalHeight: 'unset',
		featureBenefits: [
			{
				text: __(
					'Answers visitors 24/7, trained on your website',
					'siteleads'
				),
				icon: Bot,
			},
			{
				text: __(
					'Qualifies visitors and captures their contact details',
					'siteleads'
				),
				icon: UserCheck,
			},
			{
				text: __(
					'Every conversation and lead in your dashboard',
					'siteleads'
				),
				icon: MessagesSquare,
			},
			{
				text: __(
					'Learns from your pages, documents and FAQs',
					'siteleads'
				),
				icon: BookOpen,
			},
			{
				text: __('Matches your widget colors and style', 'siteleads'),
				icon: Palette,
			},
		],
	},

	widgets_add_more: {
		feature: 'widgets_add_more',
		headline: __('Upgrade to PRO to run multiple widgets', 'siteleads'),
		message: __(
			'With multiple widgets you can tailor your contact options to each part of your site and capture more leads everywhere.',
			'siteleads'
		),
		imageUrl: getAssetPath('images/backgrounds/welcome-add-widget.webp'),
		leftColumnWidth: '474px',
		modalWidth: '994px',

		// secondaryButtonLabel: __('Maybe later', 'siteleads'),
	},

	channel_add_extra_contact: {
		feature: 'channel_add_extra_contact',
		headline: __('Unlimited contacts with PRO', 'siteleads'),
		message: __(
			'Add multiple contacts per channel. Set their role and availability so visitors always reach the right person.',
			'siteleads'
		),

		secondaryButtonLabel: __('Stay with one contact', 'siteleads'),
		imageUrl: getAssetPath(
			'images/backgrounds/channel-selection-add-contact.webp'
		),
		leftColumnWidth: '457px',
		modalWidth: '985px',
		featureBenefits: [
			{
				text: __(
					'Mobile-optimized layouts for higher conversion',
					'siteleads'
				),
				icon: Smartphone,
			},
			{
				text: __(
					'High-converting attention seeking greetings',
					'siteleads'
				),
				icon: Laugh,
			},
			{
				text: __(
					'Actionable insights from relevant stats in Analytics',
					'siteleads'
				),
				icon: ChartSpline,
			},
			{
				text: __(
					'Branded experience: your colors, your images.',
					'siteleads'
				),
				icon: Palette,
			},
			{
				text: __(
					'Reach the right visitors with advanced targeting',
					'siteleads'
				),
				icon: LocateFixed,
			},
		],
	},

	channel_custom_icon: {
		feature: 'channel_custom_icon',
		headline: __(
			'Upgrade to PRO for personalized contact images',
			'siteleads'
		),
		message: __(
			'Put a real face on your widget. Team photos build trust and get more visitors to reach out',
			'siteleads'
		),
		// primaryButtonLabel: __('Unlock Custom Icons', 'siteleads'),
		secondaryButtonLabel: __('Use default icons', 'siteleads'),
		imageUrl: getAssetPath(
			'images/backgrounds/channel-selection-custom-icon.webp'
		),
		leftColumnWidth: '521px',
		modalWidth: '1002px',
		featureBenefits: [
			{
				text: __(
					'Mobile-optimized layouts for higher conversion',
					'siteleads'
				),
				icon: Smartphone,
			},
			{
				text: __(
					'High-converting attention seeking greetings',
					'siteleads'
				),
				icon: Laugh,
			},
			{
				text: __(
					'Multiple contacts and scheduling options',
					'siteleads'
				),
				icon: Users,
			},
			{
				text: __(
					'Actionable insights from relevant stats in Analytics',
					'siteleads'
				),
				icon: ChartSpline,
			},
			{
				text: __(
					'Reach the right visitors with advanced targeting',
					'siteleads'
				),
				icon: LocateFixed,
			},
		],
	},

	channel_scheduling: {
		feature: 'channel_scheduling',
		headline: __('Contact scheduling is available in PRO', 'siteleads'),
		message: __(
			"Show visitors only who's available right now so more inquiries turn into actual conversations.",
			'siteleads'
		),
		secondaryButtonLabel: __('Keep always active', 'siteleads'),
		imageUrl: getAssetPath(
			'images/backgrounds/channel-selection-schedule.webp'
		),
		leftColumnWidth: '457px',
		modalWidth: '971px',
		modalHeight: 'unset',
	},

	enable_page_title_change: {
		feature: 'enable_page_title_change',
		headline: __('Get Noticed, Capture More Leads', 'siteleads'),
		message: __(
			'Most visitors get distracted before they click. A notification badge and tab title animation help drawing their attention before they close the tab.',
			'siteleads'
		),
		secondaryButtonLabel: __('Keep static widget', 'siteleads'),
		modalHeight: 'unset',
	},

	targeting_extra_triggers: {
		...schedulingGeneral,
		feature: 'targeting_extra_triggers',
		secondaryButtonLabel: __('Stick to basic settings', 'siteleads'),
	},

	targeting_page: {
		feature: 'targeting_page',
		...schedulingGeneral,
		secondaryButtonLabel: __('Show on all pages', 'siteleads'),
	},

	targeting_date_scheduling: {
		...schedulingGeneral,
		feature: 'targeting_date_scheduling',
		secondaryButtonLabel: __('Keep always active', 'siteleads'),
	},

	targeting_day_scheduling: {
		...schedulingGeneral,
		feature: 'targeting_day_scheduling',
		secondaryButtonLabel: __('Keep always active', 'siteleads'),
	},

	targeting_traffic_sources: {
		...schedulingGeneral,
		feature: 'targeting_traffic_sources',
		secondaryButtonLabel: __('Treat all traffic the same', 'siteleads'),
	},

	targeting_geographical: {
		...schedulingGeneral,
		feature: 'targeting_geographical',
		secondaryButtonLabel: __('Show globally', 'siteleads'),
	},

	// The AI Assistant is a PRO feature: its limits only exist in PRO.

	////custom/////

	mobile_select_layout: {
		feature: 'mobile_select_layout',
		headline: __(
			'Upgrade to PRO for high-converting mobile layouts',
			'siteleads'
		),
		///* translators: %s: number of leads */
		message: __(
			'Most of your visitors are on mobile. Give them a tap-friendly experience that keeps your contact options front and center.',
			'siteleads'
		),
		secondaryButtonLabel: __('Use basic button', 'siteleads'),
		imageUrl: getAssetPath(
			'images/backgrounds/visual-customization-mobile-view.webp'
		),
		leftColumnWidth: '540px',
		modalWidth: '1062px',
		modalHeight: 'unset',
		featureBenefits: [
			{
				text: __(
					'High-converting attention seeking greetings',
					'siteleads'
				),
				icon: Laugh,
			},
			{
				text: __(
					'Multiple contacts and scheduling options',
					'siteleads'
				),
				icon: Users,
			},
			{
				text: __(
					'Actionable insights from relevant stats in Analytics',
					'siteleads'
				),
				icon: ChartSpline,
			},
			{
				text: __(
					'Branded experience: your colors, your images.',
					'siteleads'
				),
				icon: Palette,
			},
			{
				text: __(
					'Reach the right visitors with advanced targeting',
					'siteleads'
				),
				icon: LocateFixed,
			},
		],
	},

	greetings_pro_layout: {
		feature: 'greetings_pro_layout',
		headline: __(
			'Upgrade to PRO for greetings that get more clicks',
			'siteleads'
		),
		///* translators: %s: number of leads */
		message: __(
			'Plain text gets ignored. Eye-catching cards with images and headlines get clicks. More clicks mean more leads.',
			'siteleads'
		),
		secondaryButtonLabel: __('Use simple text', 'siteleads'),
		// primaryButtonLabel: __('Unlock All Card Styles', 'siteleads'),
		imageUrl: getAssetPath(
			'images/backgrounds/visual-customization-greeting-layout.webp'
		),
		leftColumnWidth: '531px',
		modalWidth: '1081px',
		featureBenefits: [
			{
				text: __(
					'Mobile-optimized layouts for higher conversion',
					'siteleads'
				),
				icon: Smartphone,
			},
			{
				text: __(
					'Multiple contacts and scheduling options',
					'siteleads'
				),
				icon: Users,
			},
			{
				text: __(
					'Actionable insights from relevant stats in Analytics',
					'siteleads'
				),
				icon: ChartSpline,
			},
			{
				text: __(
					'Branded experience: your colors, your images.',
					'siteleads'
				),
				icon: Palette,
			},
			{
				text: __(
					'Reach the right visitors with advanced targeting',
					'siteleads'
				),
				icon: LocateFixed,
			},
		],
	},


	// widget_day_scheduling: {
	// 	feature: 'widget_day_scheduling',
	// 	...schedulingGeneral
	// },

	screen_analytics: {
		feature: 'screen_analytics',
		headline: __('Turn Data into Growth', 'siteleads'),
		message: __(
			"You can't improve what you don't measure. Upgrade to Pro to unlock full analytics, track which channels are performing best, and see exactly how your AI Assistant is converting visitors.",
			'siteleads'
		),
		secondaryButtonLabel: __('Back to dashboard', 'siteleads'),
		imageUrl: getAssetPath(
			'/images/backgrounds/analytics-upgrade-pro-right.webp'
		),
		leftColumnWidth: '496px',
		modalWidth: '1120px',
		modalHeight: 'unset',
		featureBenefits: generalBenefits,
	},
	general: {
		feature: 'general',
		headline: __('This feature is available in SiteLeads PRO', 'siteleads'),
		message: __(
			"You've already got visitors coming to your site. PRO gives you everything you need to make sure more of them become leads.",
			'siteleads'
		),
		secondaryButtonLabel: __('Keep Using Free Version', 'siteleads'),
		imageUrl: getAssetPath('images/backgrounds/general-upgrade-to-pro.svg'),
		leftColumnWidth: '496px',
		modalWidth: '1120px',
		modalHeight: 'unset',
		featureBenefits: generalBenefits,
	},
};

export const getModalConfigForFeature = (config) => {
	return {
		...defaultUpgradeToProModalProps,
		...config,
		...(config?.local ? {} : { benefits: generalBenefits }),
	};
};

export const defaultUpgradeToProModalProps = {
	headline: __('Upgrade to Pro', 'siteleads'),
	message: __(
		'Unlock all features and take your lead generation to the next level!',
		'siteleads'
	),
	primaryButtonLabel: __('Upgrade to PRO', 'siteleads'),
	secondaryButtonLabel: __('Maybe later', 'siteleads'),
	imageUrl: getAssetPath('images/backgrounds/welcome-add-widget.webp'),
	benefitsLabel: __('More in PRO', 'siteleads'),
};

export const getUpgradeUrl = (feature = null, otherArgs = {}) => {
	if (window.siteLeadsUtils && window.siteLeadsUtils.upgrade_url) {
		return addQueryArgs(
			window.siteLeadsUtils.upgrade_url,
			feature
				? { ...otherArgs, utm_source: feature }
				: {
						...otherArgs,
				  }
		);
	}
	return '';
};
