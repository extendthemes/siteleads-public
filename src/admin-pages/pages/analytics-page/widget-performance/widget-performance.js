import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import WidgetPerformanceChart from '@siteleads/admin-pages/pages/analytics-page/widget-performance-chart';
import { useAnalyticsContext } from '@siteleads/admin-pages/pages/analytics-page/inner-pages/context';
import { widgetMetricOptions } from '@siteleads/admin-pages/pages/analytics-page/inner-pages/config';
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from '@siteleads/shadcn-ui/components/ui/card';
import SingleWidgetTable from './single-widget-table';
import { useMemo } from '@wordpress/element';
import { fillDateGaps } from '@siteleads/admin-pages/pages/utils';
import { updateSearchParam } from '@siteleads/utils';
import NoDataPlaceholder from '@siteleads/admin-pages/pages/analytics-page/no-data-placeholder';
import WidgetTableByDevice from '@siteleads/admin-pages/pages/analytics-page/widget-performance/widget-table-by-device';
import SearchableSelect from '@siteleads/shadcn-ui/components/wrapped/searchable-select';

const emptyData = {
	uniqueVisitors: 0,
	uniqueClicks: 0,
	clickRate: 0,
};

const WidgetPerformance = () => {
	const {
		selectedWidgetId,
		setSelectedWidgetId,
		selectedWidgetMetric,
		setSelectedWidgetMetric,
		widgetClicksData,
		selectedWidgetHasData,
		widgetOptions,
		startDate,
		endDate,
	} = useAnalyticsContext();

	const selectedWidgetTableDataByDevice = useMemo(() => {
		const data =
			widgetClicksData?.widgets?.byDevice?.[selectedWidgetId] || null;
		if (!data) {
			return null;
		}
		if (!data?.desktop) {
			data.desktop = emptyData;
		}
		if (!data?.mobile) {
			data.mobile = emptyData;
		}

		return data;
	}, [widgetClicksData, selectedWidgetId]);

	const selectedWidgetTableData = useMemo(() => {
		return widgetClicksData?.widgets?.byChannel?.[selectedWidgetId] || null;
	}, [widgetClicksData, selectedWidgetId]);

	const uniqueVisitors = useMemo(() => {
		if (
			!selectedWidgetTableDataByDevice ||
			selectedWidgetTableDataByDevice?.length === 0
		) {
			return null;
		}

		return (
			(selectedWidgetTableDataByDevice?.desktop?.uniqueVisitors || 0) +
			(selectedWidgetTableDataByDevice?.mobile?.uniqueVisitors || 0)
		);
	}, [selectedWidgetTableDataByDevice]);

	const selectedWidgetChartData = useMemo(() => {
		return (
			fillDateGaps(
				widgetClicksData?.widgets?.daily?.[selectedWidgetId],
				startDate,
				endDate
			) || []
		);
	}, [
		endDate,
		selectedWidgetId,
		startDate,
		widgetClicksData?.widgets?.daily,
	]);

	const selectedWidgetName = useMemo(() => {
		const label = widgetOptions.find(
			(option) => option.value === selectedWidgetId
		)?.label;

		if (label) {
			return `Widget "${label}"`;
		}
		return 'Widget name';
	}, [selectedWidgetId, widgetOptions]);

	return (
		<div>
			<h2 className={'!text-2xl font-bold !mb-5 !mt-0'}>
				Widget Performance
			</h2>

			<div className={'grid grid-cols-2 gap-6'}>
				<SearchableSelect
					label={__('Widget', 'siteleads')}
					value={selectedWidgetId}
					onChange={(value) => {
						updateSearchParam('widgetId', value);
						setSelectedWidgetId(value);
					}}
					options={widgetOptions}
					disableSearch={true}
					canDeselect={false}
				/>

				<SearchableSelect
					label={__('Metric', 'siteleads')}
					value={selectedWidgetMetric ?? 'all'}
					onChange={setSelectedWidgetMetric}
					options={widgetMetricOptions}
					disabled={widgetClicksData && !selectedWidgetHasData}
					disableSearch={true}
					canDeselect={false}
				/>
			</div>

			{selectedWidgetHasData && (
				<div>
					<Card className={'mt-[30px]'}>
						<CardHeader>
							<CardTitle className={'!text-xl'}>
								{__('Widget performance', 'siteleads')}
							</CardTitle>
						</CardHeader>
						<CardContent>
							<div className={' w-full'}>
								{selectedWidgetChartData && (
									<WidgetPerformanceChart
										data={selectedWidgetChartData}
										activeLine={selectedWidgetMetric}
									/>
								)}
							</div>
						</CardContent>
					</Card>

					<div className={'mt-[30px] flex flex-col gap-2'}>
						{selectedWidgetId !== 'all' && (
							<>
								<div className={'flex flex-col gap-2'}>
									<WidgetTableByDevice
										widgetName={selectedWidgetName}
										data={selectedWidgetTableDataByDevice}
									/>

									<div className={'py-2'}></div>

									<SingleWidgetTable
										widgetName={selectedWidgetName}
										data={selectedWidgetTableData}
										uniqueVisitors={uniqueVisitors}
									/>
								</div>
							</>
						)}
					</div>
				</div>
			)}

			{widgetClicksData && !selectedWidgetHasData && (
				<NoDataPlaceholder />
			)}
		</div>
	);
};

export default withErrorBoundary(WidgetPerformance);
