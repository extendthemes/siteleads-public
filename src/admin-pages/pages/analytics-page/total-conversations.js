import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import StatCardCarousel from '@siteleads/admin-pages/pages/analytics-page/stat-card-carousel';
import _ from 'lodash';
import { getAgentsById } from '@siteleads/utils';

const agentsById = getAgentsById();

const TotalConversations = ({ data }) => {
	const { all, ...agentsStatsById } = data || {};

	const items = _(Object.keys(agentsStatsById) || {})
		.map((id) => {
			return {
				label: agentsById[id]?.name || id,
				value: agentsStatsById[id]?.totalChats || 0,
			};
		})
		.value();

	return (
		<div className={'ml-2.5'}>
			<StatCardCarousel
				dCarousel
				title={'Total conversations'}
				description={
					'Number of conversation initiated through all AI Assistant'
				}
				totalValue={all?.totalChats}
				items={items}
			/>
		</div>
	);
};

export default withErrorBoundary(TotalConversations);
