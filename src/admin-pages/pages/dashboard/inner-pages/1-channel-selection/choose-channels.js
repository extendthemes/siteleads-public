import { __ } from '@wordpress/i18n';
import {
	Card,
	CardContent,
	CardHeader,
} from '@siteleads/shadcn-ui/components/ui/card';
import {
	channelIconsByName,
	channelsLabelBySlug,
} from '@siteleads/admin-pages/pages/config';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import AddAgentCard from '@siteleads/admin-pages/pages/dashboard/inner-pages/1-channel-selection/add-agent-card';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { useDataHelper, usePageData } from '@siteleads/core';
import { useCallback, useMemo } from '@wordpress/element';
import { Icon } from '@wordpress/components';
import SortableChannelsList from '@siteleads/admin-pages/pages/dashboard/inner-pages/1-channel-selection/sortable-channels-list/sortable-channels-list';
import { useChannelSelectionContext } from '@siteleads/admin-pages/pages/dashboard/inner-pages/1-channel-selection/context';
import { getAssetPath } from '@siteleads/utils';
import { widgetTemplate } from '@siteleads/admin-pages/pages/config';
import _ from 'lodash';

const NoActiveChannelsPlaceholder = () => {
	return (
		<div
			className={
				'relative flex flex-col justify-end h-[175px] rounded-md bg-gradient-to-r from-contrast/10 via-assistant/5 to-assistant/0 pr-5 pb-7.5'
			}
		>
			<img
				width={216}
				height={144}
				src={getAssetPath('images/backgrounds/channels-group.webp')}
				alt={__('channels-group', 'siteleads')}
				className={'absolute bottom-0 left-0'}
			/>
			<div className={'flex flex-col items-end gap-0.5'}>
				<h3 className={'!m-0 !leading-none !font-semibold !text-xl'}>
					{__('So quiet in here…', 'siteleads')}
				</h3>
				<p className={'!m-0 !text-muted-foreground'}>
					{__('Add a channel to liven things up!', 'siteleads')}
				</p>
			</div>
		</div>
	);
};

const SingleChannel = ({ name, toggleChannel }) => {
	const { dataHelper } = useDataHelper();
	const {
		changePageTo,
		currentPage,
		setIsCreateAgentModalOpen,
		setCreateAgentSource,
	} = usePageData();
	const activeChannels = dataHelper.getProp('activeChannels');
	const aiAgent = dataHelper.getProp('channels.aiAgent');
	const bgColor = dataHelper.getProp(`channels.${name}.backgroundColor`);
	const isEnabled = dataHelper.getProp(`channels.${name}.enabled`);

	const defaultInstagramColor = _.get(
		widgetTemplate,
		'props.channels.instagramPage.backgroundColor',
		'#000000'
	);
	const defaultTelegramColor = _.get(
		widgetTemplate,
		'props.channels.telegram.backgroundColor',
		'#000000'
	);

	const onClick = useCallback(() => {
		let shouldShow = false;
		let id;
		if (name === 'aiAgent') {
			if (!!aiAgent?.chatbotData?.id) {
				changePageTo('agent-settings');
			} else {
				setCreateAgentSource(currentPage.path);
				setIsCreateAgentModalOpen(true);
			}
		} else {
			shouldShow = !activeChannels?.includes(name);

			toggleChannel(name, shouldShow);
		}

		if (shouldShow) {
			id = setTimeout(() => {
				document
					.querySelector('.siteleads-draggable-item:last-of-type')
					?.scrollIntoView({
						behavior: 'smooth',
						block: 'center',
					});
			}, 400);
		}

		return () => clearTimeout(id);
	}, [
		activeChannels,
		aiAgent?.chatbotData?.id,
		changePageTo,
		currentPage.path,
		name,
		setCreateAgentSource,
		setIsCreateAgentModalOpen,
		toggleChannel,
	]);

	const channelColor = useMemo(() => {
		if (!isEnabled) {
			return 'rgba(29, 40, 58, 0.4)';
		}

		if (name === 'aiAgent') {
			return 'rgba(255, 255, 255, 1)';
		}

		if (name.includes('instagram') && bgColor === defaultInstagramColor) {
			return dataHelper.getProp(
				`channels.${name}.backgroundGradient`,
				defaultInstagramColor
			);
		}
		if (name.includes('telegram') && bgColor === defaultTelegramColor) {
			return dataHelper.getProp(
				`channels.${name}.backgroundGradient`,
				defaultTelegramColor
			);
		}

		if (activeChannels?.includes(name)) {
			return bgColor;
		}

		return 'rgba(29, 40, 58, 0.4)';
	}, [bgColor, activeChannels, isEnabled]);

	return (
		<div
			className={
				'w-[110px] py-2 border-1 border-transparent hover:border-input hover:bg-gray-50 rounded-md'
			}
			onClick={onClick}
		>
			<div
				className={cn(
					'flex flex-col items-center gap-1 hover:cursor-pointer'
				)}
			>
				<div
					className={cn(
						'rounded-full',
						`sl-channel-${name} w-10 h-10 flex items-center justify-center`,
						{
							'shadow-lg': activeChannels?.includes(name),
							'sl-is-active': activeChannels?.includes(name),
						}
					)}
					style={{
						background: channelColor,
					}}
				>
					<Icon icon={channelIconsByName?.[name]} size={24} />
				</div>

				<span className={'text-center !text-sm text-muted-foreground'}>
					{channelsLabelBySlug[name]}
				</span>
			</div>
		</div>
	);
};

