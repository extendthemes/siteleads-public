/* eslint-disable no-restricted-syntax */
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { useDataHelper } from '@siteleads/core';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@siteleads/shadcn-ui/components/ui/card.jsx';

import {
	ColorPickerWithPath,
	InputNumberWithPath,
	Select2WithPath,
	SwitchWithPath,
} from '@siteleads/shadcn-ui/components/wrapped/with-path';
import InputTextConfigurable from '@siteleads/shadcn-ui/components/wrapped/input-text-configurable';

import { __ } from '@wordpress/i18n';
import SelectWithFileUpload from '@siteleads/shadcn-ui/components/wrapped/select-with-file-upload';
import { iconTypeOptions } from '@siteleads/admin-pages/pages/config';

const ChannelsBarConfig = ({ dataHelper }) => {
	const isUsingChannelColor = dataHelper.getProp(
		'channelsBar.useChannelColor',
		false
	);

	return (
		<div className={'flex flex-col gap-4'}>
			<div className={'grid grid-cols-5 gap-4 '}>
				<div className={'flex flex-col'}>
					<Select2WithPath
						label={__('Type', 'siteleads')}
						path="channelsBar.type"
						type={'props'}
						defaultValue="continuous"
						isSingleValue={true}
						valueRequired={true}
						options={[
							{
								label: __('Solid bar', 'siteleads'),
								value: 'continuous',
							},
							{
								label: __('Dots', 'siteleads'),
								value: 'dots',
							},
						]}
						tooltip={__(
							'Choose between solid bar or individual icons',
							'siteleads'
						)}
					/>
				</div>

				<div className="flex [&>div]:items-start [&>div]:mb-[.5em]">
					<SwitchWithPath
						label={__('Use channels color', 'siteleads')}
						path={'channelsBar.useChannelColor'}
						type={'props'}
						labelBefore={true}
						orientation={'vertical'}
						labelClass={'!text-sm !font-medium !text-foreground'}
						tooltip={__(
							'Apply each channel’s individual color instead of a single background color',
							'siteleads'
						)}
					/>
				</div>

				{!isUsingChannelColor && (
					<div>
						<ColorPickerWithPath
							label={__('Background color', 'siteleads')}
							path="channelsBar.backgroundColor"
							type={'props'}
							liveUpdate={true}
							allowHexEdit={true}
							tooltip={__(
								'Set the background color of the mobile bar',
								'siteleads'
							)}
						/>
					</div>
				)}

				<Select2WithPath
					label={__('Icon size', 'siteleads')}
					type={'props'}
					path={'channelsBar.iconSize'}
					options={[
						{ label: __('Small', 'siteleads'), value: 'small' },
						{ label: __('Medium', 'siteleads'), value: 'medium' },
						{ label: __('Large', 'siteleads'), value: 'large' },
					]}
					tooltip={__(
						'Adjust the size of the channel icons in mobile view',
						'siteleads'
					)}
				/>
				<InputNumberWithPath
					label={
						<span className="flex items-center gap-1">
							{__('Maximum visible channels', 'siteleads')}
						</span>
					}
					tooltip={__(
						'Limit how many channels are shown',
						'siteleads'
					)}
					path="channelsBar.maxVisibleChannels"
					type={'props'}
					min={1}
					max={5}
				/>
			</div>
		</div>
	);
};

const ctabarContentPositionOptions = [
	{ label: __('Left', 'siteleads'), value: 'start' },
	{ label: __('Center', 'siteleads'), value: 'center' },
	{ label: __('Right', 'siteleads'), value: 'end' },
];

