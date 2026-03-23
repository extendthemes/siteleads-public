import { addQueryArgs } from '@wordpress/url';

const analyticsEndpointGenerator = ({ startDate, endDate, agentIds } = {}) => {
	let endpoint = `api/analytics?`;

	let queryArgs = {};

	if (startDate) {
		queryArgs = {
			...queryArgs,
			date_from: startDate.replaceAll('-', '/'),
		};
	}

	if (endDate) {
		queryArgs = {
			...queryArgs,
			date_to: endDate.replaceAll('-', '/'),
		};
	}

	if (agentIds && agentIds.length > 0) {
		queryArgs = {
			...queryArgs,
			ids: agentIds.join(','),
		};
	}

	endpoint = addQueryArgs(endpoint, queryArgs);

	return endpoint;
};

export { analyticsEndpointGenerator };
