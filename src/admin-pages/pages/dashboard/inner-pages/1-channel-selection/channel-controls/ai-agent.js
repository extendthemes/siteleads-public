import { __ } from '@wordpress/i18n';
import ChannelControl from '@siteleads/admin-pages/pages/settings-page/components/channel-control';
import ChannelIcon from '@siteleads/admin-pages/pages/settings-page/components/channel-icon';
import { useDataHelper } from '@siteleads/core';

export default function AiAgentChannel({ name, toggleChannel }) {
	const { dataHelper } = useDataHelper();
	const channels = dataHelper.getProp('channels');
	const aiAgent = dataHelper.getProp('channels.aiAgent');

	return (
		<ChannelControl
			name={name}
			label={__('AI Assistant', 'siteleads')}
			enabled={channels?.aiAgent?.enabled}
			onToggle={(name, newValue) => {
				toggleChannel(name, newValue);

				if (name === 'aiAgent') {
					dataHelper.setProp(
						`channels.${name}`,
						{
							...aiAgent,
							enabled: false,
							chatbotData: {},
							textOnHover: '',
							currentStep: null,
						},
						{ mergeData: false }
					);
				}
			}}
		>
			<div className="siteleads_channel_row">
				<ChannelIcon name={'aiAgent'} />

				<span>{__('AI Assistant', 'siteleads')}</span>
			</div>
		</ChannelControl>
	);
}
