import {
	__experimentalInputControl as WordpressInputControl,
	BaseControl,
} from '@wordpress/components';
import { memo } from '@wordpress/element';
import _ from 'lodash';
import classnames from 'classnames';

const InputControl = memo(
	({ onInput = _.noop, label, inputProps, className, ...props }) => {
		const { error } = inputProps ?? {};

		return (
			<BaseControl>
				<BaseControl.VisualLabel>{label}</BaseControl.VisualLabel>
				<WordpressInputControl
					{...props}
					onInput={(e) => {
						onInput(e.target.value);
					}}
					{...inputProps}
					className={classnames(className, {
						'--has-error': error,
					})}
				/>
			</BaseControl>
		);
	}
);

export { InputControl };
