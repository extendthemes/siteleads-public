import ChannelControl from '@siteleads/admin-pages/pages/settings-page/components/channel-control';
import ChannelIcon from '@siteleads/admin-pages/pages/settings-page/components/channel-icon';
import ReactPhoneInput from 'react-phone-input-2';
import { useDataHelper } from '@siteleads/core';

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
			//label={__('Whatsapp', 'siteleads')}
			enabled={channels?.whatsapp?.enabled}
			onToggle={toggleChannel}
		>
			<div className="siteleads_channel_row">
				<ChannelIcon name={'whatsapp'} />

				<ReactPhoneInput
					value={
						parseInt(dataHelper.getProp('channels.whatsapp.code')) +
						dataHelper.getProp('channels.whatsapp.number')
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
