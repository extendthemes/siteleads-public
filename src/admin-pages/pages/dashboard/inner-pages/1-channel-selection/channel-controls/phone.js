import { __ } from '@wordpress/i18n';
import ChannelControl from '@siteleads/admin-pages/pages/settings-page/components/channel-control';
import ChannelIcon from '@siteleads/admin-pages/pages/settings-page/components/channel-icon';
import ReactPhoneInput from 'react-phone-input-2';
import { useDataHelper } from '@siteleads/core';
import { Label } from '@siteleads/shadcn-ui/components/ui/label.jsx';
import { Input } from '@siteleads/shadcn-ui/components/ui/input.jsx';

export default function PhoneChannel({ name, toggleChannel, onNumberChange }) {
	const { dataHelper } = useDataHelper();
	const channels = dataHelper.getProp('channels');

	return (
		<div>
			<Label htmlFor="phoneNumber" className={'block mb-2 !text-base'}>
				Phone Number
			</Label>
			<Input
				id="phoneNumber"
				placeholder={'Example: +1 (555) 123-4567'}
				value={dataHelper.getProp('channels.phone.number')}
				onChange={(e) =>
					dataHelper.setProp(`channels.phone.number`, e.target.value)
				}
			/>
		</div>
	);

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
						parseInt(dataHelper.getProp('channels.phone.code')) +
						dataHelper.getProp('channels.phone.number')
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
