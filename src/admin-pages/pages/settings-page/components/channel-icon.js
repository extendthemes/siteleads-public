import { Icon } from '@wordpress/components';
import { useDataHelper } from '@site-leads/core';
import { channelIconsByName } from '@site-leads/admin-pages/pages/settings-page/config';

export default function ChannelIcon({ name }) {
	const { dataHelper } = useDataHelper();

	const bgColor = dataHelper.getProp(`channels.${name}.backgroundColor`);

	return (
		<div
			className="siteleads_channel_icon_wrapper siteleads_channel_icon"
			style={{ color: bgColor }}
		>
			<Icon icon={channelIconsByName?.[name]} size={40} color={bgColor} />
		</div>
	);
}
