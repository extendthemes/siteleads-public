import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import NumberCard from '@siteleads/admin-pages/pages/my-account-page/number-card';
import { ChartLine, FileText, Globe } from 'lucide-react';
import { __ } from '@wordpress/i18n';

export default withErrorBoundary(() => {
	return (
		<div className={'mt-7.5 '}>
			<h4 className={'!m-0'}>
				{__('Website Scan Metrics', 'siteleads')}
			</h4>
			<p className={'text-muted-foreground !mt-1'}>
				{__(
					'Monitor your website scanning activity and status',
					'siteleads'
				)}
			</p>

			<div className={'flex justify-between gap-7 mt-5 max-w-[1180px]'}>
				<NumberCard
					title={__('Websites', 'siteleads')}
					value={2}
					description={__(
						'Total websites scanned by AI assistants TBD',
						'siteleads'
					)}
					icon={<Globe />}
				/>
				<NumberCard
					title={__('Scanned Pages', 'siteleads')}
					value={47}
					description={__(
						'Total pages processed across all agents TBD',
						'siteleads'
					)}
					icon={<FileText />}
				/>
				<NumberCard
					title={__('Scan Status', 'siteleads')}
					value={156}
					description={__(
						'344 remaining this month TBD',
						'siteleads'
					)}
					icon={<ChartLine />}
				/>
			</div>
		</div>
	);
});