const ChooseChannels = () => {
	const { dataHelper } = useDataHelper();
	const channelsOrder = dataHelper.getProp('channelsOrder');
	const channels = dataHelper.getProp('channels');
	const { setAccordionsOpened } = useChannelSelectionContext();

	const toggleChannel = useCallback(
		(name, newValue, callback = null) => {
			const activeChannelsSet = new Set();
			Object.keys(channels ?? {}).forEach(
				(key) => channels[key]?.enabled && activeChannelsSet.add(key)
			);

			if (newValue) {
				activeChannelsSet.add(name);
			} else {
				activeChannelsSet.delete(name);
			}

			dataHelper.setProp(`channels.${name}.enabled`, newValue);

			dataHelper.setProp(
				'activeChannels',
				[...activeChannelsSet.values()],
				{
					mergeData: false,
				}
			);

			// If AI Assistant is enabled and there are other channels, set isTryingAgentWithChannels to true
			const updatedActiveChannels = Array.from(
				activeChannelsSet.values()
			);
			const isTryingAgent = dataHelper.getProp('isTryingAgent');
			const isTryingAgentWithChannels = dataHelper.getProp(
				'isTryingAgentWithChannels'
			);
			if (updatedActiveChannels.includes('aiAgent')) {
				if (!isTryingAgent) {
					dataHelper.setProp('isTryingAgent', true);
				}

				if (
					!isTryingAgentWithChannels &&
					updatedActiveChannels.length > 1
				) {
					dataHelper.setProp('isTryingAgentWithChannels', true);
				} else if (updatedActiveChannels.length === 1) {
					dataHelper.setProp('isTryingAgentWithChannels', false);
				}
			}

			if (name === 'aiAgent' && newValue === false) {
				dataHelper.setProp(
					`channels.${name}.chatbotData`,
					{},
					{
						mergeData: false,
					}
				);
			}

			// Update channelsOrder
			let newOrder;
			if (newValue) {
				newOrder = [name, ...channelsOrder];
			} else {
				newOrder = channelsOrder.filter((item) => item !== name);
			}
			dataHelper.setProp('channelsOrder', newOrder, {
				mergeData: false,
			});

			// Update accordions opened - keep only the last changed opened
			setAccordionsOpened([name]);

			callback?.(dataHelper);
		},
		[channels, dataHelper, setAccordionsOpened, channelsOrder]
	);

	return (
		<Card>
			<CardHeader
				className={'!text-sm !text-foreground !font-medium uppercase'}
			>
				{__('Configure contact channels', 'siteleads')}
			</CardHeader>
			<CardContent>
				<div className={'flex gap-5 mb-8.5'}>
					<div
						className={'flex flex-1 flex-wrap gap-x-0 gap-y-5 pt-2'}
					>
						{Object.keys(channelsLabelBySlug).map((key, index) => {
							if (key === 'aiAgent') {
								return null;
							}

							return (
								<SingleChannel
									key={key}
									name={key}
									toggleChannel={toggleChannel}
								/>
							);
						})}
					</div>

					<AddAgentCard />
				</div>

				{channelsOrder.length > 0 && (
					<SortableChannelsList toggleChannel={toggleChannel} />
				)}

				{channelsOrder.length === 0 && <NoActiveChannelsPlaceholder />}
			</CardContent>
		</Card>
	);
};

export default withErrorBoundary(ChooseChannels);
