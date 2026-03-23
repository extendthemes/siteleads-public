import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { Card, CardContent } from '@siteleads/shadcn-ui/components/ui/card.jsx';
import { useDataHelper } from '@siteleads/core';
import { Label } from '@siteleads/shadcn-ui/components/ui/label.jsx';
import { ColorPickerControl } from '@siteleads/controls';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@siteleads/shadcn-ui/components/ui/select.jsx';
import { ChevronsDown } from 'lucide-react';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import {
	Tabs,
	TabsContent,
	TabsList,
	TabsTrigger,
} from '@siteleads/shadcn-ui/components/ui/tabs';
import { useState } from '@wordpress/element';
import { themePresets } from './config';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import _ from 'lodash';
import FontSettingsWithPath from '@siteleads/shadcn-ui/components/wrapped/with-path/font-settings-with-path';

const themePresetsBySlug = {};
themePresets.forEach((preset) => {
	themePresetsBySlug[preset.value] = preset;
});

const commonStyleOptions = {
	styledComponent: 'chat',
};

const ColorSelect = ({ label, path }) => {
	const { dataHelper } = useDataHelper();

	const onReset = () => {
		const selectedThemeSlug = dataHelper.getProp('chatTheme');
		const themePreset = themePresetsBySlug[selectedThemeSlug];

		const color = _.get(themePreset.settings, path, null);

		dataHelper.setStyle(path, color, commonStyleOptions);

		return color;
	};

	return (
		<>
			<ColorPickerControl
				label={label}
				value={dataHelper.getStyle(path, null, commonStyleOptions)}
				onChange={(val) =>
					dataHelper.setStyle(path, val, commonStyleOptions)
				}
				//labelClassName={'min-w-[120px]'}
				className={'w-max gap-2.5'}
				liveUpdate={true}
				allowHexEdit={true}
				allowReset={true}
				onReset={onReset}
				orientation={'horizontal'}
				showColorCode={false}
			/>
		</>
	);
};

const tabValues = {
	HEADER: 'header',
	CONTAINER: 'container',
	FOOTER: 'footer',
};

const tabListOptions = [
	{ label: __('Chat header', 'siteleads'), value: tabValues.HEADER },
	{ label: __('Chat container', 'siteleads'), value: tabValues.CONTAINER },
	{ label: __('Chat footer', 'siteleads'), value: tabValues.FOOTER },
];

const getTabContentByValue = (activeChannels) => ({
	[tabValues.HEADER]: (
		<>
			<ColorSelect
				label={__('Chat header background', 'siteleads')}
				path={'header.background'}
			/>
			<ColorSelect
				label={__('Header text', 'siteleads')}
				path={'header.avatarName'}
			/>
			<ColorSelect
				label={__('Icon background', 'siteleads')}
				path={'header.iconBackground'}
			/>
			<FontSettingsWithPath
				label={__('Font settings', 'siteleads')}
				path={'header.fontSettings'}
				type={'style'}
				style={'chat'}
			/>
		</>
	),

	[tabValues.CONTAINER]: (
		<>
			<ColorSelect
				label={__('Container background', 'siteleads')}
				path={'container.background'}
			/>
			<ColorSelect
				label={__('Assistant message background', 'siteleads')}
				path={'container.agentMessageBackground'}
			/>
			<ColorSelect
				label={__('Assistant message text', 'siteleads')}
				path={'container.agentMessageText'}
			/>
			<ColorSelect
				label={__('User message background', 'siteleads')}
				path={'container.userMessageBackground'}
			/>
			<ColorSelect
				label={__('User message text', 'siteleads')}
				path={'container.userMessageText'}
			/>
			<FontSettingsWithPath
				label={__('Font settings', 'siteleads')}
				path={'container.fontSettings'}
				type={'style'}
				style={'chat'}
			/>
		</>
	),
	[tabValues.FOOTER]: (
		<>
			{activeChannels.length > 1 && (
				<ColorSelect
					label={__('Footer background', 'siteleads')}
					path={'footer.background'}
				/>
			)}
			<ColorSelect
				label={__('Icons Color', 'siteleads')}
				path={'footer.iconsColor'}
				orientation={'horizontal'}
			/>
			<FontSettingsWithPath
				label={__('Font settings', 'siteleads')}
				path={'footer.fontSettings'}
				type={'style'}
				style={'chat'}
			/>
		</>
	),
});

