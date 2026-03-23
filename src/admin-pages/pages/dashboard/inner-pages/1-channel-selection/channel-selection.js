import { useEffect } from '@wordpress/element';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { usePageData } from '@siteleads/core';
import { getSearchParam, removeSearchParam } from '@siteleads/utils';
import ChooseChannels from './choose-channels';
import CommonTabSettings from '@siteleads/admin-pages/pages/dashboard/components/common-tab-settings';
import { ChannelSelectionContextWrapper } from './context';

export default withErrorBoundary(() => {
	const { setIsCreateAgentModalOpen } = usePageData();

	useEffect(() => {
		let id;
		const createAgent = getSearchParam('createAgent');
		if (createAgent) {
			id = setTimeout(() => {
				setIsCreateAgentModalOpen(true);
				removeSearchParam('createAgent');
			}, 300);
		}

		return () => {
			clearTimeout(id);
		};
	}, []);

	return (
		<ChannelSelectionContextWrapper>
			<div className={'grid gap-5'}>
				<CommonTabSettings />

				<ChooseChannels />
			</div>
		</ChannelSelectionContextWrapper>
	);
});
