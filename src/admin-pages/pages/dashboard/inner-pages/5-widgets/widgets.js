import { __, sprintf } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import {
	Table,
	TableBody,
	TableCell,
	TableRow,
} from '@siteleads/shadcn-ui/components/ui/table.jsx';
import { Switch } from '@siteleads/shadcn-ui/components/ui/switch.jsx';
import { Badge } from '@siteleads/shadcn-ui/components/ui/badge.jsx';
import PageHero from '@siteleads/admin-pages/pages/dashboard/components/page-hero';
import { Eye, Copy, Trash2, Check, Plus, EllipsisVertical } from 'lucide-react';

import { useDataHelper, usePageData, usePluginData } from '@siteleads/core';
import _ from 'lodash';
import { updateSearchParam } from '@siteleads/utils';
import { useCallback, useEffect, useState } from '@wordpress/element';
import {
	channelIconsByName,
	channelsLabelBySlug,
	iconTypeOptions,
} from '@siteleads/admin-pages/pages/config';
import WidgetTableHeader from './components/widgets-table-header';
import ProCards from './components/pro-cards';
import TableSkeleton from './components/table-skeleton';
import { toast } from 'sonner';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import { ButtonGroup } from '@siteleads/shadcn-ui/components/ui/button-group';
import { Icon } from '@wordpress/components';
import { addQueryArgs } from '@wordpress/url';
import { openProModal } from '@siteleads/admin-pages/components/pro-features/pro-modal';
import { PRO_FEATURES } from '@siteleads/admin-pages/components/pro-features/utils';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@siteleads/shadcn-ui/components/ui/dropdown-menu';
import {
	fetchAIServer,
	fetchAIServerAnonymous,
	formatCompact,
	loginWithApiKey,
} from '@siteleads/admin-pages/pages/utils';

