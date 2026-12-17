/* eslint-disable no-restricted-syntax */
/* eslint-disable no-undef */
import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import {
	RadioGroup,
	RadioGroupItem,
} from '@siteleads/shadcn-ui/components/ui/radio-group.jsx';
import { popupViewOptionsByDevice } from '@siteleads/admin-pages/pages/config';
import { Label } from '@siteleads/shadcn-ui/components/ui/label.jsx';
import {
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
	CardContent,
} from '@siteleads/shadcn-ui/components/ui/card.jsx';
import { useDataHelper, usePageData } from '@siteleads/core';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { ProFeature } from '@siteleads/admin-pages/components/pro-feature';
import { PRO_FEATURES } from '@siteleads/admin-pages/components/pro-features/utils';
import TooltipWrapper, {
	TooltipInfoIcon,
} from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';
import { IS_AI_AVAILABLE } from '@siteleads/utils';

const name = 'popupView';

export default withErrorBoundary(() => {
	const { dataHelper } = useDataHelper();
	const { activeDevice, setActiveDevice } = usePageData();
	const value = dataHelper.getProp(name);
	const hasAiAgent =
		IS_AI_AVAILABLE &&
		dataHelper.getProp('channels.aiAgent.chatbotData.id', false);

	const channelsNo = dataHelper.getProp('activeChannels', []).length;

	const onChange = (val, path = 'desktop') => {
		if (activeDevice !== path) {
			setActiveDevice(path);
		}

		dataHelper.setProp([name, path].join('.'), val);
	};

	return (
		<div>
			<Card>
				<CardHeader className="p-5 pb-4">
					<CardTitle className="uppercase">
						{__('Popup Window options', 'siteleads')}
					</CardTitle>
					<CardDescription>
						{__(
							'Choose how the widget opens for a smooth user experience.',
							'siteleads'
						)}
					</CardDescription>
				</CardHeader>
				<CardContent className="flex flex-col wp-lg:flex-row p-5 pt-0 gap-5 wp-lg:gap-10">
					<Card className="flex-1 border-none shadow-none">
						<CardContent className="p-0 gap-[10px] flex flex-col">
							<div className="flex items-center gap-2">
								<h4
									className={
										'!mt-0 !mb-0 uppercase !font-bold  !text-xs !text-muted-foreground  tracking-[1px]'
									}
								>
									{__('On Desktop', 'siteleads')}
								</h4>
								<TooltipInfoIcon
									tooltip={__(
										'Choose widget behavior for desktop devices',
										'siteleads'
									)}
								/>
								<div className="flex-1 border-t h-0" />
							</div>
							<RadioGroup
								id={name + '-desktop'}
								value={value?.desktop}
								onValueChange={onChange}
								className="flex gap-[15px]"
							>
								{popupViewOptionsByDevice.desktop.map((opt) => (
									<TooltipWrapper
										key={opt.value}
										tooltip={
											channelsNo === 1
												? __(
														'This option is available for multi-channel widgets only.',
														'siteleads'
												  )
												: opt?.tooltip
										}
									>
										<div
											className={cn(
												'flex flex-col items-center gap-[10px]',
												{
													'hover:cursor-pointer':
														(hasAiAgent ||
															opt.value !==
																'chat') &&
														channelsNo > 1,
												}
											)}
											onClick={() => {
												if (channelsNo === 1) {
													return;
												}
												onChange(opt.value);
											}}
											role="button"
										>
											<div
												className={
													'flex justify-start w-full gap-2 px-1.5'
												}
											>
												<RadioGroupItem
													value={
														channelsNo === 1
															? null
															: opt.value
													}
													id={
														opt.label +
														opt.value +
														'-desktop'
													}
													className={
														'border-muted-foreground'
													}
													disabled={channelsNo === 1}
													//disabled={!hasAiAgent && opt.value === 'chat'}
												/>
												<Label
													htmlFor={
														opt.label +
														opt.value +
														'-desktop'
													}
													className={cn(
														'text-sm text-muted-foreground'
													)}
													disabled={channelsNo === 1}
												>
													{opt.label}
												</Label>
											</div>
											<div
												className={cn(
													'relative flex justify-end items-end w-[160px] h-[125px]',
													{
														'[&>svg>g>path]:stroke-[#A3A3A3] [&>svg>g>g>path]:fill-[#F2F6FE]':
															value?.desktop ===
																opt.value &&
															channelsNo > 1,
													}
												)}
											>
												{opt.icon}
											</div>
										</div>
									</TooltipWrapper>
								))}
							</RadioGroup>
						</CardContent>
					</Card>
					<Card className="border-none shadow-none">
						<CardContent className="p-0 gap-[10px] flex flex-col">
							<div className="flex items-center gap-2">
								<h4
									className={
										'!mt-0 !mb-0 uppercase !text-xs !font-bold !text-muted-foreground tracking-[1px]'
									}
								>
									{__('On Mobile', 'siteleads')}
								</h4>
								<TooltipInfoIcon
									tooltip={__(
										'Choose how the widget appears at the bottom of mobile screens',
										'siteleads'
									)}
								/>
								<div className="flex-1 border-t h-0" />
							</div>
							<RadioGroup
								id={name + '-mobile'}
								value={value?.mobile}
								onValueChange={(val) => onChange(val, 'mobile')}
								className="flex gap-[15px] "
							>
								{popupViewOptionsByDevice.mobile.map((opt) => (
									<TooltipWrapper
										key={opt.value}
										tooltip={opt?.tooltip ?? null}
									>
										<ProFeature
											modalProps={
												PRO_FEATURES.mobile_select_layout
											}
											skipProFeatureCheck={!opt.isPro}
											component={'div'}
											className={cn(
												'flex flex-col  gap-[10px] w-[9em]',
												{
													'hover:cursor-pointer':
														hasAiAgent ||
														opt.value !== 'chat',
												}
											)}
											onClick={() =>
												onChange(opt.value, 'mobile')
											}
										>
											<div
												className={
													'flex justify-start w-full gap-2 px-1.5'
												}
											>
												<div
													className={
														'flex justify-start gap-2'
													}
												>
													<RadioGroupItem
														value={opt.value}
														id={
															opt.label +
															opt.value +
															'-mobile'
														}
														className={
															'border-muted-foreground'
														}
														//disabled={!hasAiAgent && opt.value === 'chat'}
													/>

													<Label
														htmlFor={
															opt.label +
															opt.value +
															'-mobile'
														}
														className={cn(
															'text-sm text-muted-foreground whitespace-nowrap'
														)}
													>
														{opt.label}
													</Label>
												</div>
											</div>

											<div
												className={cn(
													'w-[90px] h-[125px] flex justify-end items-end',
													// 'relative flex justify-end items-end w-[90px] h-[125px] border-1 rounded-lg shadow',
													{
														'[&>svg>g>path]:stroke-[#A3A3A3] [&>svg>g>g>path]:fill-[#F2F6FE]':
															value?.mobile ===
															opt.value,
													}
												)}
											>
												{value?.desktop === 'chat' &&
												opt.value === 'same-as-desktop'
													? opt?.icon2
													: opt.icon}
											</div>
										</ProFeature>
									</TooltipWrapper>
								))}
							</RadioGroup>
						</CardContent>
					</Card>
				</CardContent>
			</Card>
		</div>
	);
});
