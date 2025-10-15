import { __ } from '@wordpress/i18n';
import ChannelControl from '@site-leads/admin-pages/pages/settings-page/components/channel-control';
import ChannelIcon from '@site-leads/admin-pages/pages/settings-page/components/channel-icon';
import ReactPhoneInput from 'react-phone-input-2';
import { useDataHelper } from '@site-leads/core';

export default function PhoneChannel({ name, toggleChannel, onNumberChange }) {
	const { dataHelper } = useDataHelper();
	const channels = dataHelper.getProp('channels');

	return (
		<ChannelControl
			name={name}
			label={__('Phone', 'siteleads')}
			enabled={channels?.phone?.enabled}
			onToggle={toggleChannel}
		>
			<div className="siteleads_channel_row">
				<ChannelIcon name={'phone'} />

				<ReactPhoneInput
					value={
						dataHelper.getProp('channels.phone.code', '') +
						dataHelper.getProp('channels.phone.number', '')
					}
					onChange={(...values) => onNumberChange('phone', values[3])}
					enableSearch={true}
					disableSearchIcon={true}
					enableAreaCodes={true}
				/>
			</div>
		</ChannelControl>
	);
}
