import { __ } from '@wordpress/i18n';
import ChannelControl from '@site-leads/admin-pages/pages/settings-page/components/channel-control';
import ChannelIcon from '@site-leads/admin-pages/pages/settings-page/components/channel-icon';
import { useDataHelper } from '@site-leads/core';
import { InputControlWithPath } from '@site-leads/controls';

export default function MessengerChannel({ name, toggleChannel }) {
	const { dataHelper } = useDataHelper();
	const channels = dataHelper.getProp('channels');

	return (
		<ChannelControl
			name={name}
			label={__('Messenger', 'siteleads')}
			enabled={channels?.messenger?.enabled}
			onToggle={toggleChannel}
		>
			<div className="siteleads_channel_row">
				<ChannelIcon name={'messenger'} />
				<InputControlWithPath
					__next40pxDefaultSize
					path="channels.messenger.username"
					type="props"
					placeholder={'user_name07'}
				/>
			</div>
		</ChannelControl>
	);
}
