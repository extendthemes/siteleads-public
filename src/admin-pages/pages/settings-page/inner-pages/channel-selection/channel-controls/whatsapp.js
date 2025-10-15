import ChannelControl from '@site-leads/admin-pages/pages/settings-page/components/channel-control';
import ChannelIcon from '@site-leads/admin-pages/pages/settings-page/components/channel-icon';
import ReactPhoneInput from 'react-phone-input-2';
import { useDataHelper } from '@site-leads/core';

export default function WhatsappChannel({
	name,
	toggleChannel,
	onNumberChange,
}) {
	const { dataHelper } = useDataHelper();
	const channels = dataHelper.getProp('channels');

	return (
		<ChannelControl
			name={name}
			//label={__('Whatsapp', 'site-leads')}
			enabled={channels?.whatsapp?.enabled}
			onToggle={toggleChannel}
		>
			<div className="siteleads_channel_row">
				<ChannelIcon name={'whatsapp'} />

				<ReactPhoneInput
					value={
						dataHelper.getProp('channels.whatsapp.code', '') +
						dataHelper.getProp('channels.whatsapp.number', '')
					}
					onChange={(...values) =>
						onNumberChange('whatsapp', values[3])
					}
					enableSearch={true}
					disableSearchIcon={true}
					enableAreaCodes={true}
				/>
			</div>
		</ChannelControl>
	);
}
