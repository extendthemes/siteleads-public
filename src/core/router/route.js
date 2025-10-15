import { useRoutesContext } from './use-routes-context';
import { memo } from '@wordpress/element';
import { PageDataContextWrapper } from '@site-leads/core';

const Route = memo(({ path, element, innerPages }) => {
	const { currentPagePath } = useRoutesContext();
	if (path !== currentPagePath) {
		return <></>;
	}
	return (
		<PageDataContextWrapper parentPage={path} pages={innerPages}>
			{element}
		</PageDataContextWrapper>
	);
});
export { Route };
