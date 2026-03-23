import {
	AreaChart,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	Legend,
	ResponsiveContainer,
} from 'recharts';

export const ChartBase = ({ children, data, activeLine = 'all' }) => {
	return (
		<div className="h-[250px]">
			<ResponsiveContainer width="100%" height="100%">
				<AreaChart
					width={500}
					height={300}
					data={data}
					margin={{
						top: 5,
						right: 30,
						left: -20,
						bottom: 5,
					}}
				>
					<CartesianGrid strokeDasharray="3 3" />
					<XAxis
						dataKey="date"
						interval={
							// set max 20 items based on data length
							data.length > 10 ? Math.ceil(data.length / 10) : 0
						}
						preserveStartEnd={true}
					/>
					<YAxis allowDecimals={false} />
					<Tooltip />
					<Legend />

					{children}
				</AreaChart>
			</ResponsiveContainer>
		</div>
	);
};
