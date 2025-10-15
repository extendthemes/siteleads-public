import { __ } from '@wordpress/i18n';
import { InputControlWithPath, SeparatorControl } from '@site-leads/controls';
import { useDataHelper, usePluginData } from '@site-leads/core';
import { useCallback } from '@wordpress/element';
import {
	channelIconsByName,
	channelsLabelBySlug,
	defaultWidgetChannels,
} from '@site-leads/admin-pages/pages/settings-page/config';
import { SortableChannels } from '@site-leads/admin-pages/pages/settings-page/components/sortable-channels';
import { Icon } from '@wordpress/components';
import classnames from 'classnames';
import WhatsappChannel from '@site-leads/admin-pages/pages/settings-page/inner-pages/channel-selection/channel-controls/whatsapp';
import PhoneChannel from '@site-leads/admin-pages/pages/settings-page/inner-pages/channel-selection/channel-controls/phone';
import EmailChannel from '@site-leads/admin-pages/pages/settings-page/inner-pages/channel-selection/channel-controls/email';
import MessengerChannel from '@site-leads/admin-pages/pages/settings-page/inner-pages/channel-selection/channel-controls/messenger';
import InstagramDmChannel from '@site-leads/admin-pages/pages/settings-page/inner-pages/channel-selection/channel-controls/instagram-dm';
import InstagramPageChannel from '@site-leads/admin-pages/pages/settings-page/inner-pages/channel-selection/channel-controls/instagram-page';
import WechatChannel from '@site-leads/admin-pages/pages/settings-page/inner-pages/channel-selection/channel-controls/wechat';
import SnapchatChannel from '@site-leads/admin-pages/pages/settings-page/inner-pages/channel-selection/channel-controls/snapchat';
import DiscordChannel from '@site-leads/admin-pages/pages/settings-page/inner-pages/channel-selection/channel-controls/discord';
import TelegramChannel from '@site-leads/admin-pages/pages/settings-page/inner-pages/channel-selection/channel-controls/telegram';
import SMSChannel from '@site-leads/admin-pages/pages/settings-page/inner-pages/channel-selection/channel-controls/sms';
import TiktokChannel from '@site-leads/admin-pages/pages/settings-page/inner-pages/channel-selection/channel-controls/tiktok';
import XChannel from '@site-leads/admin-pages/pages/settings-page/inner-pages/channel-selection/channel-controls/x';
import GoogleMapsChannel from '@site-leads/admin-pages/pages/settings-page/inner-pages/channel-selection/channel-controls/google-maps';
import { uniq } from 'lodash';

