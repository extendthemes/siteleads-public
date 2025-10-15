import { BaseControl } from '@wordpress/components';
import classnames from 'classnames';
const SeparatorHorizontalLine = ({ className }) => {
	return (
		<BaseControl>
			<div
				className={classnames('siteleads-separator-line', className)}
			/>
		</BaseControl>
	);
};

export { SeparatorHorizontalLine };
export default SeparatorHorizontalLine;
