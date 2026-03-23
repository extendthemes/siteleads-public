import { Area } from 'recharts';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { ChartBase } from './chart-base';

export default withErrorBoundary(({ data, activeLine = 'all' }) => {
	if (!data || data.length === 0) {
		return (
			<div
				className={
					'w-full h-full grid place-items-center border-1 rounded-lg'
				}
			>
				<span className={'text-lg text-gray-600'}>
					No data found for selection
				</span>
			</div>
		);
	}

	return (
		<ChartBase data={data} activeLine={activeLine}>
			<defs>
				<linearGradient id="fillViews" x1="0" y1="0" x2="0" y2="1">
					<stop offset="5%" stopColor="#19D163" stopOpacity={0.8} />
					<stop offset="95%" stopColor="#19D163" stopOpacity={0.1} />
				</linearGradient>
				<linearGradient
					id="fillUniqueVisitors"
					x1="0"
					y1="0"
					x2="0"
					y2="1"
				>
					<stop offset="5%" stopColor="#3F8DFF" stopOpacity={0.8} />
					<stop offset="95%" stopColor="#3F8DFF" stopOpacity={0.1} />
				</linearGradient>
				<linearGradient
					id="fillUniqueClicks"
					x1="0"
					y1="0"
					x2="0"
					y2="1"
				>
					<stop offset="5%" stopColor="#FF6900" stopOpacity={0.8} />
					<stop offset="95%" stopColor="#FF6900" stopOpacity={0.1} />
				</linearGradient>
			</defs>

			{(activeLine === 'all' || activeLine === 'views') && (
				<Area
					type="monotone"
					dataKey="impressions"
					stroke="#19D163"
					fill="url(#fillViews)"
					fillOpacity={0.3}
					strokeWidth={1}
					activeDot={{ r: 8 }}
					name={'Views'}
				/>
			)}

			{(activeLine === 'all' || activeLine === 'uniqueVisitors') && (
				<Area
					type="monotone"
					dataKey="uniqueImpressions"
					stroke="#3F8DFF"
					fill="url(#fillUniqueVisitors)"
					fillOpacity={0.3}
					strokeWidth={1}
					activeDot={{ r: 8 }}
					name={'Unique visitors'}
				/>
			)}

			{(activeLine === 'all' || activeLine === 'uniqueClicks') && (
				<Area
					type="monotone"
					dataKey="uniqueClicks"
					stroke="#FF6900"
					fill="url(#fillUniqueClicks)"
					fillOpacity={0.3}
					strokeWidth={1}
					name={'Unique clicks'}
				/>
			)}
		</ChartBase>
	);
});