export default function ChannelSelectionInnerPage() {
	const { isReady } = usePluginData();
	const { dataHelper } = useDataHelper();
	const widgetName = dataHelper.getProp('name');
	const channelsOrder = dataHelper.getProp('channelsOrder', []);
	const activeChannels = dataHelper.getProp('activeChannels', []);
	const channels = dataHelper.getProp('channels');

	const toggleChannel = useCallback(
		(name, newValue) => {
			const nextChannels = {};

			const nextActiveChannels = newValue
				? uniq([...activeChannels, name])
				: activeChannels.filter((item) => item !== name);

			const nextOrder = newValue
				? uniq([...channelsOrder, name])
				: channelsOrder.filter((item) => item !== name);

			Object.keys(defaultWidgetChannels).forEach((key) => {
				if (!channels?.[key]) {
					nextChannels[key] = defaultWidgetChannels[key];
				} else {
					nextChannels[key] = channels[key];
				}

				nextChannels[key].enabled = nextActiveChannels.includes(key);
			});

			dataHelper.setProp(`channels`, nextChannels, {
				mergeData: false,
			});
			dataHelper.setProp('activeChannels', nextActiveChannels, {
				mergeData: false,
			});

			dataHelper.setProp('channelsOrder', nextOrder, {
				mergeData: false,
			});
		},
		[activeChannels, dataHelper, channels, channelsOrder]
	);

	const onNumberChange = (name, newValue) => {
		const numbers = newValue.split(' ');

		const code = numbers[0];
		const number = numbers.slice(1).join('');

		dataHelper.setProp(`channels.${name}`, {
			code,
			number,
		});
	};

	return (
		<div
			className={classnames(
				'channel-selection-inner-page siteleads_container --large-container'
			)}
		>
			<InputControlWithPath
				//__next40pxDefaultSize
				label={__('Widget name', 'siteleads')}
				path="name"
				type="props"
				placeholder={'Choose a name'}
				className={'siteleads-widget-name'}
				inputProps={{
					error: isReady && !widgetName,
				}}
			/>

			<SeparatorControl extendMargin={40} />

			<div className="siteleads_input_group">
				<p className="siteleads_section_title">
					{__('Displayed channels', 'siteleads')}
				</p>

				<div className={'siteleads-display-channels_grid'}>
					{Object.keys(channelsLabelBySlug).map((key) => (
						// eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
						<div
							key={key}
							className={classnames(
								'siteleads-display-channels_grid-item'
							)}
							onClick={() => {
								let shouldShow = false;
								let id;

								shouldShow = !activeChannels?.includes(key);

								toggleChannel(key, shouldShow);

								if (shouldShow) {
									id = setTimeout(() => {
										document
											.querySelector(
												'.siteleads-sortable-channels .siteleads-sortable-item:last-of-type'
											)
											.scrollIntoView({
												behavior: 'smooth',
												block: 'center',
											});
									}, 250);
								}

								return () => clearTimeout(id);
							}}
						>
							<div className="siteleads-display-channels_icon-wrapper">
								<Icon
									icon={channelIconsByName?.[key]}
									size={45}
									color={
										activeChannels?.includes(key)
											? dataHelper.getProp(
													`channels.${key}.backgroundColor`
											  )
											: 'rgba(29, 40, 58, 0.4)'
									}
								/>
							</div>
							<p>{channelsLabelBySlug[key]}</p>
						</div>
					))}
				</div>
				<SortableChannels
					className={'siteleads-sortable-channels'}
					order={channelsOrder}
					onSortEnd={(newList) => {
						dataHelper.setProp('channelsOrder', newList);
					}}
					transitionDuration={150}
				>
					<WhatsappChannel
						key={'whatsapp'}
						name={'whatsapp'}
						toggleChannel={toggleChannel}
						onNumberChange={onNumberChange}
					/>
					<PhoneChannel
						key={'phone'}
						name={'phone'}
						toggleChannel={toggleChannel}
						onNumberChange={onNumberChange}
					/>
					<EmailChannel
						key={'email'}
						name={'email'}
						toggleChannel={toggleChannel}
					/>
					<MessengerChannel
						key={'messenger'}
						name={'messenger'}
						toggleChannel={toggleChannel}
					/>
					<InstagramDmChannel
						key={'instagramDm'}
						name={'instagramDm'}
						toggleChannel={toggleChannel}
					/>
					<InstagramPageChannel
						key={'instagramPage'}
						name={'instagramPage'}
						toggleChannel={toggleChannel}
					/>
					<WechatChannel
						key={'wechat'}
						name={'wechat'}
						toggleChannel={toggleChannel}
					/>
					<SnapchatChannel
						key={'snapchat'}
						name={'snapchat'}
						toggleChannel={toggleChannel}
					/>
					<DiscordChannel
						key={'discord'}
						name={'discord'}
						toggleChannel={toggleChannel}
					/>
					<TelegramChannel
						key={'telegram'}
						name={'telegram'}
						toggleChannel={toggleChannel}
					/>
					<SMSChannel
						key={'sms'}
						name={'sms'}
						toggleChannel={toggleChannel}
						onNumberChange={onNumberChange}
					/>
					<TiktokChannel
						key={'tiktok'}
						name={'tiktok'}
						toggleChannel={toggleChannel}
					/>
					<XChannel
						key={'x'}
						name={'x'}
						toggleChannel={toggleChannel}
					/>
					<GoogleMapsChannel
						key={'maps'}
						name={'maps'}
						toggleChannel={toggleChannel}
					/>
				</SortableChannels>
			</div>
		</div>
	);
}
