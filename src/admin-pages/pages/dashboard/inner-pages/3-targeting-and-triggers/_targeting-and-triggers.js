import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import CommonTabSettings from '@siteleads/admin-pages/pages/dashboard/components/common-tab-settings';
import SectionWidgetTriggers from './section-widget-triggers';
import SectionPageTargeting from './section-page-targeting';
import SectionDateScheduling from './section-date-scheduling';
import SectionDayScheduling from './section-day-scheduling';
import SectionTrafficSources from './section-traffic-sources';
import SectionGeographicTargeting from './section-geographic-targeting';
import { TargetingAndTriggersContextWrapper } from './context';

export default withErrorBoundary(() => {
	return (
		<TargetingAndTriggersContextWrapper>
			<div className={'grid gap-5'}>
				<CommonTabSettings />

				<SectionWidgetTriggers />

				<SectionPageTargeting />

				<SectionDateScheduling />

				<SectionDayScheduling />

				<SectionTrafficSources />

				<SectionGeographicTargeting />
			</div>
		</TargetingAndTriggersContextWrapper>
	);
});
