import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import StatCardCarousel from '@siteleads/admin-pages/pages/analytics-page/stat-card-carousel';
import _ from 'lodash';
import { getAgentsById } from '@siteleads/utils';

const agentsById = getAgentsById();

const LeadsGenerated = ({ data }) => {
	const { all, limits, ...agentsStatsById } = data || {};

	const items = _(Object.keys(agentsStatsById) || {})
		.map((id) => {
			return {
				label: agentsById[id]?.name || id,
				value: agentsStatsById[id]?.totalLeads || 0,
				id,
			};
		})
		.value();

	const formatLabel = (value, item) => {
		return `${value}/${limits.max_leads}`;
	};

	return (
		<div className={'ml-2.5'}>
			<StatCardCarousel
				title={'Leads Generated'}
				description={'Total leads captures through all AI assistants'}
				totalValue={
					all ? `${all?.totalLeads}/${limits.max_leads} Leads` : '-'
				}
				items={items}
				valueFormatter={formatLabel}
			/>
		</div>
	);
};

export default withErrorBoundary(LeadsGenerated);
