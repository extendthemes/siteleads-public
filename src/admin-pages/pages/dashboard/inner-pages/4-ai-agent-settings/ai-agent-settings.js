import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import AiAgentUpgrade from './ai-agent-upgrade';

/**
 * The AI Assistant tab: its settings in PRO, an upgrade screen in the free plugin.
 */
export default withErrorBoundary(() => {
	let PageComponent;

	PageComponent = AiAgentUpgrade;

	return <PageComponent />;
});
