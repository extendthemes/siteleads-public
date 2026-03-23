import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import {
	iconTypeOptions,
	screenAlignmentOptions,
	widgetSizeOptions,
} from '@siteleads/admin-pages/pages/config';
import { shadowOptions } from '@siteleads/admin-pages/pages/dashboard/inner-pages/2-visual-customization/config';
import { ColorPickerControl } from '@siteleads/controls';
import { useDataHelper } from '@siteleads/core';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@siteleads/shadcn-ui/components/ui/card.jsx';
import Select2 from '@siteleads/shadcn-ui/components/wrapped/select';
import SelectWithFileUpload from '@siteleads/shadcn-ui/components/wrapped/select-with-file-upload';
import TooltipWrapper, {
	TooltipInfoIcon,
} from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';
import {
	ColorPickerWithPath,
	InputNumberWithPath,
	Select2WithPath,
} from '@siteleads/shadcn-ui/components/wrapped/with-path';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { ChevronsDown, ChevronsUp } from 'lucide-react';
import InputTextConfigurable from '@siteleads/shadcn-ui/components/wrapped/input-text-configurable';
const commonStyleOptions = {
	styledComponent: 'icon',
};

export default withErrorBoundary(() => {
	const { dataHelper } = useDataHelper();
	const activeChannels = dataHelper.getProp('activeChannels');
	const isTryingAgent = dataHelper.getProp('isTryingAgent');
	const isTryingAgentWithChannels = dataHelper.getProp(
		'isTryingAgentWithChannels'
	);
	const isChatView = dataHelper.getProp('popupView.desktop') === 'chat';

	const aiAgentHasSchedule = dataHelper.getProp(
		'channels.aiAgent.children.0.scheduler.enabled'
	);

	const [showMoreOptions, setShowMoreOptions] = useState(false);

	const customIconUrl = dataHelper.getProp('customIconUrl');
	const customIconFileName = dataHelper.getProp('customIconFileName');
	const canShowIconFields = activeChannels?.length > 1;
	return (
		<Card className={'flex flex-col'}>
			<CardHeader>
				<CardTitle className={'uppercase'}>
					{__('Desktop view options', 'siteleads')}
				</CardTitle>
				<CardDescription>
					{__('Match the widget look to your brand.', 'siteleads')}
				</CardDescription>
			</CardHeader>

			<CardContent className={'flex flex-col gap-5'}>
				<div className={'flex flex-wrap gap-8 flex-col'}>
					{isChatView && (
						<div className={'grid grid-cols-[2fr_3fr] gap-5'}>
							<InputTextConfigurable
								label={
									<span className="flex items-center gap-2">
										<span>
											{__(
												'Chat view header message',
												'siteleads'
											)}
										</span>{' '}
										<TooltipInfoIcon
											tooltip={__(
												'Text shown at the top of the desktop chat window, when Assistant is not enabled or available',
												'siteleads'
											)}
										/>
									</span>
								}
								value={dataHelper.getProp(
									'chatView.headerMessage.value',
									''
								)}
								onChange={(val) =>
									dataHelper.setProp(
										'chatView.headerMessage.value',
										val
									)
								}
								maxLength={60}
								config={dataHelper.getProp(
									'chatView.headerMessage.fontSettings'
								)}
								onConfigChange={(config) =>
									dataHelper.setProp(
										'chatView.headerMessage.fontSettings',
										config
									)
								}
								className={'h-full'}
							/>

							<InputTextConfigurable
								label={
									<span className="flex items-center gap-2">
										<span>
											{__(
												'Chat view welcome message',
												'siteleads'
											)}
										</span>{' '}
										<TooltipInfoIcon
											tooltip={__(
												'First message visitors see when chat opens, when Assistant is not enabled or available',
												'siteleads'
											)}
										/>
									</span>
								}
								value={dataHelper.getProp(
									'chatView.welcomeMessage.value',
									''
								)}
								onChange={(val) =>
									dataHelper.setProp(
										'chatView.welcomeMessage.value',
										val
									)
								}
								config={dataHelper.getProp(
									'chatView.welcomeMessage.fontSettings'
								)}
								onConfigChange={(config) =>
									dataHelper.setProp(
										'chatView.welcomeMessage.fontSettings',
										config
									)
								}
							/>
						</div>
					)}

					<div
						className={`siteleads-widget-icon-more-settings grid grid-cols-5 gap-5 gap-y-4 w-full h-max`}
					>
						<TooltipWrapper
							tooltip={
								!canShowIconFields
									? __(
											'This option can be set when you have multiple active channels.',
											'siteleads'
									  )
									: ''
							}
							className={'translate-x-0'}
						>
							<div>
								<SelectWithFileUpload
									disabled={!canShowIconFields}
									label={'Icon type'}
									value={dataHelper.getStyle(
										'type',
										null,
										commonStyleOptions
									)}
									onChange={(val) =>
										dataHelper.setStyle(
											'type',
											val,
											commonStyleOptions
										)
									}
									options={iconTypeOptions}
									uploadedFileUrl={customIconUrl}
									uploadedFileName={customIconFileName}
									onFileUpload={({ url, filename }) => {
										dataHelper.setProp(
											'customIconUrl',
											url
										);
										dataHelper.setProp(
											'customIconFileName',
											filename
										);
									}}
									onFileReset={() => {
										dataHelper.setProp(
											'customIconUrl',
											null
										);
										dataHelper.setProp(
											'customIconFileName',
											null
										);
									}}
									className={''}
									tooltip={
										canShowIconFields
											? __(
													'Choose the icon style displayed in desktop view',
													'siteleads'
											  )
											: null
									}
								/>
							</div>
						</TooltipWrapper>
						<Select2
							label={'Icon position'}
							value={dataHelper.getStyle(
								'position',
								null,
								commonStyleOptions
							)}
							onChange={(val) =>
								dataHelper.setStyle(
									'position',
									val,
									commonStyleOptions
								)
							}
							options={screenAlignmentOptions}
							width={'160px'}
							tooltip={__(
								'Select where the widget appears on the screen',
								'siteleads'
							)}
						/>
						<ColorPickerControl
							label={'Icon Background'}
							value={dataHelper.getStyle(
								'background',
								null,
								commonStyleOptions
							)}
							onChange={(val) => {
								if (
									isTryingAgent &&
									!isTryingAgentWithChannels
								) {
									return;
								}
								dataHelper.setStyle(
									'background',
									val,
									commonStyleOptions
								);
							}}
							//labelClassName={'!text-sm !mb-2'}
							className={'h-max'}
							liveUpdate={true}
							disabled={
								(isTryingAgent && !isTryingAgentWithChannels) ||
								!canShowIconFields
							}
						/>
						<Select2WithPath
							label={'Icon size'}
							path={'size'}
							type={'props'}
							options={widgetSizeOptions}
						/>
						<div className={cn('flex items-end')}>
							<Button
								variant={'ghost'}
								onClick={() =>
									setShowMoreOptions(!showMoreOptions)
								}
								className={cn('underline !text-sm w-full', {
									'bg-secondary': showMoreOptions,
								})}
							>
								{showMoreOptions && (
									<>
										<ChevronsUp />
										{__('Hide options', 'siteleads')}
									</>
								)}

								{!showMoreOptions && (
									<>
										<ChevronsDown />
										{__('More options', 'siteleads')}
									</>
								)}
							</Button>
						</div>
					</div>

					{showMoreOptions && (
						<div className="grid grid-cols-4 gap-5 gap-y-4 w-4/5 h-max">
							<ColorPickerControl
								label={'Icon Color'}
								value={dataHelper.getStyle(
									'color',
									null,
									commonStyleOptions
								)}
								onChange={(val) =>
									dataHelper.setStyle(
										'color',
										val,
										commonStyleOptions
									)
								}
								liveUpdate={true}
								disabled={
									(isTryingAgent &&
										!isTryingAgentWithChannels) ||
									!canShowIconFields
								}
							/>

							<ColorPickerWithPath
								label={'Border color'}
								path={'borderColor'}
								type={'style'}
								style={'icon'}
								liveUpdate={true}
							/>

							<InputNumberWithPath
								label={'Border width'}
								path={'borderWidth'}
								type={'style'}
								style={'icon'}
								textAlign={'text-left'}
								min={0}
								placeholder={'0'}
							/>

							<Select2WithPath
								label={'Icon shadow'}
								path={'boxShadow'}
								type={'style'}
								style={'icon'}
								options={shadowOptions}
								tooltip={__(
									'Apply a shadow effect around the widget',
									'siteleads'
								)}
							/>
						</div>
					)}
				</div>
			</CardContent>
		</Card>
	);
});