const WidgetsTableNew = withErrorBoundary(({ userStats }) => {
	const { dataHelper } = useDataHelper();
	const { pluginData, onChangePluginData } = usePluginData();
	const {
		setIsEditingWidget,
		setCurrentWidgetId,
		changePageTo,
		setIsCreateAgentModalOpen,
		setCreateAgentSource,
	} = usePageData();
	const [isBusy, setIsBusy] = useState(false);
	const [duplicateBusy, setDuplicateBusy] = useState(false);

	const ids = dataHelper.getProp('ids', []);

	useEffect(() => {
		// last updated present means widgets were created
		const lastUpdated = !!_.get(pluginData, 'lastUpdate', null);
		if (ids.length === 0 && !lastUpdated) {
			changePageTo('welcome');
		}
	}, [changePageTo, ids.length, pluginData]);

	const onEdit = useCallback(
		(id) => {
			setIsEditingWidget(true);

			updateSearchParam('widgetId', id);
			updateSearchParam('action', 'edit');
			setCurrentWidgetId(id);

			changePageTo('channel-selection');
		},
		[changePageTo, setCurrentWidgetId, setIsEditingWidget]
	);

	const onDelete = async (id) => {
		const widgetData = pluginData[id];

		if (
			// eslint-disable-next-line no-alert
			!window.confirm(
				// __('Are you sure you want to delete this widget?', 'siteleads')
				sprintf(
					// translators: %s is the widget name
					__(
						'Are you sure you want to delete the widget "%s"?',
						'siteleads'
					),
					_.get(widgetData, 'props.name', '')
				)
			)
		) {
			return;
		}

		const data = new URLSearchParams();
		data.append('action', 'siteleads_delete_widget');
		data.append('security', window.siteLeadsUtils.events_nonce);
		data.append('widget_id', id);

		const res = await fetch(window.siteLeadsUtils.ajax_url, {
			method: 'POST',
			body: data,
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
		})
			.then((res) => {
				if (res.ok) {
					return res.json();
				}
				return null;
			})
			.then((res) => {
				if (!res.success) {
					return null;
				}

				return res.data;
			})
			.catch((err) => {
				console.log(err);
				toast.error('Something went wrong while deleting the widget.');
			});

		if (res) {
			// Remove the widget from the id array and delete its data
			const nextPluginData = _.cloneDeep(pluginData);
			const newWidgetIds =
				ids?.filter?.((widgetId) => widgetId !== id) || [];
			_.set(nextPluginData, 'widgets.props.ids', newWidgetIds);
			_.unset(nextPluginData, id);

			setCurrentWidgetId(null);

			await onChangePluginData(nextPluginData, { withSave: true });

			toast.success('Widget deleted successfully');
		}
	};

	const onDuplicate = useCallback(
		(id) => {
			//#if !PRO
			openProModal(PRO_FEATURES.widgets_add_more);
			//#endif

			//#if PRO
			if (duplicateBusy) {
				return;
			}

			const widgetData = pluginData[id];

			if (
				// eslint-disable-next-line no-alert
				!window.confirm(
					sprintf(
						// translators: %s is the widget name
						__(
							'Are you sure you want to duplicate the widget "%s"?',
							'siteleads'
						),
						widgetData.props.name
					)
				)
			) {
				return;
			}

			setDuplicateBusy(true);
			const clone = _.cloneDeep(widgetData);
			const newName = sprintf(
				// translators: %s is the widget name
				__('%s (copy)', 'siteleads'),
				clone.props.name
			);

			const alreadyExists = ids?.find(
				(widgetId) =>
					_.get(pluginData, `${widgetId}.props.name`) === newName
			);

			if (alreadyExists) {
				toast.error(
					'A copy of this widget already exists with this name'
				);
				setDuplicateBusy(false);
				return;
			}

			_.set(clone, 'props.isEnabled', false);
			_.set(clone, 'props.name', newName);

			const newPluginData = _.cloneDeep(pluginData);
			const newId = `widget-${Date.now()}`;
			newPluginData[newId] = clone;
			_.set(newPluginData, 'widgets.props.ids', [...ids, newId]);

			onChangePluginData(newPluginData, { withSave: true });

			toast.success('Widget copied successfully');
			setTimeout(() => setDuplicateBusy(false), 2000);
			//#endif
		},
		[duplicateBusy, pluginData, ids, onChangePluginData]
	);

	const onToggle = useCallback(
		(id, newValue) => {
			//const newPluginData = _.cloneDeep(pluginData);
			if (isBusy) {
				return;
			}

			setIsBusy(true);

			_.set(pluginData, `${id}.props.isEnabled`, newValue);
			_.set(
				pluginData,
				`${id}.props.publishedAt`,
				new Date().toISOString()
			);

			onChangePluginData(pluginData, { withSave: true }).then(() => {
				setIsBusy(false);
			});
		},
		[isBusy, pluginData, onChangePluginData]
	);

	return (
		<div className="rounded-lg border bg-white overflow-hidden">
			<Table>
				<WidgetTableHeader />

				<TableBody>
					{pluginData &&
						ids?.length > 0 &&
						ids?.map((id, i) => {
							const widget = pluginData[id];
							const creationDate = new Date(
								parseInt(id.split('-')?.[1])
							);

							const name = _.get(widget, 'props.name', '');
							const isEnabled = _.get(
								widget,
								'props.isEnabled',
								false
							);
							const activeChannels = _.get(
								widget,
								'props.activeChannels',
								[]
							);
							const chatbotId = _.get(
								widget,
								'props.channels.aiAgent.chatbotData.id',
								false
							);

							const hasAiAgent = !!chatbotId;

							const remoteName = _.get(
								userStats,
								`chatbotsList`,
								[]
							).find((c) => c.id + '' === chatbotId + '')?.name;

							let agentName = userStats
								? remoteName
								: __('Loading…', 'siteleads');

							if (userStats && !remoteName) {
								agentName = __(
									'Unknown Assistant',
									'siteleads'
								);
							}

							const customIconUrl = _.get(
								widget,
								'props.customIconUrl',
								false
							);
							const widgetIconType = _.get(
								widget,
								'style.descendants.icon.type',
								'send'
							);
							const widgetIconBgColor = _.get(
								widget,
								'style.descendants.icon.background',
								'blue'
							);
							const widgetIconColor = _.get(
								widget,
								'style.descendants.icon.color',
								'#FFF'
							);

							const SingleChannelIcon = () => {
								const channel = activeChannels[0];
								const bgColor = _.get(
									widget,
									`props.channels.${channel}.backgroundColor`
								);
								const customIconUrl = _.get(
									widget,
									`props.channels.${channel}.customIcon.url`
								);

								return (
									<div
										className={
											'inline-flex justify-start rounded-full overflow-hidden &>img:block '
										}
									>
										{customIconUrl && (
											<img
												src={customIconUrl}
												alt=""
												width={40}
												height={40}
												className={
													'rounded-full object-cover aspect-square'
												}
											/>
										)}

										{!customIconUrl && (
											<div
												className="w-10 h-10 flex items-center justify-center"
												style={{
													backgroundColor: bgColor,
												}}
											>
												<Icon
													icon={
														channelIconsByName[
															channel
														]
													}
													size={24}
												/>
											</div>
										)}
									</div>
								);
							};

							const ActionsDropdown = () => {
								return (
									<ButtonGroup>
										<Button
											variant={'outline'}
											onClick={() => onEdit(id)}
											size={'sm'}
										>
											{__('Edit', 'siteleads')}
										</Button>
										<DropdownMenu>
											<DropdownMenuTrigger asChild>
												<Button
													size={'sm'}
													variant={'outline'}
												>
													<EllipsisVertical />
												</Button>
											</DropdownMenuTrigger>

											<DropdownMenuContent>
												<DropdownMenuGroup>
													<DropdownMenuItem
														onClick={() => {
															window.open(
																addQueryArgs(
																	window
																		.siteLeadsUtils
																		.base_url,
																	{
																		'siteleads-live-preview': true,
																		widgetId:
																			id,
																		'sl-preview-rand':
																			Date.now(),
																	}
																),
																'_blank'
															);
														}}
													>
														<Eye />
														{__(
															'Preview',
															'siteleads'
														)}
													</DropdownMenuItem>
													<DropdownMenuItem
														onClick={() =>
															onDuplicate(id)
														}
														disabled={duplicateBusy}
													>
														<Copy />
														{__(
															'Duplicate',
															'siteleads'
														)}
													</DropdownMenuItem>
												</DropdownMenuGroup>
												<DropdownMenuGroup>
													<DropdownMenuSeparator
														className={'mx-0'}
													/>
													<DropdownMenuItem
														className={
															'text-destructive hover:!text-destructive'
														}
														onClick={() =>
															onDelete(id)
														}
													>
														<Trash2
															className={
																'text-destructive'
															}
														/>
														{__(
															'Delete',
															'siteleads'
														)}
													</DropdownMenuItem>
												</DropdownMenuGroup>
											</DropdownMenuContent>
										</DropdownMenu>
									</ButtonGroup>
								);
							};

							const WidgetIcon = () => {
								return (
									<div className={'flex justify-start'}>
										{!customIconUrl && (
											<span
												className="siteleads-widget-svg-wrapper rounded-full"
												style={{
													backgroundColor:
														widgetIconBgColor,
												}}
											>
												<Icon
													icon={
														iconTypeOptions.find(
															(o) =>
																o.value ===
																widgetIconType
														)?.icon
													}
													size={40}
													color={widgetIconColor}
												/>
											</span>
										)}
										{customIconUrl && (
											<img
												src={customIconUrl}
												alt=""
												width={40}
												height={40}
												className={
													'rounded-full object-cover aspect-square'
												}
											/>
										)}
									</div>
								);
							};

							return (
								<TableRow key={id}>
									<TableCell className={'min-w-[74px]'}>
										<div className={'flex items-center'}>
											<Switch
												color={'contrast'}
												checked={isEnabled}
												onCheckedChange={() =>
													onToggle(id, !isEnabled)
												}
												disabled={isBusy}
											/>
										</div>
									</TableCell>
									<TableCell
										className={'h-full py-3 min-w-[140px]'}
									>
										{activeChannels.length > 1 && (
											<WidgetIcon />
										)}
										{activeChannels.length === 1 && (
											<SingleChannelIcon />
										)}
									</TableCell>
									<TableCell className={'truncate w-1/5'}>
										{name}
									</TableCell>
									<TableCell className="w-1/5">
										<div
											className={'flex gap-2.5 flex-wrap'}
										>
											{activeChannels.map((ch) => (
												<Badge
													key={ch}
													variant="secondary"
													className={cn(
														'bg-gray-100 text-gray-700',
														{
															'bg-assistant text-white hover:bg-assistant':
																ch ===
																'aiAgent',
														}
													)}
												>
													{channelsLabelBySlug[ch]}
												</Badge>
											))}
										</div>
									</TableCell>
									<TableCell className={'truncate w-1/5'}>
										{hasAiAgent && (
											<div
												className={
													'flex items-center gap-2.5'
												}
											>
												<div
													className={
														'min-w-6 h-6 grid place-items-center border-[1px] rounded-sm w-max border-[#404040]'
													}
												>
													<Check
														size={14}
														className={
															'text-[#404040]'
														}
													/>
												</div>
												<span
													className={
														'text-xs font-medium'
													}
												>
													{agentName}
												</span>
											</div>
										)}
										{!hasAiAgent && (
											<div
												className={
													'flex items-center gap-2.5'
												}
											>
												<Button
													id={`add-agent-${id}`}
													variant={'icon'}
													className={
														'bg-assistant hover:bg-assistant/80 rounded-sm w-6 h-6'
													}
													size={'sm'}
													onClick={() => {
														setCreateAgentSource(
															`#${id}`
														);
														setIsCreateAgentModalOpen(
															true
														);
														setCurrentWidgetId(id);
													}}
												>
													<Plus
														className={'text-white'}
													/>
												</Button>
												<label
													htmlFor={`add-agent-${id}`}
													className={
														'text-xs font-medium cursor-pointer'
													}
												>
													{__(
														'Add AI Assistant',
														'siteleads'
													)}
												</label>
											</div>
										)}
									</TableCell>
									<TableCell className={'w-1/5'}>
										{new Intl.DateTimeFormat('en-US', {
											year: 'numeric',
											month: '2-digit',
											day: '2-digit',
											hour: '2-digit',
											minute: '2-digit',
											second: '2-digit',
											hour12: false, // Set to true if you want AM/PM
										})
											.format(creationDate)
											.replace(',', ',')}
									</TableCell>
									<TableCell className={'py-3 px-1 w-1/5'}>
										<ActionsDropdown />
									</TableCell>
								</TableRow>
							);
						})}

					{pluginData && ids?.length === 0 && (
						<TableRow>
							<TableCell colSpan={7}>
								<div className={'flex justify-center text-sm'}>
									{__('No widgets to display', 'siteleads')}
								</div>
							</TableCell>
						</TableRow>
					)}
				</TableBody>
			</Table>
		</div>
	);
});

