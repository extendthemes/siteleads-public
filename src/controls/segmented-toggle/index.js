import classnames from 'classnames';
import { useState } from '@wordpress/element';

const SegmentedToggleControl = ({
	label,
	value,
	name,
	onChange,
	placeholder = 'Enter text here...',
	className,
	options = [
		{
			label: 'Yes',
			value: 'yes',
		},
		{
			label: 'No',
			value: 'no',
		},
	],
	...rest
}) => {
	const [activeTab, setActiveTab] = useState(value ?? options[0].value);

	const onChangeTab = (newValue) => {
		if (activeTab !== newValue) {
			setActiveTab(newValue);
			onChange(newValue);
		}
	};

	return (
		<div className={classnames('siteleads-segmented-control', className)}>
			<label className="siteleads-label">{label}</label>
			<div className="siteleads-button-group">
				{options?.map((option, index) => (
					<button
						className={classnames({
							'siteleads-button--active':
								activeTab === option.value,
						})}
						onClick={() => onChangeTab(option.value)}
					>
						{option.label}
					</button>
				))}
			</div>
		</div>
	);
};

export { SegmentedToggleControl };
