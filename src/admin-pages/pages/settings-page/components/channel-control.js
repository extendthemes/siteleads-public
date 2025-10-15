import { __ } from '@wordpress/i18n';
import {
	ColorPickerControl,
	InputControlWithPath,
	SelectControl,
} from '@site-leads/controls';
import { useDataHelper } from '@site-leads/core';
import { Icon } from '@wordpress/components';
import { displayOnOptions } from '../config';
import classnames from 'classnames';
import { Trash } from '@site-leads/icons';

const ChannelControl = ({ name, label, onToggle, children }) => {
	const { dataHelper } = useDataHelper();

	const onColorChange = (channelName, newValue) => {
		dataHelper.setProp(`channels.${channelName}.backgroundColor`, newValue);
	};

	return (
		<div className={classnames('siteleads_channel_card-v2')}>
			<div className="siteleads_channel_content">
				{children}

				<InputControlWithPath
					label={__('Text on hover', 'siteleads')}
					path={`channels.${name}.textOnHover`}
					type="props"
					placeholder={label}
					className={'siteleads-channel-text-on-hover'}
				/>
			</div>

			<div className="siteleads_channel_fixed-content">
				<div className={'siteleads_channel_row'}>
					<ColorPickerControl
						value={dataHelper.getProp(
							`channels.${name}.backgroundColor`
						)}
						label={'Channel color'}
						showColorCode={false}
						onChange={(newValue) => onColorChange(name, newValue)}
						liveUpdate={true}
					/>
					<SelectControl
						label={'Show on'}
						value={dataHelper.getProp(`channels.${name}.showOn`)}
						options={displayOnOptions}
						onChange={(newValue) =>
							dataHelper.setProp(
								`channels.${name}.showOn`,
								newValue
							)
						}
					/>
				</div>

				<a
					href={'javascript:void(0);'}
					onClick={() => onToggle(name, false)}
				>
					<Icon icon={Trash} size={12} />
					Delete channel
				</a>
			</div>
		</div>
	);
};

export default ChannelControl;
