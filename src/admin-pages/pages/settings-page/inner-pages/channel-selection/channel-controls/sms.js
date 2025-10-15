import { __ } from '@wordpress/i18n';
import ChannelControl from '@site-leads/admin-pages/pages/settings-page/components/channel-control';
import ChannelIcon from '@site-leads/admin-pages/pages/settings-page/components/channel-icon';
import ReactPhoneInput from 'react-phone-input-2';
import { useDataHelper } from '@site-leads/core';

export default function SMSChannel({ name, toggleChannel, onNumberChange }) {
	const { dataHelper } = useDataHelper();
	const channels = dataHelper.getProp('channels');

	return (
		<ChannelControl
			name={name}
			label={__('SMS', 'siteleads')}
			enabled={channels?.[name]?.enabled}
			onToggle={toggleChannel}
		>
			<div className="siteleads_channel_row">
				<ChannelIcon name={name} />

				<ReactPhoneInput
					value={
						dataHelper.getProp(`channels.${name}.code`, '') +
						dataHelper.getProp(`channels.${name}.number`, '')
					}
					onChange={(...values) => onNumberChange(name, values[3])}
					enableSearch={true}
					disableSearchIcon={true}
					enableAreaCodes={true}
				/>
			</div>
		</ChannelControl>
	);
}
