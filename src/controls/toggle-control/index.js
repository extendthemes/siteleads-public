import { __ } from '@wordpress/i18n';
import classnames from 'classnames';

const defaultStateLabels = {
	active: __('Active', 'siteleads'),
	inactive: __('Inactive', 'siteleads'),
};

const ToggleControl = ({
	label,
	value,
	stateLabels = defaultStateLabels,
	showStateLabel = true,
	onChange,
	orientation = 'vertical',
	labelPosition = 'before',
	...props
}) => {
	return (
		<div
			className={classnames('siteleads-toggle-control', {
				'--horizontal': orientation === 'horizontal',
			})}
		>
			{label && labelPosition === 'before' && (
				<p className={'siteleads-toggle-control__label'}>{label}</p>
			)}

			<div className="siteleads-toggle-control__wrapper">
				{showStateLabel && (
					<span>
						{value ? stateLabels.active : stateLabels.inactive}
					</span>
				)}

				<label className="siteleads_toggle_switch">
					<input
						type="checkbox"
						checked={value}
						onChange={(e) => onChange(e.target.checked)}
					/>
					<span className="siteleads_slider"></span>
				</label>
			</div>

			{label && labelPosition === 'after' && <p>{label}</p>}
		</div>
	);
};

export { ToggleControl };
