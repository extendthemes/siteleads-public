import { __ } from '@wordpress/i18n';
import { channelsLabelBySlug } from '@siteleads/admin-pages/pages/config';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import _ from 'lodash';
import StatCardCarousel from './stat-card-carousel';

export default withErrorBoundary(({ data }) => {
	const channelsData = data?.widgets?.byChannel?.all || {};

	const sortedItems = _(channelsData)
		.keys()
		.filter((key) => !!key)
		.sortBy((key) => -1 * (channelsData[key]?.total || 0))
		.map((key) => ({
			label: channelsLabelBySlug[key] || key,
			value: channelsData[key]?.total || 0,
		}))
		.value();

	return (
		<StatCardCarousel
			title={__('Widget Clicks', 'siteleads')}
			description={__('Total clicks across all widgets', 'siteleads')}
			totalValue={data?.total}
			items={sortedItems}
		/>
	);
});
