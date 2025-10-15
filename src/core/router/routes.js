import { memo } from '@wordpress/element';
import { RoutesContextWrapper } from './use-routes-context';

const Routes = memo(({ children }) => {
	return <RoutesContextWrapper>{children}</RoutesContextWrapper>;
});

export { Routes };
