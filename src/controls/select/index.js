import {
	SelectControl as WordpressSelectControl,
	BaseControl,
} from '@wordpress/components';

import { memo } from '@wordpress/element';
import _ from 'lodash';

const SelectControl = memo(({ onChange = _.noop, ...props }) => {
	const { value } = props;

	return (
		<BaseControl>
			<WordpressSelectControl
				{...props}
				// __nextUnconstrainedWidth
				onChange={(newValue) => onChange(newValue)}
				value={value}
				labelPosition={'side'}
			/>
		</BaseControl>
	);
});

export { SelectControl };
