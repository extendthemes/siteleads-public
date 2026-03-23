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
import { getAgentIds } from '@siteleads/utils';
import { useAnalyticsContext } from '@siteleads/admin-pages/pages/analytics-page/inner-pages/context';
import _ from 'lodash';

export default withErrorBoundary(({ data: tableData, agents }) => {
	const { selectedAgentId } = useAnalyticsContext();
	const agentIds = getAgentIds();

	if (_.isEmpty(tableData)) {
		return <></>;
	}

	const agentsToDisplay = agents.filter((agent) => {
		if (agent.value === 'all') {
			return false;
		}

		if (selectedAgentId === 'all') {
			return true;
		}

		return agent.value === selectedAgentId.toString();
	});

	return (
		<Table className={''}>
			{/*<TableCaption>A list of your recent invoices.</TableCaption>*/}
			<TableHeader className={'bg-gray-100 text-gray-800'}>
				<TableRow>
					<TableHead className="w-[150px] text-gray-800">
						{__('AI Assistants', 'siteleads')}
					</TableHead>

					<TableHead className={'text-gray-800'}>
						{__('Conversations', 'siteleads')}
					</TableHead>
					<TableHead className="text-left text-gray-800">
						{__('Messages', 'siteleads')}
					</TableHead>
					<TableHead className="text-left text-gray-800">
						{__('Leads', 'siteleads')}
					</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{agentsToDisplay.map((agent) => {
					return (
						<TableRow key={agent.value} className={'bg-background'}>
							<TableCell>{agent.label}</TableCell>
							<TableCell>
								{tableData[agent.value]?.totalChats ?? '0'}
							</TableCell>
							<TableCell>
								{tableData[agent.value]?.totalMessages ?? '0'}
							</TableCell>
							<TableCell>
								{tableData[agent.value]?.totalLeads ?? '0'}
							</TableCell>
						</TableRow>
					);
				})}
				{selectedAgentId === 'all' && (
					<TableRow key={'all-agents'} className={'bg-background'}>
						<TableCell className={'!font-bold'}>
							{__('All AI Assistants', 'siteleads')}
						</TableCell>
						<TableCell className={'!font-bold'}>
							{tableData.all.totalChats}
						</TableCell>
						<TableCell className={'!font-bold'}>
							{tableData.all.totalMessages}
						</TableCell>
						<TableCell className={'!font-bold'}>
							{tableData.all.totalLeads}
						</TableCell>
					</TableRow>
				)}

				{!agentIds?.length > 0 && (
					<p className={'p-3 text-center'}>
						{__('No data to show', 'siteleads')}
					</p>
				)}
			</TableBody>
		</Table>
	);
});
