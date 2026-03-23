const themePresets = [
	{
		label: 'Default',
		value: 'default',
		settings: {
			header: {
				background: '#2363EB',
				avatarName: '#FFFFFF',
				iconBackground: '#FFFFFF',
				minimizeIcon: '#FFFFFF',
				fontSettings: {
					family: 'Geist',
					weight: '400',
					size: 14,
				},
			},
			container: {
				background: '#f5f5f5',
				agentMessageBackground: '#FFFFFF',
				agentMessageText: '#0A0A0A',
				userMessageBackground: '#D9E5FB',
				userMessageText: '#0A0A0A',
				fontSettings: {
					family: 'Geist',
					weight: '400',
					size: 14,
				},
			},
			footer: {
				background: '#FFFFFF',
				iconsColor: '#737373',
				fontSettings: {
					family: 'Geist',
					weight: '400',
					size: 14,
				},
			},
		},
	},
	{
		label: 'Ocean Blue',
		value: 'ocean-blue',
		settings: {
			header: {
				background: '#5B88C4',
				avatarName: '#FFFFFF',
				iconBackground: '#F0F5FA',
				minimizeIcon: '#FFFFFF',
			},
			container: {
				background: '#F7FAFC',
				agentMessageBackground: '#E8F2FC',
				agentMessageText: '#2B4361',
				userMessageBackground: '#5B88C4',
				userMessageText: '#FFFFFF',
			},
			footer: {
				background: '#F7FAFC',
				iconsColor: '#737373',
			},
		},
	},
	{
		label: 'Forest Green',
		value: 'forest-green',
		settings: {
			header: {
				background: '#558C6C',
				avatarName: '#FFFFFF',
				iconBackground: '#F0F7F3',
				minimizeIcon: '#FFFFFF',
			},
			container: {
				background: '#F6FAF8',
				agentMessageBackground: '#E6F4ED',
				agentMessageText: '#2A4538',
				userMessageBackground: '#558C6C',
				userMessageText: '#FFFFFF',
			},
			footer: {
				background: '#F6FAF8',
				iconsColor: '#737373',
			},
		},
	},
	{
		label: 'Sunset Orange',
		value: 'sunset-orange',
		settings: {
			header: {
				background: '#D6835B',
				avatarName: '#FFFFFF',
				iconBackground: '#FFF5F0',
				minimizeIcon: '#FFFFFF',
			},
			container: {
				background: '#FDF9F6',
				agentMessageBackground: '#FFEEE0',
				agentMessageText: '#5A3828',
				userMessageBackground: '#D6835B',
				userMessageText: '#FFFFFF',
			},
			footer: {
				background: '#FDF9F6',
				iconsColor: '#737373',
			},
		},
	},
	{
		label: 'Purple Dreams',
		value: 'purple-dreams',
		settings: {
			header: {
				background: '#8E75B3',
				avatarName: '#FFFFFF',
				iconBackground: '#F8F5FC',
				minimizeIcon: '#FFFFFF',
			},
			container: {
				background: '#FAF8FC',
				agentMessageBackground: '#F0EBFA',
				agentMessageText: '#3D2E4A',
				userMessageBackground: '#8E75B3',
				userMessageText: '#FFFFFF',
			},
			footer: {
				background: '#FAF8FC',
				iconsColor: '#737373',
			},
		},
	},
	{
		label: 'Ruby Red',
		value: 'ruby-red',
		settings: {
			header: {
				background: '#C46565',
				avatarName: '#FFFFFF',
				iconBackground: '#FFF5F5',
				minimizeIcon: '#FFFFFF',
			},
			container: {
				background: '#FDF8F8',
				agentMessageBackground: '#FCE8E8',
				agentMessageText: '#5A2E2E',
				userMessageBackground: '#C46565',
				userMessageText: '#FFFFFF',
			},
			footer: {
				background: '#FDF8F8',
				iconsColor: '#737373',
			},
		},
	},
	{
		label: 'Midnight Dark',
		value: 'midnight-dark',
		settings: {
			header: {
				background: '#3D4A59',
				avatarName: '#FFFFFF',
				iconBackground: '#F0F2F4',
				minimizeIcon: '#FFFFFF',
			},
			container: {
				background: '#F8F9FA',
				agentMessageBackground: '#E8EAED',
				agentMessageText: '#1F2937',
				userMessageBackground: '#3D4A59',
				userMessageText: '#FFFFFF',
			},
			footer: {
				background: '#F8F9FA',
				iconsColor: '#737373',
			},
		},
	},
];

const themePresetsBySlug = {};
themePresets.forEach((preset) => {
	themePresetsBySlug[preset.value] = preset;
});

const shadowOptions = [
	{
		label: 'None',
		value: '0',
	},
	{
		label: 'Extra Small',
		value: '1',
	},
	{
		label: 'Small',
		value: '2',
	},
	{
		label: 'Medium',
		value: '3',
	},
	{
		label: 'Large',
		value: '4',
	},
	{
		label: 'Extra large',
		value: '5',
	},
];

export { themePresets, themePresetsBySlug, shadowOptions };
