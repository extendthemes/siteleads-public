import { useRoutesContext } from './use-routes-context';
import { memo, useEffect, useState } from '@wordpress/element';
import { PageDataContextWrapper } from '@siteleads/core';
import isEqual from 'react-fast-compare';

const Route = memo(({ path, element, innerPages }) => {
	const { currentPagePath } = useRoutesContext();
	const [pages, setPages] = useState(innerPages || []);

	useEffect(() => {
		if (!isEqual(innerPages, pages)) {
			setPages(innerPages || []);
		}
	}, [innerPages, pages]);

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
