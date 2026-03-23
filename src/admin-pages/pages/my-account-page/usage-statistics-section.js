import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import UsageCard from '@siteleads/admin-pages/pages/my-account-page/usage-card';
import { Users, Eye, MessageSquareMore, UserCheck } from 'lucide-react';
import { __ } from '@wordpress/i18n';

export default withErrorBoundary(() => {
	return (
		<div className={'mt-7.5'}>
			<h4 className={'!m-0'}>{__('Usage Statistics', 'siteleads')}</h4>
			<p className={'text-muted-foreground !mt-1'}>
				{__(
					'Track your current usage across all features',
					'siteleads'
				)}
			</p>

			<div className={'grid grid-cols-4 gap-5 mt-5 w-max'}>
				<UsageCard
					title={__('AI Assistants', 'siteleads')}
					value={3}
					max={5}
					description={__('1 remaining TBD', 'siteleads')}
					icon={<Users size={16} />}
				/>
				<UsageCard
					title={__('Widget Impressions', 'siteleads')}
					value={847}
					max={1000}
					description={__(
						'153 remaining this month TBD',
						'siteleads'
					)}
					icon={<Eye size={16} />}
				/>
				<UsageCard
					title={__('Messages', 'siteleads')}
					value={156}
					max={500}
					description={__(
						'344 remaining this month TBD',
						'siteleads'
					)}
					icon={<MessageSquareMore size={16} />}
				/>
				<UsageCard
					title={__('Lead Captured', 'siteleads')}
					value={23}
					max={100}
					description={__('77 remaining this month TBD', 'siteleads')}
					icon={<UserCheck size={16} />}
				/>
			</div>
		</div>
	);
});