const CtaBarConfig = ({ dataHelper }) => {
	const ctaBarIconType = dataHelper.getProp('ctaBar.iconType', 'icon');
	const customIcon = dataHelper.getProp('ctaBar.customIcon', null);
	const activeChannels = dataHelper.getProp('activeChannels');
	const isTryingAgent = dataHelper.getProp('isTryingAgent');
	const isTryingAgentWithChannels = dataHelper.getProp(
		'isTryingAgentWithChannels'
	);
	const canShowIconFields = activeChannels?.length > 1;

	const onSelectImage = (props) => {
		dataHelper.setProp('ctaBar.customIcon', {
			url: props?.url,
			filename: props?.filename,
		});
	};

	return (
		<>
			<div className={'grid gap-5 grid-cols-5'}>
				<div className={'col-span-2'}>
					<InputTextConfigurable
						label={__('Title', 'siteleads')}
						value={dataHelper.getProp('ctaBar.title', '')}
						onChange={(val) =>
							dataHelper.setProp('ctaBar.title', val)
						}
						config={dataHelper.getProp('ctaBar.titleConfig')}
						onConfigChange={(config) =>
							dataHelper.setProp('ctaBar.titleConfig', config)
						}
						availableSetting={{
							color: true,
							family: true,
							weight: true,
							size: true,
							align: false,
						}}
						tooltip={__(
							'Main text displayed in the mobile CTA or greeting',
							'siteleads'
						)}
					/>
				</div>
				<div className="col-span-3">
					<InputTextConfigurable
						label={__('Subtitle', 'siteleads')}
						value={dataHelper.getProp('ctaBar.subtitle', '')}
						onChange={(val) =>
							dataHelper.setProp('ctaBar.subtitle', val)
						}
						config={dataHelper.getProp('ctaBar.subtitleConfig')}
						onConfigChange={(config) =>
							dataHelper.setProp('ctaBar.subtitleConfig', config)
						}
						availableSetting={{
							color: true,
							family: true,
							weight: true,
							size: true,
							align: false,
						}}
						tooltip={__(
							'Supporting text shown below the CTA title',
							'siteleads'
						)}
					/>
				</div>
			</div>
			<div className={'grid gap-5 grid-cols-10'}>
				<SelectWithFileUpload
					label={'CTA Bar Icon'}
					value={ctaBarIconType}
					onChange={(val) =>
						dataHelper.setProp('ctaBar.iconType', val)
					}
					className={'col-span-4'}
					options={iconTypeOptions}
					uploadedFileUrl={customIcon?.url}
					uploadedFileName={customIcon?.filename}
					onFileUpload={onSelectImage}
					onFileReset={() => {
						dataHelper.setProp('ctaBar.customIcon', null);
					}}
					disabled={
						(isTryingAgent && !isTryingAgentWithChannels) ||
						!canShowIconFields
					}
					tooltip={__(
						'Choose or upload the icon displayed in mobile view',
						'siteleads'
					)}
				/>
				<ColorPickerWithPath
					label={__('Background color', 'siteleads')}
					path="ctaBar.backgroundColor"
					type={'props'}
					liveUpdate={true}
					allowHexEdit={true}
					className={'col-span-3'}
				/>
				<Select2WithPath
					label={'Content Position'}
					path={'ctaBar.contentPosition'}
					type={'props'}
					options={ctabarContentPositionOptions}
					className={'col-span-3'}
				/>
			</div>
		</>
	);
};

export default withErrorBoundary(() => {
	const { dataHelper } = useDataHelper();
	const popupView = dataHelper.getProp('popupView.mobile');
	const showOn = dataHelper.getProp('showOn');

	if (!popupView || !showOn.includes('mobile')) {
		return null;
	}

	if (popupView === 'same-as-desktop') {
		return null;
	}

	return (
		<Card className={'flex flex-col'}>
			<CardHeader>
				<CardTitle className={'uppercase'}>
					{__('Mobile view options', 'siteleads')}
				</CardTitle>
				<CardDescription>
					{__('Customize the mobile widget appearance.', 'siteleads')}
				</CardDescription>
			</CardHeader>

			<CardContent className={'flex flex-col gap-5 w-full'}>
				{popupView === 'channels-bar' && (
					<ChannelsBarConfig dataHelper={dataHelper} />
				)}
				{popupView === 'cta-bar' && (
					<CtaBarConfig dataHelper={dataHelper} />
				)}
			</CardContent>
		</Card>
	);
});
