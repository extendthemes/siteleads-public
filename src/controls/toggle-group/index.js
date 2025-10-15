import {
	__experimentalToggleGroupControl as ToggleGroupControl,
	__experimentalToggleGroupControlOption as ToggleGroupControlOption,
} from '@wordpress/components';

const ToggleGroup = ({ options, ...props }) => {
	return (
		<ToggleGroupControl isBlock {...props}>
			{options.map(({ label, value }) => {
				return (
					<ToggleGroupControlOption
						key={value}
						value={value}
						label={label}
					/>
				);
			})}
		</ToggleGroupControl>
	);
};

export { ToggleGroup };
