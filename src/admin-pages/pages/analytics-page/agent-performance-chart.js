import { Area } from 'recharts';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import NoDataPlaceholder from '@siteleads/admin-pages/pages/analytics-page/no-data-placeholder';
import { ChartBase } from './chart-base';

export default withErrorBoundary(({ data, activeLine = 'all' }) => {
	if (!data || data?.length === 0) {
		return <NoDataPlaceholder />;
	}

	return (
		<ChartBase data={data} activeLine={activeLine}>
			<defs>
				<linearGradient
					id="fillUniqueUsers"
					x1="0"
					y1="0"
					x2="0"
					y2="1"
				>
					<stop offset="5%" stopColor="#19D163" stopOpacity={0.8} />
					<stop offset="95%" stopColor="#19D163" stopOpacity={0.1} />
				</linearGradient>
				<linearGradient
					id="fillConversations"
					x1="0"
					y1="0"
					x2="0"
					y2="1"
				>
					<stop offset="5%" stopColor="#3F8DFF" stopOpacity={0.8} />
					<stop offset="95%" stopColor="#3F8DFF" stopOpacity={0.1} />
				</linearGradient>
				<linearGradient id="fillMessages" x1="0" y1="0" x2="0" y2="1">
					<stop offset="5%" stopColor="#FF6900" stopOpacity={0.8} />
					<stop offset="95%" stopColor="#FF6900" stopOpacity={0.1} />
				</linearGradient>
				<linearGradient id="fillLeads" x1="0" y1="0" x2="0" y2="1">
					<stop offset="5%" stopColor="#FF69B2" stopOpacity={0.8} />
					<stop offset="95%" stopColor="#FF69B2" stopOpacity={0.1} />
				</linearGradient>
			</defs>

			{(activeLine === 'all' || activeLine === 'conversations') && (
				<Area
					type="monotone"
					dataKey={(data) => data?.chats || 0}
					stroke="#3F8DFF"
					fill="url(#fillConversations)"
					fillOpacity={0.2}
					strokeWidth={1}
					activeDot={{ r: 8 }}
					name={'Conversations'}
				/>
			)}

			{(activeLine === 'all' || activeLine === 'messages') && (
				<Area
					type="monotone"
					dataKey={(d) => d?.messages || 0}
					stroke="#FF6900"
					fill="url(#fillMessages)"
					fillOpacity={0.2}
					strokeWidth={1}
					name={'Messages'}
				/>
			)}

			{(activeLine === 'all' || activeLine === 'leads') && (
				<Area
					type="monotone"
					dataKey={(d) => d?.leads || 0}
					stroke="#FF69B2"
					fill="url(#fillLeads)"
					fillOpacity={0.2}
					strokeWidth={1}
					name={'Leads'}
				/>
			)}
		</ChartBase>
	);
});
