import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import CreateEditWidgetWithTabs from './create-edit-widget-with-tabs/create-edit-widget-with-tabs';

const DashboardPage = () => {
	return <CreateEditWidgetWithTabs />;
};

export default withErrorBoundary(DashboardPage);
