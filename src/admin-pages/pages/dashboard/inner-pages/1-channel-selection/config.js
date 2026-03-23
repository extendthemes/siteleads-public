import CommonChannelControl from './channel-controls/common-channel-control';
import { Monitor, Smartphone } from 'lucide-react';
import { __, sprintf } from '@wordpress/i18n';
import { InputFileWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/input-file-with-path';
import _ from 'lodash';

const SupportedFormats = ({
	formats,
	label = __('Accepted values:', 'siteleads'),
}) => {
	return (
		<div className={'text-left'}>
			<p className={'font-semibold text-sm m-0'}>{label}</p>
			<ul className={'list-disc list-inside m-0 p-1'}>
				{formats.map((format) => (
					<li className={'text-sm m-0'} key={format}>
						{format}
					</li>
				))}
			</ul>
		</div>
	);
};

const NumberFormatTooltip = () => (
	<>
		<span>
			{__(
				"Don't forget to include the country code prefix!",
				'siteleads'
			)}
			<br />
			{__('Example: +1 234 567 890', 'siteleads')}
		</span>
	</>
);

export const channelControlsBySlug = {
	whatsapp: ({ index }) => (
		<CommonChannelControl
			index={index}
			label={__('WhatsApp', 'siteleads')}
			name={'whatsapp'}
			path={'number'}
			placeholder={'+1 234 567 8900'}
			tooltipText={<NumberFormatTooltip />}
		/>
	),
	phone: ({ index }) => (
		<CommonChannelControl
			index={index}
			label={__('Phone', 'siteleads')}
			name={'phone'}
			path={'number'}
			placeholder={'+1 234 567 8900'}
			tooltipText={<NumberFormatTooltip />}
		/>
	),
	email: ({ index }) => (
		<CommonChannelControl
			index={index}
			label={__('Email', 'siteleads')}
			name={'email'}
			path={'to'}
			placeholder={'hello@yourbusiness.com'}
			tooltipText={__(
				'Enter the email address visitors will use to reach you',
				'siteleads'
			)}
		/>
	),
	messenger: ({ index }) => (
		<CommonChannelControl
			index={index}
			label={__('Username', 'siteleads')}
			name={'messenger'}
			path={'username'}
			placeholder={__('Page ID', 'siteleads')}
			orientation={'horizontal'}
			tooltipText={
				<SupportedFormats
					formats={[
						sprintf(
							// translators: %s is the username example, do not change the format
							__('Page ID (%s)', 'siteleads'),
							'yourbusiness'
						),
						sprintf(
							// translators: %s is a URL example, do not change the format
							__('Page URL (%s)', 'siteleads'),
							'https://m.me/yourbusiness'
						),
					]}
				/>
			}
		/>
	),
	instagramDm: ({ index }) => (
		<CommonChannelControl
			index={index}
			label={__('Username', 'siteleads')}
			name={'instagramDm'}
			path={'username'}
			placeholder={__('Page ID', 'siteleads')}
			orientation={'horizontal'}
			tooltipText={
				<SupportedFormats
					formats={[
						sprintf(
							// translators: %s is the username example, do not change the format
							__('Page ID (%s)', 'siteleads'),
							'yourbusiness'
						),
						sprintf(
							// translators: %s is a URL example, do not change the format
							__('Page URL (%s)', 'siteleads'),
							'https://ig.me/m/yourbusiness'
						),
					]}
				/>
			}
		/>
	),
	instagramPage: ({ index }) => (
		<CommonChannelControl
			index={index}
			label={__('Page', 'siteleads')}
			name={'instagramPage'}
			path={'page'}
			placeholder={__('Page ID', 'siteleads')}
			tooltipText={
				<SupportedFormats
					formats={[
						sprintf(
							// translators: %s is the username example, do not change the format
							__('Page ID (%s)', 'siteleads'),
							'yourbusiness'
						),
						sprintf(
							// translators: %s is a URL example, do not change the format
							__('Page URL (%s)', 'siteleads'),
							'https://instagram.com/yourbusiness'
						),
					]}
				/>
			}
		/>
	),
	wechat: ({ index }) => (
		<CommonChannelControl
			index={index}
			label={__('Wechat QR', 'siteleads')}
			name={'wechat'}
			path={'qr'}
			placeholder={__('Choose image', 'siteleads')}
			tooltipText={__('Upload your WeChat QR Code', 'siteleads')}
			Control={InputFileWithPath}
		/>
	),
	snapchat: ({ index }) => (
		<CommonChannelControl
			index={index}
			label={__('User id', 'siteleads')}
			name={'snapchat'}
			path={'userid'}
			placeholder={'yourbusiness'}
			tooltipText={
				<SupportedFormats
					formats={[
						sprintf(
							// translators: %s is the username example, do not change the format
							__('User ID (%s)', 'siteleads'),
							'yourbusiness'
						),
						sprintf(
							// translators: %s is a URL example, do not change the format
							__('Profile URL (%s)', 'siteleads'),
							'https://snapchat.com/add/yourbusiness'
						),
					]}
				/>
			}
		/>
	),
	discord: ({ index }) => (
		<CommonChannelControl
			index={index}
			label={__('Invitation', 'siteleads')}
			name={'discord'}
			path={'invitationCode'}
			placeholder={'https://discord.gg/yourbusiness'}
			tooltipText={__(
				'Enter your Discord server invite link',
				'siteleads'
			)}
		/>
	),
	telegram: ({ index }) => (
		<CommonChannelControl
			index={index}
			label={__('Username', 'siteleads')}
			name={'telegram'}
			path={'username'}
			placeholder={'@yourbusiness'}
			tooltipText={
				<SupportedFormats
					formats={[
						sprintf(
							// translators: %s is the username example, do not change the format
							__('Profile ID (%s)', 'siteleads'),
							'@yourbusiness'
						),
						sprintf(
							// translators: %s is a URL example, do not change the format
							__('Profile URL (%s)', 'siteleads'),
							'https://t.me/yourbusiness'
						),
					]}
				/>
			}
		/>
	),
	sms: ({ index }) => (
		<CommonChannelControl
			index={index}
			label={__('Number', 'siteleads')}
			name={'sms'}
			path={'number'}
			placeholder={'+1 234 567 8900'}
			tooltipText={<NumberFormatTooltip />}
		/>
	),
	tiktok: ({ index }) => (
		<CommonChannelControl
			index={index}
			label={__('Username', 'siteleads')}
			name={'tiktok'}
			path={'username'}
			placeholder={'@yourbusiness'}
			tooltipText={
				<SupportedFormats
					formats={[
						sprintf(
							// translators: %s is the username example, do not change the format
							__('Profile ID (%s)', 'siteleads'),
							'@yourbusiness'
						),
						sprintf(
							// translators: %s is a URL example, do not change the format
							__('Profile URL (%s)', 'siteleads'),
							'https://tiktok.com/@yourbusiness'
						),
					]}
				/>
			}
		/>
	),
	x: ({ index }) => (
		<CommonChannelControl
			index={index}
			label={__('Username', 'siteleads')}
			name={'x'}
			path={'username'}
			placeholder={'@yourbusiness'}
			tooltipText={
				<SupportedFormats
					formats={[
						sprintf(
							// translators: %s is the username example, do not change the format
							__('Profile ID (%s)', 'siteleads'),
							'@yourbusiness'
						),
						sprintf(
							// translators: %s is a URL example, do not change the format
							__('Profile URL (%s)', 'siteleads'),
							'https://x.com/yourbusiness'
						),
					]}
					label={__('Supported values:', 'siteleads')}
				/>
			}
		/>
	),
	maps: ({ index }) => (
		<CommonChannelControl
			index={index}
			label={__('Location', 'siteleads')}
			name={'maps'}
			path={'location'}
			placeholder={'https://maps.app.goo.gl/yourlink'}
			tooltipText={__(
				'Enter your Google Maps link or your full business address',
				'siteleads'
			)}
		/>
	),
	aiAgent: ({ index }) => (
		<CommonChannelControl
			index={index}
			label={__('Avatar name', 'siteleads')}
			name={'aiAgent'}
			path={['avatarName', 'chatbotData.name']}
			placeholder={__('Choose an avatar name', 'siteleads')}
			isAiAgent={true}
			tooltipText={__('Format', 'siteleads')}
		/>
	),
};

const headerFontSettings = {
	family: 'Geist',
	weight: '500',
	size: 16,
};

export const themePresetsBase = [
	{
		label: __('Default', 'siteleads'),
		value: 'default',
		settings: {
			header: {
				background: '#2758E5',
				avatarName: '#FFFFFF',
				iconBackground: '#FFFFFF',
				minimizeIcon: '#FFFFFF',
			},
			container: {
				background: '#ffffff',
				agentMessageBackground: '#f5f5f5',
				agentMessageText: '#404040',
				userMessageBackground: '#D9E5FB',
				userMessageText: '#404040',
			},
			footer: {
				background: '#ffffff',
				iconsColor: '#737373',
			},
		},
	},
	{
		label: __('Amethyst Royal', 'siteleads'),
		value: 'amethyst-royal',
		settings: {
			header: {
				background: '#7C3AED',
				avatarName: '#FFFFFF',
				iconBackground: '#FFFFFF',
				minimizeIcon: '#FFFFFF',
			},
			container: {
				background: '#FFFFFF',
				agentMessageBackground: '#F5F5F5',
				agentMessageText: '#404040',
				userMessageBackground: '#D9E5FB',
				userMessageText: '#404040',
			},
			footer: {
				background: '#FFFFFF',
				iconsColor: '#737373',
			},
		},
	},
	{
		label: __('Solar Orange', 'siteleads'),
		value: 'solar-orange',
		settings: {
			header: {
				background: '#EA580C',
				avatarName: '#FFFFFF',
				iconBackground: '#FFFFFF',
				minimizeIcon: '#FFFFFF',
			},
			container: {
				background: '#FFFFFF',
				agentMessageBackground: '#F5F5F5',
				agentMessageText: '#404040',
				userMessageBackground: '#FED7AA',
				userMessageText: '#404040',
			},
			footer: {
				background: '#FFFFFF',
				iconsColor: '#737373',
			},
		},
	},
	{
		label: __('Rose Petal', 'siteleads'),
		value: 'rose-petal',
		settings: {
			header: {
				background: '#DB2777',
				avatarName: '#FFFFFF',
				iconBackground: '#FFF5F0',
				minimizeIcon: '#FFFFFF',
			},
			container: {
				background: '#FFFFFF',
				agentMessageBackground: '#F5F5F5',
				agentMessageText: '#404040',
				userMessageBackground: '#FCE7F3',
				userMessageText: '#404040',
			},
			footer: {
				background: '#FFFFFF',
				iconsColor: '#737373',
			},
		},
	},
	{
		label: __('Emerald Forest', 'siteleads'),
		value: 'emerald-forest',
		settings: {
			header: {
				background: '#059669',
				avatarName: '#FFFFFF',
				iconBackground: '#F8F5FC',
				minimizeIcon: '#FFFFFF',
			},
			container: {
				background: '#FFFFFF',
				agentMessageBackground: '#F5F5F5',
				agentMessageText: '#404040',
				userMessageBackground: '#D1FAE5',
				userMessageText: '#404040',
			},
			footer: {
				background: '#FFFFFF',
				iconsColor: '#737373',
			},
		},
	},
	{
		label: __('Sunset Coral', 'siteleads'),
		value: 'sunset-coral',
		settings: {
			header: {
				background: '#F05B41',
				avatarName: '#FFFFFF',
				iconBackground: '#FFF5F5',
				minimizeIcon: '#FFFFFF',
			},
			container: {
				background: '#FFFFFF',
				agentMessageBackground: '#F5F5F5',
				agentMessageText: '#404040',
				userMessageBackground: '#FBF0EE',
				userMessageText: '#404040',
			},
			footer: {
				background: '#FFFFFF',
				iconsColor: '#737373',
			},
		},
	},
	{
		label: __('Midnight Navy', 'siteleads'),
		value: 'midnight-navy',
		settings: {
			header: {
				background: '#1D283A',
				avatarName: '#FFFFFF',
				iconBackground: '#F0F2F4',
				minimizeIcon: '#FFFFFF',
			},
			container: {
				background: '#FFFFFF',
				agentMessageBackground: '#F5F5F5',
				agentMessageText: '#404040',
				userMessageBackground: '#1D283A',
				userMessageText: '#FFFFFF',
			},
			footer: {
				background: '#FFFFFF',
				iconsColor: '#1D283A',
			},
		},
	},
	{
		label: __('Obsidian (Dark Mode)', 'siteleads'),
		value: 'obdisian',
		settings: {
			header: {
				background: '#1D283A',
				avatarName: '#FFFFFF',
				iconBackground: '#ffffff',
				minimizeIcon: '#FFFFFF',
			},
			container: {
				background: '#171717',
				agentMessageBackground: '#030711',
				agentMessageText: '#ffffff',
				userMessageBackground: '#1D283A',
				userMessageText: '#FFFFFF',
			},
			footer: {
				background: '#171717',
				iconsColor: '#7F8EA3',
			},
		},
	},
];

const containerFontSettings = {
	family: 'Geist',
	weight: '400',
	size: 16,
};

const footerFontSettings = {
	family: 'Geist',
	weight: '400',
	size: 12,
};

export const themePresets = themePresetsBase.map((preset) => {
	const currentHeaderFontSettings = _.get(
		preset,
		'settings.header.fontSettings',
		headerFontSettings
	);
	const currentContainerFontSettings = _.get(
		preset,
		'settings.container.fontSettings',
		containerFontSettings
	);
	const currentFooterFontSettings = _.get(
		preset,
		'settings.footer.fontSettings',
		footerFontSettings
	);

	return {
		...preset,
		settings: {
			...preset.settings,
			header: {
				...preset.settings.header,
				fontSettings: currentHeaderFontSettings,
			},
			container: {
				...preset.settings.container,
				fontSettings: currentContainerFontSettings,
			},
			footer: {
				...preset.settings.footer,
				fontSettings: currentFooterFontSettings,
			},
		},
	};
});

export const showOnOptions = [
	{
		label: __('Desktop', 'siteleads'),
		value: 'desktop',
		icon: <Monitor className={'!w-5 !h-5'} />,
	},
	{
		label: __('Mobile', 'siteleads'),
		value: 'mobile',
		icon: <Smartphone className={'!w-5 !h-5'} />,
	},
];
