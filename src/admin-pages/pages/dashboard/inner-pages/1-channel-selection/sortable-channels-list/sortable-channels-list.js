import { useState, useEffect, useMemo } from '@wordpress/element';
import { useDataHelper } from '@siteleads/core';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { Accordion } from '@siteleads/shadcn-ui/components/ui/accordion';
import { SortableList } from '@siteleads/shadcn-ui/components/wrapped/sortable-list';
import { useChannelSelectionContext } from '@siteleads/admin-pages/pages/dashboard/inner-pages/1-channel-selection/context';
import SortableChannelItem from './sortable-channel-item';
import { channelsList } from '@siteleads/admin-pages/pages/config';

const SortableChannelsList = ({ toggleChannel }) => {
	const { dataHelper } = useDataHelper();
	const savedChannelsOrder = dataHelper.getProp('channelsOrder');
	// Only the channels this plugin has: a widget saved with the AI Assistant keeps it in its
	// order, but the free plugin has no AI Assistant channel.
	const channelsOrder = useMemo(
		() =>
			savedChannelsOrder?.filter((channel) =>
				channelsList.includes(channel)
			),
		[savedChannelsOrder]
	);
	const [channels, setChannels] = useState(null);
	const { accordionsOpened, setAccordionsOpened } =
		useChannelSelectionContext();

	useEffect(() => {
		setChannels(channelsOrder);
	}, [channelsOrder]);

	useEffect(() => {
		if (
			channelsOrder?.[0] !== accordionsOpened?.[0] &&
			channelsOrder?.length > channels?.length
		) {
			setAccordionsOpened([channelsOrder[0], ...accordionsOpened]);
		}
	}, [
		accordionsOpened,
		channels?.length,
		channelsOrder,
		setAccordionsOpened,
	]);

	const onToggleAccordion = (channel) => {
		let newAccordions = [...accordionsOpened];

		if (accordionsOpened.includes(channel)) {
			newAccordions = accordionsOpened.filter((c) => c !== channel);
		} else {
			newAccordions.push(channel);
		}

		setAccordionsOpened(newAccordions);
	};

	const handleDelete = (id) => {
		//setChannels(channels.filter((c) => c.id !== id));
	};

	const initialItems = channelsOrder?.map((channel) => ({
		id: channel,
		name: channel,
		channel,
		toggleChannel,
		isOpen: accordionsOpened.includes(channel),
		onOpenChange: onToggleAccordion,
		onDelete: () => handleDelete(channel),
	}));

	return (
		<div className="siteleads-channels-with-details w-full">
			<Accordion
				type="multiple"
				collapsible
				className="w-full"
				value={accordionsOpened}
				onValueChange={onToggleAccordion}
			>
				<SortableList
					initialItems={initialItems}
					renderItem={SortableChannelItem}
					containerClassName={'gap-6'}
					itemClassName={'w-full [&>.sl-sortable-item-handle]:top-2'}
					onChange={(items) =>
						dataHelper.setProp(
							'channelsOrder',
							items.map((item) => item.name),
							{ mergeData: false }
						)
					}
					handleStyle={{
						top: '14px',
						left: '8px',
					}}
				/>
			</Accordion>
		</div>
	);
};
export default withErrorBoundary(SortableChannelsList);
