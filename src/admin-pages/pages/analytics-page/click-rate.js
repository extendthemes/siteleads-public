import { __ } from '@wordpress/i18n';
import { channelsLabelBySlug } from '@siteleads/admin-pages/pages/config';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import StatCardCarousel from '@siteleads/admin-pages/pages/analytics-page/stat-card-carousel';
import _ from 'lodash';

const ClickRate = ({ data }) => {
	const items = _(data?.rates || {})
		.map((item, slug) => ({
			label: channelsLabelBySlug[slug] || slug,
			value: item.click_rate,
		}))
		.value();

	const formatPercent = (val) => `${val}%`;

	return (
		<div className={'mr-2.5'}>
			<StatCardCarousel
				title={__('Click - Rate', 'siteleads')}
				description={__('Average click-through rate', 'siteleads')}
				totalValue={data ? data?.click_rate + '%' : '-'}
				items={items}
				valueFormatter={formatPercent}
			/>
		</div>
	);
};

export default withErrorBoundary(ClickRate);
