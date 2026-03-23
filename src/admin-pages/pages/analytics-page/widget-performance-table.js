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

export default withErrorBoundary(({ data, rates }) => {
	const channels = data ? Object.keys(data) : [];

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

	if (!data) {
		return <></>;
	}

	return (
		<div
			className={'border-2 rounded-lg overflow-hidden empty:border-none'}
		>
			<Table className={''}>
				{/*<TableCaption>A list of your recent invoices.</TableCaption>*/}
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

						{/* Unique Visitors Column */}
						<TableHead
							className={
								'text-gray-800 cursor-pointer hover:bg-gray-200'
							}
							onClick={() => handleSort('uniqueVisitors')}
						>
							<div className="flex items-center gap-1">
								{__('Unique Visitors', 'siteleads')}{' '}
								{getSortIcon('uniqueVisitors', sortConfig)}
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
								{__('Unique Clicks', 'siteleads')}{' '}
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
					{/*Widget info for all channels*/}
					<TableRow key={'all'} className={'bg-background'}>
						<TableCell className="!font-medium">
							{__('Widget name', 'siteleads')}
						</TableCell>
						<TableCell className="!font-medium">
							{data.all?.uniqueImpressions}
						</TableCell>
						<TableCell className="!font-medium">
							{data.all?.uniqueVisitors}
						</TableCell>
						<TableCell className="!font-medium">
							{(
								(data.all?.uniqueVisitors /
									data.all?.uniqueImpressions) *
								100
							).toFixed(0)}
							%
						</TableCell>
					</TableRow>

					{/*Info by each channel:*/}
					{orderBy(
						channels,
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
								<TableCell className="font-medium">
									{channelsLabelBySlug[channel]}
								</TableCell>
								<TableCell>
									{data[channel]?.uniqueVisitors}
								</TableCell>
								<TableCell>
									{data[channel]?.uniqueClicks}
								</TableCell>
								<TableCell>
									{data[channel]?.clickRate}%
								</TableCell>
							</TableRow>
						);
					})}
				</TableBody>
				{/*<TableFooter>
				<TableRow>
					<TableCell colSpan={3}>Total</TableCell>
					<TableCell className="text-right">$2,500.00</TableCell>
				</TableRow>
			</TableFooter>*/}
			</Table>
		</div>
	);
});
