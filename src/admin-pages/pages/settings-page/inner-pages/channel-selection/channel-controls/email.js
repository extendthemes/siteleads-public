import { __ } from '@wordpress/i18n';
import ChannelControl from '@site-leads/admin-pages/pages/settings-page/components/channel-control';
import ChannelIcon from '@site-leads/admin-pages/pages/settings-page/components/channel-icon';
import { useDataHelper } from '@site-leads/core';
import { InputControlWithPath } from '@site-leads/controls';

export default function EmailChannel({ name, toggleChannel }) {
	const { dataHelper } = useDataHelper();
	const channels = dataHelper.getProp('channels');

	return (
		<ChannelControl
			name={name}
			label={__('E-mail', 'siteleads')}
			enabled={channels?.email?.enabled}
			onToggle={toggleChannel}
		>
			<div className="siteleads_channel_row">
				<ChannelIcon name={'email'} />
				<InputControlWithPath
					__next40pxDefaultSize
					path="channels.email.to"
					type="props"
					placeholder={'your-email@example.com'}
					inputProps={{
						name: 'email',
						type: 'email',
						autoComplete: 'email',
					}}
				/>
			</div>
		</ChannelControl>
	);
}
