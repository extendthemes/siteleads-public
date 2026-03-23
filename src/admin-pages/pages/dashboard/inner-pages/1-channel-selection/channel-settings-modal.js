import { __, sprintf } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';

import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import { Settings, X } from 'lucide-react';
import {
	DataHelperContext,
	useCustomDataHelperFunctions,
	useDataHelper,
} from '@siteleads/core';
import { useCallback, useMemo, useState } from '@wordpress/element';
import DailySchedulingWithPath from '@siteleads/shadcn-ui/components/wrapped/with-path/daily-scheduling-with-path';
import { InputTextWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/input-text-with-path';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@siteleads/shadcn-ui/components/ui/popover';
import {
	channelsLabelBySlug,
	groupedTimezoneOptions,
} from '@siteleads/admin-pages/pages/config';

import { openProModal } from '@siteleads/admin-pages/components/pro-features/pro-modal';
import { PRO_FEATURES } from '@siteleads/admin-pages/components/pro-features/utils';
import { SearchableSelectWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/searchable-select-with-path';
import TooltipWrapper from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';
import _ from 'lodash';
import { InputFileWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/input-file-with-path';

const SettingsContent = ({ hasSiblings, channel, path, setOpen }) => {
	const { dataHelper } = useDataHelper();

	const [currentValue, setCurrentValue] = useState(
		dataHelper.getProp(path) ?? {}
	);

	const tempContextValue = useMemo(() => {
		const base = {
			props: _.cloneDeep(currentValue),
		};
		return base;
	}, [currentValue]);

	const onChange = useCallback(
		(newValue) => {
			setCurrentValue(_.get(newValue, `props`, currentValue));
		},
		[currentValue]
	);

	const { contextValue: innerContextValue } = useCustomDataHelperFunctions(
		tempContextValue,
		onChange
	);

	const onSubmit = () => {
		dataHelper.setProp(path, _.cloneDeep(currentValue), {
			mergeData: true,
		});
		setOpen(false);
	};

	return (
		<DataHelperContext.Provider value={innerContextValue}>
			<div
				className={
					'siteleads-channel-settings-modal__header mb-7.5 flex justify-between'
				}
			>
				<div className={'flex flex-col'}>
					<div className={'text-xl font-medium'}>
						{sprintf(
							/* translators: %s is replaced with the channel name, e.g. "WhatsApp" */
							__('%s contact settings', 'siteleads'),
							channelsLabelBySlug[channel]
						)}
					</div>
					<div className={'text-lg text-muted-foreground'}>
						{__('Editing contact details', 'siteleads')}
					</div>
				</div>
				<Button variant={'ghost'} onClick={() => setOpen(false)}>
					<X />
				</Button>
			</div>
			<div
				className={
					'siteleads-channel-settings-modal__content flex flex-col gap-5'
				}
			>
				{hasSiblings && (
					<div
						className={
							'flex flex-col wp-lg:flex-row items-stretch wp-lg:items-end gap-2.5'
						}
					>
						<InputTextWithPath
							label={__('Role', 'siteleads')}
							placeholder={'Support'}
							path={'role'}
							type={'props'}
							containerClassName={'flex-1'}
						/>
						<InputFileWithPath
							label={'Contact avatar'}
							path={'avatar'}
							type={'props'}
							tooltip={__(
								'Upload a square image for best results. Rectangular images will be cropped.',
								'siteleads'
							)}
							defaultValue={null}
							containerClassName={'flex-1'}
						/>
					</div>
				)}

				<div>
					<div className={'flex justify-between w-full'}>
						<div className={'flex flex-col gap-0.5'}>
							<h4
								className={
									'm-0 !text-base !font-medium !uppercase'
								}
							>
								{__('Date scheduling', 'siteleads')}
							</h4>
							<p
								className={
									'm-0 !text-sm !text-muted-foreground'
								}
							>
								{__(
									'Limit visibility to a specific date range',
									'siteleads'
								)}
							</p>
						</div>
					</div>

					<div className={'py-2.5'}>
						<DailySchedulingWithPath
							path={'scheduler'}
							allAsGrid={true}
							showTimezone={false}
							showDayIcon={false}
						/>
					</div>

					<div className={'w-[calc(50%-5px)]'}>
						<SearchableSelectWithPath
							label={__('Time zone', 'siteleads')}
							options={groupedTimezoneOptions}
							groupOptions={true}
							defaultValue={'website'}
							className={'max-w-[25%]'}
							path={`timezone`}
							type={'props'}
						/>
					</div>

					<div
						className={
							'siteleads-daily-scheduling-placeholder w-full'
						}
					></div>
				</div>
			</div>
			<div className={'flex gap-4 justify-end mt-7.5'}>
				<Button variant="outline" onClick={() => setOpen(false)}>
					{__('Cancel', 'siteleads')}
				</Button>
				<Button type="submit" onClick={onSubmit}>
					{__('Update contact', 'siteleads')}
				</Button>
			</div>
		</DataHelperContext.Provider>
	);
};

const ChannelSettingsModal = ({
	path,
	hasSiblings,
	channel,
	triggerIcon = <Settings size={16} />,
	triggerLabel = __('Settings', 'siteleads'),
	tooltip = null,
}) => {
	const [open, setOpen] = useState(false);

	const onOpenModal = () => {
		// #if FREE
		openProModal(PRO_FEATURES.channel_scheduling);
		//#endif

		//#if PRO
		setOpen(true);
		//#endif
	};

	return (
		<>
			<Popover open={open} modal={false}>
				<TooltipWrapper tooltip={tooltip}>
					<PopoverTrigger asChild>
						<Button
							variant={'ghost'}
							className={
								'h-[30px] shadow-none !font-medium !text-xs select-none'
							}
							onClick={onOpenModal}
						>
							{triggerIcon ?? <Settings size={16} />}
							{triggerLabel ?? __('Settings', 'siteleads')}
						</Button>
					</PopoverTrigger>
				</TooltipWrapper>

				<PopoverContent
					className="sl-popover-content w-[700px] wp-lg:w-[1200px] sl-popover-full-screen py-4 px-5"
					onPointerDownOutside={(e) => {
						e.preventDefault();
					}}
				>
					<SettingsContent
						hasSiblings={hasSiblings}
						channel={channel}
						path={path}
						setOpen={setOpen}
					/>
				</PopoverContent>
			</Popover>
		</>
	);
};

export default withErrorBoundary(ChannelSettingsModal);
