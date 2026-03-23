import { __ } from '@wordpress/i18n';

const defaultOptions = [{ label: __('All', 'siteleads'), value: 'all' }];

const dateRangeOptions = [
	{ label: __('Today', 'siteleads'), value: 0 },
	{ label: __('Last 7 days', 'siteleads'), value: 7 },
	{ label: __('Last 30 days', 'siteleads'), value: 30 },
	{ label: __('Last 90 days', 'siteleads'), value: 90 },
	{ label: __('Custom range', 'siteleads'), value: 'custom' },
];

const widgetMetricOptions = [
	{ label: __('All', 'siteleads'), value: 'all' },
	{ label: __('Unique Visitors', 'siteleads'), value: 'uniqueVisitors' },
	{ label: __('Unique Clicks', 'siteleads'), value: 'uniqueClicks' },
];

const agentMetricOptions = [
	{ label: __('All', 'siteleads'), value: 'all' },
	// { label: __('Unique Visitors', 'siteleads'), value: 'uniqueVisitors' },
	{ label: __('Conversations', 'siteleads'), value: 'conversations' },
	{ label: __('Messages', 'siteleads'), value: 'messages' },
	{ label: __('Leads', 'siteleads'), value: 'leads' },
];

const DEFAULT_LIMITS = {
	max_messages: 0,
	max_leads: 0,
	max_kb_size: 0,
	max_agents: 0,
	max_files: 0,
	max_links: 0,
	duration: null, // in months
};

export {
	defaultOptions,
	dateRangeOptions,
	widgetMetricOptions,
	agentMetricOptions,
	DEFAULT_LIMITS,
};
