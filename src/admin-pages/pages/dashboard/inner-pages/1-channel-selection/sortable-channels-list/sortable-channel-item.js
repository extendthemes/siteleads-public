import { __ } from '@wordpress/i18n';
import { useEffect, useCallback, useMemo } from '@wordpress/element';
import { Trash2, UserRoundPlus, ChevronDown, Clock2 } from 'lucide-react';
import { useDataHelper, usePageData } from '@siteleads/core';
import {
	channelIconsByName,
	channelsLabelBySlug,
	widgetTemplate,
} from '@siteleads/admin-pages/pages/config';
import { Icon } from '@wordpress/components';
import { ColorPickerControl } from '@siteleads/controls';
import { Label } from '@siteleads/shadcn-ui/components/ui/label.jsx';
import { Button } from '@siteleads/shadcn-ui/components/ui/button.jsx';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { showOnOptions } from '@siteleads/admin-pages/pages/dashboard/inner-pages/1-channel-selection/config';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { InputTextWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/input-text-with-path';
import {
	AccordionContent,
	AccordionItem,
} from '@siteleads/shadcn-ui/components/ui/accordion';
import InputFile from '@siteleads/shadcn-ui/components/wrapped/input-file';
import ChatThemePresets from '@siteleads/admin-pages/pages/dashboard/inner-pages/1-channel-selection/chat-theme-presets';
import { ToggleWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/toggle-with-path';
import { SortableList } from '@siteleads/shadcn-ui/components/wrapped/sortable-list';
import { ProFeature } from '@siteleads/admin-pages/components/pro-feature';
import { PRO_FEATURES } from '@siteleads/admin-pages/components/pro-features/utils';
import MultiContactsSettingsModal from '@siteleads/admin-pages/pages/dashboard/inner-pages/1-channel-selection/multi-contact-settings-modal';
import SingleContact from './single-contact';
import _ from 'lodash';
import ChannelSettingsModal from '@siteleads/admin-pages/pages/dashboard/inner-pages/1-channel-selection/channel-settings-modal';

import TooltipWrapper from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';

const SortableChannelItem = ({
	channel,
	toggleChannel,
	isOpen,
	onOpenChange,
}) => {
	const { dataHelper } = useDataHelper();
	const { changePageTo } = usePageData();
	const agentIconColor = dataHelper.getProp(
		'channels.aiAgent.backgroundColor'
	);
	const contacts = dataHelper.getProp(`channels.${channel}.children`, []);
	const customIcon = dataHelper.getProp(
		`channels.${channel}.customIcon`,
		null
	);
	const widgetShowOn = dataHelper.getProp('showOn', []);
	const bgColor = dataHelper.getProp(`channels.${channel}.backgroundColor`);

	const defaultInstagramColor = _.get(
		widgetTemplate,
		'props.channels.instagramPage.backgroundColor',
		'#000000'
	);
	const defaultTelegramColor = _.get(
		widgetTemplate,
		'props.channels.telegram.backgroundColor',
		'#000000'
	);

	const initialContactsData = contacts.map((contact, index) => ({
		id: contact.id || Date.now(),
		name: contact?.name || '',
		channel,
		index,
		hasSiblings: contacts.length > 1,
		onRemoveContact: () => onRemoveContact(contact.id),
	}));

	useEffect(() => {
		// Init first contact when adding a new channel
		if (contacts?.length === 0) {
			dataHelper.setProp(`channels.${channel}.children`, [
				{
					id: Date.now(),
				},
			]);
		}
	}, [contacts]);

	const onAddContact = () => {
		let id;

		if (isOpen) {
			dataHelper.setProp(
				`channels.${channel}.children`,
				[
					...contacts,
					{
						id: Date.now(),
					},
				],
				{
					mergeData: false,
				}
			);
		} else {
			onOpenChange(channel);

			id = setTimeout(() => {
				dataHelper.setProp(
					`channels.${channel}.children`,
					[
						...contacts,
						{
							id: Date.now(),
						},
					],
					{
						mergeData: false,
					}
				);
			}, 350);
		}

		return () => {
			clearTimeout(id);
		};
	};

	const onRemoveContact = (contactId) => {
		const newContacts = contacts.filter(
			(contact) => contact.id !== contactId
		);

		dataHelper.setProp(`channels.${channel}.children`, newContacts, {
			mergeData: false,
		});
	};

	const onSelectAvatarImage = (props) => {
		dataHelper.setProp('channels.aiAgent.avatar', {
			url: props.url,
			filename: props.filename,
		});
	};

	const onSelectCustomIcon = (channel, props) => {
		dataHelper.setProp(`channels.${channel}.customIcon`, {
			url: props.url,
			filename: props.filename,
		});
	};

	const onRemoveChannel = useCallback(
		(removedChannel) => {
			toggleChannel(removedChannel, false, (currentHelper) => {
				if (removedChannel === 'aiAgent') {
					currentHelper.setProp('isTryingAgent', false);
					currentHelper.setProp('isTryingAgentWithChannels', false);
				}
			});
		},
		[toggleChannel]
	);

	const channelColor = useMemo(() => {
		if (
			channel.includes('instagram') &&
			bgColor === defaultInstagramColor
		) {
			return dataHelper.getProp(
				`channels.${channel}.backgroundGradient`,
				defaultInstagramColor
			);
		}
		if (channel.includes('telegram') && bgColor === defaultTelegramColor) {
			return dataHelper.getProp(
				`channels.${channel}.backgroundGradient`,
				defaultTelegramColor
			);
		}

		return bgColor;
	}, [bgColor]);

	return (
		<AccordionItem
			value={channel}
			className={
				'border-1 rounded-md mb-2 last:mb-0 overflow-hidden bg-white'
			}
		>
			<div
				className={cn(
					'siteleads-channel-settings-accordion-trigger flex items-center gap-2.5 p-2 bg-secondary',
					{
						'bg-gradient-to-r from-[rgba(35,99,235,0.05)] to-[rgba(124,58,237,0.05)]':
							channel === 'aiAgent',
					}
				)}
			>
				<div className={'flex items-center gap-2.5 w-full'}>
					<div
						className={
							'flex items-center gap-2.5 w-full hover:cursor-pointer pl-8.5'
						}
						onClick={() => onOpenChange(channel)}
					>
						{!customIcon && (
							<div
								className={cn(
									'shadow-lg rounded-full w-9 h-9 flex items-center justify-center'
								)}
								style={{
									background: channelColor,
								}}
							>
								<Icon
									icon={channelIconsByName[channel]}
									size={24}
								/>
							</div>
						)}
						{customIcon && (
							<img
								src={customIcon.url}
								alt=""
								width={34}
								height={34}
								className={
									'rounded-full object-cover aspect-square'
								}
							/>
						)}

						<Label
							className={cn(
								'!text-sm !font-medium hover:cursor-pointer select-none',
								{
									uppercase: channel !== 'aiAgent',
								}
							)}
						>
							{channel === 'aiAgent'
								? 'AI ASSISTANT'
								: channelsLabelBySlug[channel]}
						</Label>
					</div>
				</div>

				<div className={'flex items-center gap-2.5'}>
					{channel !== 'aiAgent' && (
						<>
							{contacts.length > 1 && (
								<MultiContactsSettingsModal
									path={`channels.${channel}.contactSettings`}
								/>
							)}

							<ProFeature
								modalProps={
									PRO_FEATURES.channel_add_extra_contact
								}
								component={Button}
								variant={'ghost'}
								className={
									'bg-transparent shadow-none !font-medium !text-xs select-none'
								}
								onClick={onAddContact}
							>
								<UserRoundPlus />
								{__('Add new contact', 'siteleads')}
							</ProFeature>
						</>
					)}
					{channel === 'aiAgent' && (
						<TooltipWrapper
							tooltip={__(
								'Configure AI behavior and lead collection logic',
								'siteleads'
							)}
						>
							<Button
								variant={'ghost'}
								className={
									'bg-transparent shadow-none !font-medium !text-xs !underline'
								}
								onClick={() => changePageTo('agent-settings')}
							>
								{__('Go to advanced settings', 'siteleads')}
							</Button>
						</TooltipWrapper>
					)}

					<Button
						variant={'ghost'}
						className={'siteleads-delete-channel flex items-center'}
						onClick={() => onRemoveChannel(channel)}
					>
						<Trash2 size={20} />
					</Button>

					<Button
						variant={'ghost'}
						onClick={() => onOpenChange(channel)}
					>
						<ChevronDown
							className={cn(
								'transition duration-200 ease-in-out',
								{
									'rotate-180': isOpen,
								}
							)}
						/>
					</Button>
				</div>
			</div>
			<AccordionContent className="flex flex-col gap-2.5 text-balance w-full">
				<div className={' flex-1 flex flex-col pt-2 px-2'}>
					{channel !== 'aiAgent' && (
						<SortableList
							initialItems={initialContactsData}
							renderItem={SingleContact}
							containerClassName={'gap-0'}
							itemClassName={'w-full rounded-sm overflow-hidden'}
							onChange={(items, oldPos, newPos) => {
								const oldContact = contacts[oldPos];
								const newContact = contacts[newPos];

								dataHelper.setProp(
									`channels.${channel}.children.${oldPos}`,
									newContact,
									{ mergeData: false }
								);

								dataHelper.setProp(
									`channels.${channel}.children.${newPos}`,
									oldContact,
									{ mergeData: false }
								);
							}}
							handleStyle={{
								top: '12px',
								left: '6px',
							}}
						/>
					)}

					{channel === 'aiAgent' && (
						<div
							className={
								'flex flex-col gap-2.5 bg-primary-foreground py-1.5 rounded-md'
							}
						>
							<div className={'flex gap-5'}>
								<InputTextWithPath
									label={'Chat header'}
									path={`channels.${channel}.avatarName`}
									onChange={(value) => {
										dataHelper.setProp(
											`channels.${channel}.avatarName`,
											value
										);
										if (channel === 'aiAgent') {
											dataHelper.setProp(
												`channels.${channel}.chatbotData.name`,
												value
											);
										}
									}}
									type={'props'}
									placeholder={'AI Assistant'}
									orientation={'horizontal'}
									className={'w-[240px]'}
									containerClassName={'flex-initial gap-4.5'}
									labelClassName={'min-w-[120px] text-right'}
									tooltipText={__(
										'Text displayed at the top of the chat window.',
										'siteleads'
									)}
								/>

								<InputFile
									label={__('Assistant avatar', 'siteleads')}
									value={dataHelper.getProp(
										'channels.aiAgent.avatar'
									)}
									onChange={onSelectAvatarImage}
									onReset={() =>
										dataHelper.setProp(
											'channels.aiAgent.avatar',
											null
										)
									}
									allowedTypes={['image']}
									showPreLabel={false}
									filenameMaxWidth={'280px'}
									orientation={'horizontal'}
									containerClassName={'gap-4.5'}
									labelClassName={'min-w-[95px] text-right'}
								/>

								<div
									className={
										'flex justify-end items-center min-w-[135px]'
									}
								>
									<ChannelSettingsModal
										path={`channels.aiAgent.children.0`}
										hasSiblings={false}
										channel={'aiAgent'}
										triggerLabel={__(
											'Schedule',
											'siteleads'
										)}
										triggerIcon={<Clock2 size={16} />}
										tooltip={__(
											'Configure channel availability schedule',
											'siteleads'
										)}
									/>
								</div>
							</div>

							<div className={'flex flex-col gap-5'}>
								<ChatThemePresets />
							</div>
						</div>
					)}

					<div
						className={
							'sl-contact-common-settings flex flex-wrap gap-5 pt-2'
						}
					>
						<InputTextWithPath
							label={'Channel label'}
							path={`channels.${channel}.textOnHover`}
							type={'props'}
							placeholder={channelsLabelBySlug[channel]}
							orientation={'horizontal'}
							className={'w-[240px]'}
							containerClassName={cn(
								'sl-text-on-hover-container gap-4.5 flex-initial [&>:nth-child(1)]:w-[120px] [&_.sl-input-container]:min-w-auto [&_.sl-input-container]:flex-0',
								{
									'[&>:nth-child(1)]:w-[120px]':
										channel === 'aiAgent',
								}
							)}
							labelClassName={cn('min-w-[120px] text-right', {
								'min-w-[120px]': channel === 'aiAgent',
							})}
							tooltipText={__(
								'Text displayed next to channel icon in the widget',
								'siteleads'
							)}
						/>

						<ProFeature
							component={'div'}
							modalProps={PRO_FEATURES.channel_custom_icon}
							className={'flex-1'}
						>
							<InputFile
								label={__('Custom image', 'siteleads')}
								value={dataHelper.getProp(
									`channels.${channel}.customIcon`
								)}
								onChange={(props) =>
									onSelectCustomIcon(channel, props)
								}
								onReset={() =>
									dataHelper.setProp(
										`channels.${channel}.customIcon`,
										null
									)
								}
								orientation={'horizontal'}
								allowedTypes={['image']}
								filenameMaxWidth={'130px'}
								tooltip={__(
									'Replace the default channel icon with a custom image.',
									'siteleads'
								)}
								containerClassName={'!w-auto gap-4.5'}
								labelClassName={'block text-right min-w-[95px]'}
							/>
						</ProFeature>
						<ColorPickerControl
							label={'Channel color'}
							orientation={'horizontal'}
							value={dataHelper.getProp(
								`channels.${channel}.backgroundColor`
							)}
							onChange={(color) => {
								dataHelper.setProp(
									`channels.${channel}.backgroundColor`,
									color
								);
							}}
							className={'flex items-center gap-2.5 rounded'}
							buttonClassName={
								channel === 'aiAgent' ? '!bg-white' : ''
							}
							showColorCode={false}
							liveUpdate={true}
							allowReset={true}
							onReset={() => {
								return _.get(
									widgetTemplate,
									`props.channels.${channel}.backgroundColor`
								);
							}}
						/>

						<ToggleWithPath
							label={__('Show on', 'siteleads')}
							disabledValues={['mobile', 'desktop'].filter(
								(value) => !widgetShowOn.includes(value)
							)}
							options={showOnOptions}
							path={`channels.${channel}.showOn`}
							type={'props'}
							showLabel={false}
							mergeData={false}
							tooltip={__(
								'Controls device visibility for this specific channel only.',
								'siteleads'
							)}
						/>
					</div>
				</div>
			</AccordionContent>
		</AccordionItem>
	);
};

export default withErrorBoundary(SortableChannelItem);
