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

const WidgetTableByDevice = ({ widgetName, data }) => {
	const devices = data ? Object.keys(data) : [];

	if (!data) {
		return <></>;
	}

	return (
		<div
			className={'border-2 rounded-lg overflow-hidden empty:border-none'}
		>
			<Table className={''}>
				<TableHeader className={'bg-gray-100 text-gray-800'}>
					<TableRow>
						{/* Device Column */}
						<TableHead className="text-gray-800 cursor-pointer hover:bg-gray-200 transition-colors">
							<div className="flex items-center gap-1">
								{__('Device', 'siteleads')}
							</div>
						</TableHead>

						{/* Unique Visitors Column */}
						<TableHead
							className={
								'text-gray-800 cursor-pointer hover:bg-gray-200'
							}
						>
							<div className="flex items-center gap-1">
								{__('Unique Visitors', 'siteleads')}{' '}
							</div>
						</TableHead>

						{/* Unique Clicks Column */}
						<TableHead
							className={
								'text-gray-800 cursor-pointer hover:bg-gray-200'
							}
						>
							<div className="flex items-center gap-1">
								{__('Clicking Visitors', 'siteleads')}{' '}
							</div>
						</TableHead>

						{/* Click Rate Column */}
						<TableHead className="text-left text-gray-800 cursor-pointer hover:bg-gray-200">
							<div className="flex items-center gap-1">
								{__('Click rate', 'siteleads')}{' '}
							</div>
						</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{/*Widget info for all channels*/}
					{
						<TableRow
							key={'overall'}
							className={'bg-background [&>td:pl-3]'}
						>
							<TableCell className="!font-medium">
								{__('Overall', 'siteleads')}
							</TableCell>
							<TableCell className={'w-1/5 !font-medium'}>
								{data.desktop.uniqueVisitors +
									data.mobile.uniqueVisitors}
							</TableCell>
							<TableCell className={'w-1/5 !font-medium'}>
								{data.desktop.uniqueClicks +
									data.mobile.uniqueClicks}
							</TableCell>
							<TableCell className={'w-1/5 !font-medium'}>
								{(
									((data.desktop.uniqueClicks +
										data.mobile.uniqueClicks) /
										(data.desktop.uniqueVisitors +
											data.mobile.uniqueVisitors)) *
									100
								).toFixed(0)}
								%
							</TableCell>
						</TableRow>
					}

					{/*Info by each channel:*/}
					{devices.map((device) => {
						return (
							<TableRow
								key={device}
								className={'bg-background [&>td:pl-3]'}
							>
								<TableCell className="font-medium capitalize">
									{device}
								</TableCell>
								<TableCell className={'w-1/5'}>
									{data[device].uniqueVisitors}
								</TableCell>
								<TableCell className={'w-1/5'}>
									{data[device].uniqueClicks}
								</TableCell>
								<TableCell className={'w-1/5'}>
									{data[device].clickRate.toFixed(0)}%
								</TableCell>
							</TableRow>
						);
					})}
				</TableBody>
			</Table>
		</div>
	);
};

export default withErrorBoundary(WidgetTableByDevice);
