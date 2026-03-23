import {
	createContext,
	memo,
	useContext,
	useMemo,
	useState,
	useEffect,
	useCallback,
} from '@wordpress/element';
import { useDataHelper } from '@siteleads/core';
import { getAgentIds, getSearchParam } from '@siteleads/utils';
import { DEFAULT_LIMITS, defaultOptions } from './config';
import { analyticsEndpointGenerator } from '@siteleads/admin-pages/pages/analytics-page/inner-pages/utils';
import { fetchAIServer } from '@siteleads/admin-pages/pages/utils';
import _ from 'lodash';

const AnalyticsContext = createContext({});

const AnalyticsContextWrapper = memo(({ children }) => {
	const { dataHelper } = useDataHelper();
	const widgetIds = dataHelper.getProp('ids', null);

	const [isLoading, setIsLoading] = useState(false);
	const [startDate, setStartDate] = useState(null);
	const [endDate, setEndDate] = useState(null);
	const [widgetClicksData, setWidgetClicksData] = useState(null);
	const [clickRateData, setClickRateData] = useState(null);
	const [agentsData, setAgentsData] = useState(null);
	const [totalConversations, setTotalConversations] = useState(null);
	const [totalLeads, setTotalLeads] = useState(null);
	const [limits, setLimits] = useState(DEFAULT_LIMITS);
	const [rangeType, setRangeType] = useState(30);

	const [widgetOptions, setWidgetOptions] = useState([]);
	const [agentOptions, setAgentOptions] = useState(defaultOptions);
	const [selectedWidgetId, setSelectedWidgetId] = useState();
	const [selectedWidgetMetric, setSelectedWidgetMetric] = useState('all');
	const [selectedAgentMetric, setSelectedAgentMetric] = useState('all');
	const [selectedAgentId, setSelectedAgentId] = useState('all');

	const agentIds = useMemo(() => getAgentIds(), []);

	useEffect(() => {
		const agentId = getSearchParam('agentId');
		if (agentId) {
			setSelectedAgentId(agentId !== 'all' ? agentId * 1 : 'all');
		}
	}, []);

	const selectedWidgetHasData = useMemo(() => {
		if (!widgetClicksData) {
			return false;
		}

		return (
			widgetClicksData.widgets.ids.length > 0 &&
			(widgetClicksData?.widgets?.ids?.includes(selectedWidgetId) ||
				selectedWidgetId === 'all') &&
			widgetClicksData?.widgets?.byChannel?.[selectedWidgetId]
		);
	}, [widgetClicksData, selectedWidgetId]);

	const fetchWidgetClicks = useCallback(
		async (widgetId = null) => {
			if (!startDate || !endDate) {
				return;
			}

			const data = new URLSearchParams();
			data.append('action', 'siteleads_get_widget_clicks');
			data.append('security', window.siteLeadsUtils.events_nonce);
			data.append('start_date', startDate);
			data.append('end_date', endDate);
			if (widgetId) {
				data.append('widget_id', widgetId);
			}

			const res = await fetch(window.siteLeadsUtils.ajax_url, {
				method: 'POST',
				body: data,
				headers: {
					'Content-Type': 'application/x-www-form-urlencoded',
				},
			})
				.then((res) => {
					if (res.ok) {
						return res.json();
					}
					return null;
				})
				.then((res) => {
					if (!res.success) {
						return null;
					}

					return res.data;
				})
				.catch((err) => {
					console.log(err);
				});

			if (res) {
				setWidgetClicksData(res);
			}
		},
		[startDate, endDate]
	);

	const fetchAgentsData = useCallback(async () => {
		if (!startDate || !endDate) {
			return;
		}

		if (!agentIds.length) {
			return;
		}

		const { data: analyticsData, limits: nextLimits } = await fetchAIServer(
			analyticsEndpointGenerator({ startDate, endDate, agentIds })
		).then((res) => res.json());

		if (!analyticsData || Object.keys(analyticsData).length === 0) {
			return;
		}

		setAgentsData(analyticsData);

		let totalConversations = 0;
		let totalLeads = 0;

		agentIds.forEach((agentId) => {
			totalConversations += analyticsData?.[agentId].totalChats ?? 0;
			totalLeads += analyticsData?.[agentId].totalLeads ?? 0;
		});

		setTotalConversations(totalConversations);
		setTotalLeads(totalLeads);
		setLimits(nextLimits);

		setAgentOptions([
			...defaultOptions,
			...agentIds.map((agentId) => {
				return {
					label:
						analyticsData?.[agentId].chatbotName ||
						`Agent ${agentId}`,
					value: agentId + '', // convert to string
				};
			}),
		]);
	}, [startDate, endDate, agentIds]);

	const loadData = useCallback(async () => {
		setIsLoading(true);
		try {
			await Promise.allSettled([fetchWidgetClicks(), fetchAgentsData()]);
		} catch (err) {
			console.log(err);
		} finally {
			setIsLoading(false);
		}
	}, [fetchWidgetClicks, fetchAgentsData]);

	const onChangeRange = useCallback((value) => {
		setRangeType(value);

		if (value !== 'custom') {
			const today = new Date();

			switch (value) {
				case 0:
					const yesterday = new Date(today);
					yesterday.setDate(today.getDate());
					setStartDate(yesterday.toISOString().split('T')[0]);
					setEndDate(today.toISOString().split('T')[0]);
					break;

				case 7:
					const sevenDaysAgo = new Date();
					sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
					setStartDate(sevenDaysAgo.toISOString().split('T')[0]);
					setEndDate(today.toISOString().split('T')[0]);
					break;

				case 30:
					const thirtyDaysAgo = new Date();
					thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
					setStartDate(thirtyDaysAgo.toISOString().split('T')[0]);
					setEndDate(today.toISOString().split('T')[0]);
					break;
				case 90:
					const ninetyDaysAgo = new Date();
					ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);
					setStartDate(ninetyDaysAgo.toISOString().split('T')[0]);
					setEndDate(today.toISOString().split('T')[0]);
					break;
			}
		}
	}, []);

	useEffect(() => {
		if (_.isEmpty(widgetIds)) {
			return;
		}

		const options = [];

		widgetIds.forEach((widgetId) => {
			if (widgetId === 'all') {
				return;
			}

			const option = {
				label: window.siteLeadsUtils?.widgets?.[widgetId]?.props.name,
				value: widgetId,
			};

			options.push(option);
		});

		const widgetId = getSearchParam('widgetId');
		setWidgetOptions(options);
		setSelectedWidgetId(widgetId ?? options?.[0]?.value);
	}, [widgetIds]);

	useEffect(() => {
		// init range dates
		onChangeRange(rangeType);
	}, [rangeType]);

	useEffect(() => {
		if (rangeType === 'custom' && (!startDate || !endDate)) {
			return;
		}

		loadData();
	}, [startDate, endDate, rangeType, loadData]);

	const contextValue = useMemo(() => {
		return {
			isLoading,
			setIsLoading,
			startDate,
			setStartDate,
			endDate,
			setEndDate,
			clickRateData,
			setClickRateData,
			widgetClicksData,
			setWidgetClicksData,
			agentsData,
			setAgentsData,
			totalConversations,
			setTotalConversations,
			totalLeads,
			setTotalLeads,
			limits,
			setLimits,
			widgetOptions,
			setWidgetOptions,
			agentOptions,
			setAgentOptions,
			selectedWidgetId,
			setSelectedWidgetId,
			selectedWidgetMetric,
			setSelectedWidgetMetric,
			selectedAgentMetric,
			setSelectedAgentMetric,
			selectedAgentId,
			setSelectedAgentId,
			selectedWidgetHasData,
			rangeType,
			widgetIds,
			agentIds,
			onChangeRange,
		};
	}, [
		isLoading,
		setIsLoading,
		startDate,
		setStartDate,
		endDate,
		setEndDate,
		clickRateData,
		setClickRateData,
		widgetClicksData,
		setWidgetClicksData,
		agentsData,
		setAgentsData,
		totalConversations,
		setTotalConversations,
		totalLeads,
		setTotalLeads,
		limits,
		setLimits,
		widgetOptions,
		setWidgetOptions,
		agentOptions,
		setAgentOptions,
		selectedWidgetId,
		setSelectedWidgetId,
		selectedWidgetMetric,
		setSelectedWidgetMetric,
		selectedAgentMetric,
		setSelectedAgentMetric,
		selectedAgentId,
		setSelectedAgentId,
		selectedWidgetHasData,
		rangeType,
		widgetIds,
		agentIds,
		onChangeRange,
	]);

	return (
		<AnalyticsContext.Provider value={contextValue}>
			{children}
		</AnalyticsContext.Provider>
	);
});

const useAnalyticsContext = () => {
	return useContext(AnalyticsContext);
};
export { AnalyticsContextWrapper, useAnalyticsContext };
