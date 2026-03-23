import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { greetingOptions } from '@siteleads/admin-pages/pages/config';
import { useDataHelper } from '@siteleads/core';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@siteleads/shadcn-ui/components/ui/card.jsx';
import { Label } from '@siteleads/shadcn-ui/components/ui/label.jsx';
import {
	RadioGroup,
	RadioGroupItem,
} from '@siteleads/shadcn-ui/components/ui/radio-group.jsx';
import InputFile from '@siteleads/shadcn-ui/components/wrapped/input-file';
import InputTextConfigurable from '@siteleads/shadcn-ui/components/wrapped/input-text-configurable';
import Select2 from '@siteleads/shadcn-ui/components/wrapped/select';
import TextAreaConfigurable from '@siteleads/shadcn-ui/components/wrapped/text-area-configurable';
import {
	ColorPickerWithPath,
	InputNumberWithPath,
	SwitchWithPath,
} from '@siteleads/shadcn-ui/components/wrapped/with-path';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { useEffect, useMemo, useRef, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { cloneDeep } from 'lodash';
import { ChevronsDown, ChevronsUp, SwatchBook } from 'lucide-react';
import { shadowOptions } from './config';
import { GreetingTemplatesModal } from './greeting/templates-modal';
import TooltipWrapper, {
	TooltipInfoIcon,
} from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';
const ctaPositionOptions = [
	{ label: __('Above widget', 'siteleads'), value: 'above-widget' },
	{ label: __('Near widget', 'siteleads'), value: 'near-widget' },
	{
		label: __('Incorporated Widget', 'siteleads'),
		value: 'incorporated-widget',
	},
];

const dismissOptions = [
	{ label: __('On close button click', 'siteleads'), value: 'always-on' }, //has also an 'x-button' to close
	{
		label: __('On widget click', 'siteleads'),
		value: 'on-widget-click',
	},
	{
		label: __('Disappear after X seconds', 'siteleads'),
		value: 'disappear-after-x-seconds',
	},
];

const DEFAULT_TEXT_CONFIG = {
	color: true,
	family: true,
	weight: true,
	size: true,
	align: true,
};

export default withErrorBoundary(() => {
	const { dataHelper } = useDataHelper();
	const greetingType = dataHelper.getProp('greeting.type', 'none');
	const greetingEnabled = dataHelper.getProp('greeting.enabled', false);
	const cardRef = useRef();
	const handleClickInside = () => {
		// Handle click inside card
		window.siteLeadsUtils.previewGreeting = true;
	};
	const handleClickOutside = () => {
		// Handle click outside card
		window.siteLeadsUtils.previewGreeting = false;
	};
	useEffect(() => {
		const handleOutside = (event) => {
			if (cardRef.current && !cardRef.current.contains(event.target)) {
				// Ignore clicks on html or body
				if (
					event.target.tagName === 'HTML' ||
					event.target.tagName === 'BODY'
				) {
					handleClickInside();
					return;
				}
				// Check if click is inside a Radix portal (popups, modals)
				if (event.target.closest('[data-radix-portal]')) {
					handleClickInside();
					return;
				}
				// Check if click is inside a Radix portal (popups, modals)
				if (
					event.target.closest('[data-radix-popper-content-wrapper]')
				) {
					handleClickInside();
					return;
				}
				// Check if click is inside a Radix component (popup)
				if (event.target.closest('[data-radix]')) {
					handleClickInside();
					return;
				}
				handleClickOutside();
			}
		};
		document.addEventListener('click', handleOutside);
		return () => {
			document.removeEventListener('click', handleOutside);
		};
	}, []);

	const [showGreetingTemplatesModal, setShowGreetingTemplatesModal] =
		useState(false);

	const changeGreetingType = (value) => {
		if (!greetingEnabled) {
			return;
		}

		setShowGreetingTemplatesModal(value);
	};

	const applyGreetingTemplate = (template) => {
		dataHelper.setProp('greeting', {
			...dataHelper.getProp('greeting', {}),
			...cloneDeep(template),
			type: template.type,
			enabled: true,
		});
	};

	const handleOptionKeyDown = (e, value) => {
		if (e.key === 'Enter' || e.keyCode === 13) {
			changeGreetingType(value);
		}
	};

	const filteredDismissOptions = useMemo(() => {
		if (greetingType === 'simple') {
			return dismissOptions.filter((opt) => opt.value !== 'always-on');
		}
		return dismissOptions;
	}, [greetingType]);

	return (
		<>
			<Card ref={cardRef} onClick={handleClickInside}>
				<CardHeader className="relative p-5">
					<CardTitle className={'flex items-center gap-2'}>
						{__('GREETING', 'siteleads')}
						<TooltipInfoIcon
							tooltip={__(
								'Get more chats started with a catchy visual prompt. Displays an attention seeking greeting message near the widget before interaction. Only on desktop',
								'siteleads'
							)}
						/>
					</CardTitle>
					<CardDescription>
						{__(
							'Get more chats started with a catchy visual prompt.',
							'siteleads'
						)}
					</CardDescription>
					<SwitchWithPath
						reversePos={true}
						orientation="horizontal"
						label={__('Enabled', 'siteleads')}
						labelClass="text-sm leading-[1.4] peer-disabled:cursor-not-allowed peer-disabled:opacity-70 !text-sm !font-medium !text-foreground"
						wrapperClass="gap-4 pb-2 mt-2 absolute top-4 right-4"
						path="greeting.enabled"
						type="props"
					/>
				</CardHeader>
				{greetingEnabled && (
					<CardContent className="flex flex-col gap-4 px-5">
						<div className="flex gap-4">
							<RadioGroup
								id="greeting-type"
								value={dataHelper.getProp(
									'greeting.type',
									'simple'
								)}
								onValueChange={changeGreetingType}
								className="flex-1 flex flex-wrap gap-4 flex-grow"
							>
								{greetingOptions.map((opt) => (
									<div
										key={opt.value}
										className="flex flex-col items-center space-y-2 hover:cursor-pointer"
										role="button"
										tabIndex={0}
										onClick={() =>
											changeGreetingType(opt.value)
										}
										onKeyDown={(e) =>
											handleOptionKeyDown(e, opt.value)
										}
									>
										<TooltipWrapper
											tooltip={__(
												'Choose the visual style of the greeting card',
												'siteleads'
											)}
										>
											<div
												className={cn(
													'flex justify-start w-full gap-2 px-1.5'
												)}
											>
												<RadioGroupItem
													value={opt.value}
													id={opt.value}
												/>

												<Label
													htmlFor={opt.value}
													className="text-sm text-muted-foreground"
												>
													{opt.label}
												</Label>
											</div>
										</TooltipWrapper>

										<div
											className={cn(
												'w-[160px] h-[125px] flex justify-end items-end',
												{
													'[&>svg>g>path]:stroke-[#A3A3A3] [&>svg>g>g>path]:fill-[#F2F6FE]':
														greetingType ===
														opt.value,
												}
											)}
										>
											{opt.icon}
										</div>
									</div>
								))}
							</RadioGroup>
							<div className="flex flex-col items-center text-center flex-grow-0 w-[200px]">
								<div className="flex flex-col items-center ">
									<SwatchBook
										className="text-muted-foreground"
										size={40}
									/>
									<p className="text-sm text-muted-foreground m-0 mt-1 mb-1">
										<span className="font-medium text-foreground">
											{__(
												'Not a perfect match?',
												'siteleads'
											)}
										</span>
										<br />
										<span className="font-normal">
											{__(
												'Choose a template and customize it!',
												'siteleads'
											)}
										</span>
									</p>
								</div>
								<Button
									onClick={() =>
										setShowGreetingTemplatesModal(
											greetingType
										)
									}
									size={'sm'}
									className={'w-full'}
								>
									{__('Change template', 'siteleads')}
								</Button>
							</div>
						</div>

						<div className="grid grid-cols-5 gap-[15px] items-center">
							{!['circle', 'simple'].includes(greetingType) && (
								<div className="flex flex-col w-full">
									<Select2
										label={'Position'}
										value={dataHelper.getProp(
											'greeting.position',
											'near-widget'
										)}
										onChange={(val) =>
											dataHelper.setProp(
												'greeting.position',
												val
											)
										}
										disabled={
											greetingType === 'circle' ||
											greetingType === 'simple'
										}
										options={ctaPositionOptions}
										width={'200px'}
										tooltip={__(
											'Choose where the greeting appears relative to the widget',
											'siteleads'
										)}
									/>
								</div>
							)}

							{!['simple'].includes(greetingType) && (
								<EntranceConfig />
							)}

							<Select2
								label={'Dismiss'}
								value={dataHelper.getProp(
									'greeting.dismiss',
									'always-on'
								)}
								onChange={(val) =>
									dataHelper.setProp('greeting.dismiss', val)
								}
								options={filteredDismissOptions}
								className={'w-full'}
								tooltip={__(
									'Control how and when the greeting disappears',
									'siteleads'
								)}
							/>

							{dataHelper.getProp('greeting.dismiss') ===
								'disappear-after-x-seconds' && (
								<div className="flex flex-col w-full">
									<InputNumberWithPath
										label="Dismiss after (seconds)"
										path={'greeting.dismissDelay'}
										type={'props'}
										min={0}
										textAlign={'text-right'}
									/>
								</div>
							)}
						</div>
						<div className="h-px bg-border my-2" />
						<div>
							{greetingType === 'simple' && (
								<SimpleConfigs greetingType={greetingType} />
							)}
							{greetingType === 'narrow' && (
								<NarrowConfigs greetingType={greetingType} />
							)}
							{['horizontal', 'vertical', 'circle'].includes(
								greetingType
							) && (
								<HorizontalVerticalConfigs
									greetingType={greetingType}
								/>
							)}
						</div>
					</CardContent>
				)}
			</Card>
			{!!showGreetingTemplatesModal && (
				<GreetingTemplatesModal
					onClose={() => setShowGreetingTemplatesModal(false)}
					onSelectTemplate={(t) => {
						applyGreetingTemplate(t);
						setShowGreetingTemplatesModal(false);
					}}
					selectedType={showGreetingTemplatesModal}
					selectedTemplate={{
						type: greetingType,
						template: dataHelper.getProp('greeting.template', ''),
					}}
				/>
			)}
		</>
	);
});

const TextConfig = ({
	isTextArea = false,
	textAvailableConfig = DEFAULT_TEXT_CONFIG,
}) => {
	const { dataHelper } = useDataHelper();

	if (isTextArea) {
		return (
			<TextAreaConfigurable
				label={'Text'}
				placeholder="Enter text"
				value={dataHelper.getProp(`greeting.text`, '')}
				onChange={(val) => dataHelper.setProp(`greeting.text`, val)}
				config={dataHelper.getProp(`greeting.textStyle`)}
				onConfigChange={(textConfig) =>
					dataHelper.setProp(`greeting.textStyle`, textConfig)
				}
				rows={2}
				availableSetting={textAvailableConfig}
			/>
		);
	}

	return (
		<InputTextConfigurable
			label={'Text'}
			placeholder="Enter text"
			value={dataHelper.getProp(`greeting.text`, '')}
			onChange={(val) => dataHelper.setProp(`greeting.text`, val)}
			config={dataHelper.getProp(`greeting.textStyle`)}
			onConfigChange={(textConfig) =>
				dataHelper.setProp(`greeting.textStyle`, textConfig)
			}
			availableSetting={textAvailableConfig}
		/>
	);
};

const TitleConfig = ({
	isTextArea = false,
	textAvailableConfig = DEFAULT_TEXT_CONFIG,
}) => {
	const { dataHelper } = useDataHelper();

	if (isTextArea) {
		return (
			<TextAreaConfigurable
				label={__('Title', 'siteleads')}
				placeholder="Enter text"
				value={dataHelper.getProp(`greeting.title`, '')}
				onChange={(val) => dataHelper.setProp(`greeting.title`, val)}
				config={dataHelper.getProp(`greeting.titleStyle`)}
				onConfigChange={(textConfig) =>
					dataHelper.setProp(`greeting.titleStyle`, textConfig)
				}
				rows={2}
				availableSetting={textAvailableConfig}
			/>
		);
	}

	return (
		<InputTextConfigurable
			label={__('Title', 'siteleads')}
			placeholder="Enter title"
			value={dataHelper.getProp(`greeting.title`, '')}
			onChange={(val) => dataHelper.setProp(`greeting.title`, val)}
			config={dataHelper.getProp(`greeting.titleStyle`)}
			onConfigChange={(textConfig) =>
				dataHelper.setProp(`greeting.titleStyle`, textConfig)
			}
			availableSetting={textConfig}
		/>
	);
};

const ImageConfig = () => {
	const { dataHelper } = useDataHelper();
	const customIcon = dataHelper.getProp(`greeting.image`, null);

	return (
		<InputFile
			label={__('Image', 'siteleads')}
			value={customIcon}
			onChange={(props) => {
				dataHelper.setProp(`greeting.image`, {
					url: props.url,
					filename: props.filename,
				});
			}}
			onReset={() => {
				dataHelper.setProp(`greeting.image`, null);
			}}
		/>
	);
};

const BackgroundColorConfig = () => {
	return (
		<ColorPickerWithPath
			label="Card background"
			path={`greeting.bgColor`}
			type={'props'}
			liveUpdate={true}
			allowHexEdit={true}
			className={'col-span-2'}
		/>
	);
};

const BorderWidthConfig = () => {
	return (
		<InputNumberWithPath
			label="Border width (px)"
			type="props"
			path={`greeting.borderWidth`}
			textAlign={'text-left'}
			min={0}
			step={1}
			width={60}
		/>
	);
};

const BorderColorConfig = () => {
	return (
		<ColorPickerWithPath
			label="Border color"
			path={`greeting.borderColor`}
			type={'props'}
			liveUpdate={true}
			allowHexEdit={true}
			className={'col-span-2'}
		/>
	);
};

const BorderRadiusConfig = () => {
	return (
		<InputNumberWithPath
			label="Border radius (px)"
			type="props"
			path={`greeting.radius`}
			min={0}
			step={1}
			width={60}
		/>
	);
};

const SpacingConfig = () => {
	return (
		<InputNumberWithPath
			label="Spacing"
			type="props"
			path={`greeting.spacing`}
			min={0}
			step={1}
			width={120}
		/>
	);
};

const ShadowConfig = () => {
	const { dataHelper } = useDataHelper();
	return (
		<Select2
			label="Card shadow"
			value={dataHelper.getProp(`greeting.shadow`, '0')}
			onChange={(val) => dataHelper.setProp(`greeting.shadow`, val)}
			options={shadowOptions}
			width={160}
		/>
	);
};

const EntranceConfig = () => {
	const { dataHelper } = useDataHelper();
	return (
		<>
			<Select2
				label="Entrance effect"
				value={dataHelper.getProp(`greeting.entrance`, 'fade')}
				onChange={(val) => dataHelper.setProp(`greeting.entrance`, val)}
				options={[
					{ label: __('None', 'siteleads'), value: 'none' },
					{ label: __('Fade', 'siteleads'), value: 'fade' },
					{ label: __('Grow', 'siteleads'), value: 'grow' },
				]}
				width={100}
				tooltip={__(
					'Choose how the greeting animation enters after page load',
					'siteleads'
				)}
			/>
			<InputNumberWithPath
				label="Entrance delay (seconds)"
				type="props"
				path={`greeting.entranceDelay`}
				min={0}
				step={1}
				width={60}
				tooltip={__(
					'Time before the greeting appears after page load',
					'siteleads'
				)}
			/>
		</>
	);
};

const SizeConfig = () => {
	return (
		<InputNumberWithPath
			label="Card size"
			type="props"
			path={`greeting.size`}
			min={0}
			step={1}
			width={80}
		/>
	);
};

const SimpleConfigs = withErrorBoundary(() => {
	return (
		<div
			className="grid gap-5"
			style={{ gridTemplateColumns: '60% 1fr', gap: '16px' }}
		>
			<TextConfig
				textAvailableConfig={{
					...DEFAULT_TEXT_CONFIG,
					align: false,
					size: false,
				}}
			/>
			<div className="flex flex-col">
				<BackgroundColorConfig />
			</div>
		</div>
	);
});

const NarrowConfigs = withErrorBoundary(() => {
	const [showMoreOptions, setShowMoreOptions] = useState(false);

	return (
		<div className="flex flex-col gap-5">
			<div className="grid grid-cols-5 gap-5">
				<div className="col-span-2">
					<TextConfig />
				</div>
				<div className="col-span-1">
					<ImageConfig />
				</div>
				<div className="col-span-1">
					<SizeConfig />
				</div>
				<div className="col-span-1 col-span-1 flex flex-col items-end justify-end">
					<Button
						variant={'ghost'}
						onClick={() => setShowMoreOptions(!showMoreOptions)}
						className={cn('underline !text-sm w-full', {
							'bg-secondary': showMoreOptions,
						})}
					>
						{showMoreOptions && <ChevronsUp />}
						{!showMoreOptions && <ChevronsDown />}
						{__('Colors & more', 'siteleads')}
					</Button>
				</div>
			</div>
			{showMoreOptions && (
				<div className="grid grid-cols-4 w-4/5 gap-5">
					<BackgroundColorConfig />
					<ShadowConfig />
					<BorderColorConfig />
					{/* <SpacingConfig /> */}
					<BorderWidthConfig />
					<BorderRadiusConfig />
				</div>
			)}
		</div>
	);
});

const HorizontalVerticalConfigs = withErrorBoundary(({ greetingType }) => {
	const [showMoreOptions, setShowMoreOptions] = useState(false);

	return (
		<div className="flex flex-col gap-4">
			<div className="grid grid-cols-5 gap-5">
				<div className="col-span-3">
					<TitleConfig
						isTextArea={true}
						textAvailableConfig={{
							...DEFAULT_TEXT_CONFIG,
							align: greetingType !== 'circle',
						}}
					/>
				</div>
				<div className="col-span-2">
					<ImageConfig />
				</div>
			</div>
			<div className="grid grid-cols-5 gap-5">
				<div className="col-span-3">
					<TextConfig
						isTextArea={true}
						textAvailableConfig={{
							...DEFAULT_TEXT_CONFIG,
							align: greetingType !== 'circle',
						}}
					/>
				</div>
				<div className="col-span-1">
					<SizeConfig />
				</div>
				<div className="h-[61.6px] col-span-1 col-span-1 flex flex-col items-end justify-end">
					<Button
						variant={'ghost'}
						onClick={() => setShowMoreOptions(!showMoreOptions)}
						className={cn('underline !text-sm w-full', {
							'bg-secondary': showMoreOptions,
						})}
					>
						{showMoreOptions && <ChevronsUp />}
						{!showMoreOptions && <ChevronsDown />}
						{__('Colors & more', 'siteleads')}
					</Button>
				</div>
			</div>
			{showMoreOptions && (
				<>
					{/* <div className="flex flex-row gap-5 items-center"> */}
					<div className="grid grid-cols-4 w-4/5 gap-5">
						<BackgroundColorConfig />
						<ShadowConfig />
						<SpacingConfig />

						<BorderColorConfig />
						<BorderWidthConfig />
						{greetingType !== 'circle' && <BorderRadiusConfig />}
					</div>
				</>
			)}
		</div>
	);
});