const UsageItem = ({ userStats, label, usageKey, limitKey }) => {
	let usage = userStats?.usage?.[usageKey];
	let limit = userStats?.limits?.[limitKey];

	usage = usage !== undefined ? usage : '-';
	limit = limit !== undefined ? limit : '-';

	if (limit === Infinity || limit < 0) {
		limit = __('Unlimited', 'siteleads');
	}

	return (
		<li className={'m-0'}>
			<span className={'text-primary'}>
				{formatCompact(usage)}/{formatCompact(limit)}
			</span>
			<span className={'text-muted-foreground pl-1'}>{label}</span>
		</li>
	);
};

export default withErrorBoundary(() => {
	const { isReady, widgetIds } = usePluginData();
	const [userStats, setUserStats] = useState(null);

	useEffect(() => {
		async function fetchData() {
			const loggedIn = await loginWithApiKey();

			if (!loggedIn) {
				// fetch the free subscription stats
				const freeLimits = await fetchAIServerAnonymous(
					'api/free-subscription'
				).then((res) => res.json());
				setUserStats({
					limits: {
						...freeLimits,
						widgets: 1,
					},
					isFreeUser: true,
					usage: {
						total_leads: 0,
						total_messages: 0,
						total_chatbots: 0,
						widgets: widgetIds.length,
					},
					chatbotsList: [],
				});
				return;
			}

			const data = await fetchAIServer('api/user-total-stats').then(
				(res) => res.json()
			);

			const {
				limits,
				is_free_user: isFreeUser,
				chatbotsList,
				...usage
			} = data;

			setUserStats({
				limits: {
					...limits,
					widgets: Infinity,
				},
				isFreeUser,
				usage: {
					...usage,
					widgets: widgetIds.length,
				},
				chatbotsList,
			});
		}

		fetchData();
	}, [widgetIds.length]);

	return (
		<div>
			<PageHero title={__('Contact widgets', 'siteleads')}>
				<div className={'flex items-center gap-8'}>
					<span className={'text-primary'}>
						{__('Usage:', 'siteleads')}
					</span>
					<ul
						className={
							'!m-0 flex flex-row items-center list-disc gap-10'
						}
					>
						{
							<UsageItem
								userStats={userStats}
								label={__('Widgets', 'siteleads')}
								usageKey={'widgets'}
								limitKey={'widgets'}
							/>
						}
						{
							<UsageItem
								userStats={userStats}
								label={__('Leads collected', 'siteleads')}
								usageKey={'total_leads'}
								limitKey={'max_leads'}
							/>
						}
						{
							<UsageItem
								userStats={userStats}
								label={__('Messages processed', 'siteleads')}
								usageKey={'total_messages'}
								limitKey={'max_messages'}
							/>
						}
						{
							<UsageItem
								userStats={userStats}
								label={__('AI Assistants', 'siteleads')}
								usageKey={'total_chatbots'}
								limitKey={'max_chatbots'}
							/>
						}
					</ul>
				</div>
			</PageHero>

			<div className={'bg-background px-10 py-7.5 '}>
				{isReady && (
					<>
						<WidgetsTableNew userStats={userStats} />
						<ProCards />
					</>
				)}
				{!isReady && <TableSkeleton />}
			</div>
		</div>
	);
});
