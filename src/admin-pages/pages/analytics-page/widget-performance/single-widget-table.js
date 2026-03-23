import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@siteleads/shadcn-ui/components/ui/table.jsx';
import { channelsLabelBySlug } from '@siteleads/admin-pages/pages/config';
import { orderBy } from 'lodash';
import { useState } from '@wordpress/element';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import { useAnalyticsContext } from '@siteleads/admin-pages/pages/analytics-page/inner-pages/context';
import { usePluginData } from '@siteleads/core';
import _ from 'lodash';

const SingleWidgetTable = ({ widgetName, data, uniqueVisitors }) => {
	const { pluginData } = usePluginData();
	const { selectedWidgetId } = useAnalyticsContext();
	const channels = data ? Object.keys(data).filter((ch) => ch !== 'all') : []; // includes 'all' channel
	const activeChannels = _.get(
		pluginData,
		`${selectedWidgetId}.props.activeChannels`,
		[]
	);

	const singleChannelSlug =
		activeChannels.length === 1 ? activeChannels[0] : null;

	const [sortConfig, setSortConfig] = useState({
		key: 'clickRate',
		direction: 'desc',
	});

	const handleSort = (key) => {
		setSortConfig((prev) => ({
			key,
			direction:
				prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc',
		}));
	};

	const getSortIcon = (columnKey, config) => {
		if (config.key !== columnKey) {
			return <ChevronsUpDown className="ml-1 h-3 w-3 opacity-50" />;
		}
		return config.direction === 'asc' ? (
			<ChevronUp className="ml-1 h-3 w-3" />
		) : (
			<ChevronDown className="ml-1 h-3 w-3" />
		);
	};

	if (!data || !uniqueVisitors) {
		return <></>;
	}

	return (
		<div
			className={'border-2 rounded-lg overflow-hidden empty:border-none'}
		>
			<Table className={''}>
				<TableHeader className={'bg-gray-100 text-gray-800'}>
					<TableRow>
						{/* Channel Column */}
						<TableHead
							className="text-gray-800 cursor-pointer hover:bg-gray-200 transition-colors"
							onClick={() => handleSort('channel')}
						>
							<div className="flex items-center gap-1">
								{__('Channel', 'siteleads')}{' '}
								{getSortIcon('channel', sortConfig)}
							</div>
						</TableHead>

						{/* Unique Clicks Column */}
						<TableHead
							className={
								'text-gray-800 cursor-pointer hover:bg-gray-200'
							}
							onClick={() => handleSort('uniqueClicks')}
						>
							<div className="flex items-center gap-1">
								{__('Interactions', 'siteleads')}{' '}
								{getSortIcon('uniqueClicks', sortConfig)}
							</div>
						</TableHead>

						{/* Click Rate Column */}
						<TableHead
							className="text-left text-gray-800 cursor-pointer hover:bg-gray-200"
							onClick={() => handleSort('clickRate')}
						>
							<div className="flex items-center gap-1">
								{__('Click rate', 'siteleads')}{' '}
								{getSortIcon('clickRate', sortConfig)}
							</div>
						</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{/*Info by each channel:*/}
					{orderBy(
						activeChannels,
						(channel) => {
							if (sortConfig.key === 'channel') {
								return channelsLabelBySlug[channel];
							}
							return data[channel]?.[sortConfig.key] || 0;
						},
						[sortConfig.direction]
					).map((channel) => {
						if (channel === 'all') {
							return null;
						}

						return (
							<TableRow
								key={channel}
								className={'bg-background [&>td:pl-3]'}
							>
								<TableCell>
									{channelsLabelBySlug[channel]}
								</TableCell>
								<TableCell className="w-1/5">
									{data[channel]?.uniqueClicks ?? 0}
								</TableCell>
								<TableCell className="w-1/5">
									{(
										((data[channel]?.uniqueClicks ?? 0) /
											uniqueVisitors) *
										100
									).toFixed(0)}
									%
								</TableCell>
							</TableRow>
						);
					})}
				</TableBody>
			</Table>
		</div>
	);
};

export default withErrorBoundary(SingleWidgetTable);