const chatStyledComponent = {
	styledComponent: 'chat',
};

export default withErrorBoundary(({ children }) => {
	const { dataHelper } = useDataHelper();
	const selectedTheme = dataHelper.getProp('chatTheme');
	const [showColors, setShowColors] = useState(false);

	const activeChannels = dataHelper.getProp('activeChannels', []);

	const onChangeTheme = (value) => {
		dataHelper.setProp('chatTheme', value);

		const settings = themePresetsBySlug[value].settings;

		Object.keys(themePresetsBySlug[value].settings).forEach((key) => {
			if (typeof settings[key] === 'string') {
				dataHelper.setStyle(key, settings[key], chatStyledComponent);
			} else {
				const subKeys = Object.keys(settings[key]);
				subKeys.forEach((subKey) => {
					dataHelper.setStyle(
						`${key}.${subKey}`,
						settings[key][subKey],
						chatStyledComponent
					);
				});
			}
		});
	};

	return (
		<>
			<div className={'sl-chat-theme-presets flex items-end gap-4'}>
				<div className={'flex items-center gap-4.5'}>
					<Label
						className={
							'block text-right !text-sm !text-foreground-alt !font-medium min-w-[120px]'
						}
					>
						{__('Select theme', 'siteleads')}
					</Label>
					<Select value={selectedTheme} onValueChange={onChangeTheme}>
						<SelectTrigger className="shadow-none w-[240px] bg-white">
							<div className={'flex items-center gap-3'}>
								<SelectValue
									placeholder={__(
										'Select a theme',
										'siteleads'
									)}
								/>
							</div>
						</SelectTrigger>
						<SelectContent>
							{themePresets.map((preset) => (
								<SelectItem
									key={preset.value}
									value={preset.value}
								>
									<div className={'flex items-center gap-3'}>
										{preset.label}
										<div
											className={
												'w-4 h-4 bg-red-500 rounded'
											}
											style={{
												backgroundColor:
													preset.settings.header
														.background,
											}}
										></div>
									</div>
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>

				{children}

				<Button
					variant={'ghost'}
					onClick={() => setShowColors(!showColors)}
					className={cn('underline !text-sm w-[168px]', {
						'bg-secondary': showColors,
					})}
				>
					{showColors && <>{__('Hide customization', 'siteleads')}</>}
					{!showColors && <>{__('Customize theme', 'siteleads')}</>}
					<ChevronsDown
						className={cn('', {
							'rotate-180': showColors,
						})}
					/>
				</Button>
			</div>

			{showColors && (
				<Card
					className={
						'sl-chat-theme-presets-options shadow-none bg-primary-foreground border-none rounded-md'
					}
				>
					<CardContent className={'px-3 py-0'}>
						<Tabs defaultValue={tabValues.HEADER}>
							<TabsList className={'h-7 bg-[#F2F6FE]'}>
								{tabListOptions.map((item) => (
									<TabsTrigger
										value={item.value}
										className={
											'py-0.5 !text-xs !font-medium !text-foreground'
										}
									>
										{item.label}
									</TabsTrigger>
								))}
							</TabsList>
							{tabListOptions.map((item) => (
								<TabsContent
									value={item.value}
									className={'flex gap-5 gap-y-2 flex-wrap'}
								>
									{getTabContentByValue(activeChannels)[
										item.value
									] || <>{__('Empty tab', 'siteleads')}</>}
								</TabsContent>
							))}
						</Tabs>
					</CardContent>
				</Card>
			)}
		</>
	);
});
