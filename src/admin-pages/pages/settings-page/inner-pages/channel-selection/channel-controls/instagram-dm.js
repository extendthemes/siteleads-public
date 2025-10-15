import { __ } from '@wordpress/i18n';
import ChannelControl from '@site-leads/admin-pages/pages/settings-page/components/channel-control';
import ChannelIcon from '@site-leads/admin-pages/pages/settings-page/components/channel-icon';
import { useDataHelper } from '@site-leads/core';
import { InputControlWithPath } from '@site-leads/controls';

export default function InstagramDmChannel({ name, toggleChannel }) {
	const { dataHelper } = useDataHelper();
	const channels = dataHelper.getProp('channels');

	return (
		<ChannelControl
			name={name}
			label={__('Instragam DM', 'siteleads')}
			enabled={channels?.instagramDm?.enabled}
			onToggle={toggleChannel}
		>
			<div className="siteleads_channel_row">
				<ChannelIcon name={'instagramDm'} />
				<InputControlWithPath
					__next40pxDefaultSize
					path="channels.instagramDm.username"
					type="props"
					placeholder={'insta_name55'}
				/>
			</div>
		</ChannelControl>
	);
}
