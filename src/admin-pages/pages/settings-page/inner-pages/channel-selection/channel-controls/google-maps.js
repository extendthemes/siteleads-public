import { __ } from '@wordpress/i18n';
import ChannelControl from '@site-leads/admin-pages/pages/settings-page/components/channel-control';
import ChannelIcon from '@site-leads/admin-pages/pages/settings-page/components/channel-icon';
import { useDataHelper } from '@site-leads/core';
import { InputControlWithPath } from '@site-leads/controls';

export default function GoogleMapsChannel({ name, toggleChannel }) {
	const { dataHelper } = useDataHelper();
	const channels = dataHelper.getProp('channels');

	return (
		<ChannelControl
			name={name}
			label={__('Google Maps', 'siteleads')}
			enabled={channels?.[name]?.enabled}
			onToggle={toggleChannel}
		>
			<div className="siteleads_channel_row">
				<ChannelIcon name={name} />
				<InputControlWithPath
					__next40pxDefaultSize
					path={`channels.${name}.location`}
					type="props"
					placeholder={'Enter Address or Coordinates'}
				/>
			</div>
		</ChannelControl>
	);
}
