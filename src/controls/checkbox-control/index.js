import { CheckboxControl as WpCheckboxControl } from '@wordpress/components';

const CheckboxControl = ({ value, ...props }) => {
	return <WpCheckboxControl checked={value} {...props} />;
};

export { CheckboxControl };
