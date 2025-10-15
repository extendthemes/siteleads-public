import _ from 'lodash';
import {
	SelectControl as WpSelectControl,
	Button,
	BaseControl,
} from '@wordpress/components';
import { reset } from '@wordpress/icons';

const SelectControl = ({ value, ...props }) => {
	const { allowReset, onReset = _.noop } = props;

	return (
		<BaseControl
			className={allowReset ? 'siteleads-inline-control-with-reset' : ''}
		>
			<WpSelectControl value={value} {...props} />
			{allowReset && (
				<Button
					isSmall
					icon={reset}
					className={
						'kubio-popover-options-icon kubio-color-indicator-popover-reset-icon kubio-select-control__reset'
					}
					onClick={onReset}
				/>
			)}
		</BaseControl>
	);
};

export { SelectControl };
