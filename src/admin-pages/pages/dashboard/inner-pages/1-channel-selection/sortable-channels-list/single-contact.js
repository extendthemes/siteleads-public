import { __ } from '@wordpress/i18n';
import { Trash2, Clock2 } from 'lucide-react';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import ChannelSettingsModal from '@siteleads/admin-pages/pages/dashboard/inner-pages/1-channel-selection/channel-settings-modal';
import { channelControlsBySlug } from '@siteleads/admin-pages/pages/dashboard/inner-pages/1-channel-selection/config';
import { Button } from '@siteleads/shadcn-ui/components/ui/button.jsx';
import { InputTextWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/input-text-with-path';

const SingleContact = ({ index, channel, hasSiblings, onRemoveContact }) => {
	const ChannelControls = channelControlsBySlug[channel];

	return (
		<div
			className={
				'sl-single-contact flex-1 flex items-center gap-5 py-1.5 pl-2 pr-1 pl-11 bg-primary-foreground first:border-t-md last:border-b-md'
			}
		>
			<div className={'flex gap-5 flex-1'}>
				<ChannelControls index={index} />

				{hasSiblings && (
					<InputTextWithPath
						label={'Name'}
						autocomplete={'off'}
						path={`channels.${channel}.children.${index}.name`}
						type={'props'}
						placeholder={__('Contact name', 'siteleads')}
						orientation={'horizontal'}
						containerClassName={
							'sl-single-contact__name gap-4.5 [&>:nth-child(1)]:w-[95px]'
						}
						labelClassName={'min-w-[95px] text-right'}
						tooltipText={__(
							"Name or team identifier (e.g., 'Sales Team')",
							'siteleads'
						)}
					/>
				)}
			</div>

			<div
				className={
					'flex justify-end items-center gap-0.5 wp-lg:min-w-[130px]'
				}
			>
				<ChannelSettingsModal
					path={`channels.${channel}.children.${index}`}
					hasSiblings={hasSiblings}
					channel={channel}
					triggerLabel={
						hasSiblings ? null : __('Schedule', 'siteleads')
					}
					triggerIcon={hasSiblings ? null : <Clock2 size={16} />}
				/>

				<Button
					variant={'ghost'}
					className={'w-[30px] h-[30px]'}
					onClick={() => onRemoveContact(index)}
					disabled={!hasSiblings}
				>
					<Trash2 size={16} />
				</Button>
			</div>
		</div>
	);
};

export default withErrorBoundary(SingleContact);
