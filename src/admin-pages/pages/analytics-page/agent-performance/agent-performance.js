import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { agentMetricOptions } from '@siteleads/admin-pages/pages/analytics-page/inner-pages/config';
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from '@siteleads/shadcn-ui/components/ui/card';
import AgentPerformanceChart from '@siteleads/admin-pages/pages/analytics-page/agent-performance-chart';
import AgentPerformanceTable from '@siteleads/admin-pages/pages/analytics-page/agent-performance-table';
import { useAnalyticsContext } from '@siteleads/admin-pages/pages/analytics-page/inner-pages/context';
import { useMemo } from '@wordpress/element';
import { fillDateGaps } from '@siteleads/admin-pages/pages/utils';
import _ from 'lodash';
import { updateSearchParam } from '@siteleads/utils';
import NoDataPlaceholder from '@siteleads/admin-pages/pages/analytics-page/no-data-placeholder';
import SearchableSelect from '@siteleads/shadcn-ui/components/wrapped/searchable-select';

const AgentPerformance = () => {
	const {
		selectedAgentId,
		setSelectedAgentId,
		agentOptions,
		selectedAgentMetric,
		setSelectedAgentMetric,
		agentsData,
		widgetClicksData,
		agentIds,
		isLoading,
		startDate,
		endDate,
	} = useAnalyticsContext();

	const selectedAgentChartData = useMemo(() => {
		if (!agentsData) {
			return [];
		}

		const agentsDataByAgent = agentsData?.[selectedAgentId]?.chart;
		let join = agentsDataByAgent;
		join = _.orderBy(join, ['date'], ['asc']);

		const dates = fillDateGaps(join, startDate, endDate).map((item) => {
			return _.omit(item, ['uniqueUsers']);
		});

		return dates;
	}, [agentsData, endDate, selectedAgentId, startDate]);

	const agentTableData = useMemo(() => {
		if (!agentsData || !widgetClicksData) {
			return {};
		}

		const ids = [...agentIds, 'all'];

		const data = {};
		ids.forEach((id) => {
			const { chart, uniqueUsers, ...rest } = agentsData[id] || {};
			data[id] = { ...rest };
		});

		return data;
	}, [agentsData, widgetClicksData, agentIds]);

	const hasData = useMemo(() => {
		if (!agentsData || !agentsData[selectedAgentId]) {
			return false;
		}

		const keys = Object.keys(agentsData[selectedAgentId]);

		return keys.some((key) => {
			return parseInt(agentsData[selectedAgentId][key]) > 0;
		});
	}, [agentsData, selectedAgentId]);

	return (
		<div>
			<h2 className={'!text-2xl font-bold !mb-5 !mt-0'}>
				{__('AI Assistant performance', 'siteleads')}
			</h2>
			<div className={'grid grid-cols-2 gap-6'}>
				<SearchableSelect
					label={__('AI Assistant name', 'siteleads')}
					value={selectedAgentId}
					onChange={(value) => {
						updateSearchParam('agentId', value);
						setSelectedAgentId(value + '');
					}}
					options={agentOptions}
					disableSearch={true}
					canDeselect={false}
				/>

				<SearchableSelect
					label={__('Metric', 'siteleads')}
					value={selectedAgentMetric ?? 'all'}
					onChange={setSelectedAgentMetric}
					options={agentMetricOptions}
					disabled={!hasData}
					disableSearch={true}
					canDeselect={false}
				/>
			</div>
			{!isLoading && (
				<>
					{hasData && (
						<Card className={'mt-[30px]'}>
							<CardHeader>
								<CardTitle className={'!text-xl'}>
									{__(
										'AI Assistant performance',
										'siteleads'
									)}
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className={' w-full'}>
									<AgentPerformanceChart
										data={selectedAgentChartData}
										activeLine={selectedAgentMetric}
									/>
								</div>
							</CardContent>
						</Card>
					)}
					{!hasData && <NoDataPlaceholder />}

					{hasData && (
						<div
							className={
								'mt-7.5 border-2 rounded-lg overflow-hidden empty:border-none'
							}
						>
							<AgentPerformanceTable
								data={agentTableData || null}
								agents={agentOptions}
							/>
						</div>
					)}
				</>
			)}
		</div>
	);
};

export default withErrorBoundary(AgentPerformance);
