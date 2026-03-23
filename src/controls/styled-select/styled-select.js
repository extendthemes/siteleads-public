import { useEffect, useState } from '@wordpress/element';
import { Icon } from '@wordpress/components';
import classnames from 'classnames';
import { ArrowUp } from '@siteleads/icons';
import Select, { components } from 'react-select';
import { __ } from '@wordpress/i18n';

const defaultSelectOptions = [
	{
		label: __('Homepage', 'siteleads'),
		value: 'homepage',
	},
	{
		label: __('Link that contain', 'siteleads'),
		value: 'linkContain',
	},
	{
		label: __('A specific link', 'siteleads'),
		value: 'specificLink',
	},
	{
		label: __('Links starting with', 'siteleads'),
		value: 'linksStartWith',
	},
	{
		label: __('Links ending with', 'siteleads'),
		value: 'linksEndWith',
	},
	{
		label: __('Wordpress Pages', 'siteleads'),
		value: 'wp_pages',
	},
	{
		label: __('Wordpress Posts', 'siteleads'),
		value: 'wp_posts',
	},
	{
		label: __('Wordpress Categories', 'siteleads'),
		value: 'wp_categories',
	},
	{
		label: __('Wordpress Tags', 'siteleads'),
		value: 'wp_tags',
	},
];

const StyledSelect = ({
	label,
	value,
	options = defaultSelectOptions,
	onChange = (value) => {},
	className,
	placeholder = __('Select…', 'siteleads'),
	multiple = false,
	minItems = 0,
}) => {
	const [selectedItem, setSelectedItem] = useState(() => {
		if (multiple) {
			return value?.length
				? options.filter((item) => value.includes(item.value))
				: [];
		}
		return options.find((item) => item.value === value) || null;
	});
	const [isDropdownOpen, setIsDropdownOpen] = useState(false);

	const onItemClick = (newItem) => {
		if (multiple && newItem?.length < minItems) {
			return;
		}
		setSelectedItem(newItem);
		onChange(
			multiple ? newItem?.map((item) => item.value) : newItem?.value
		);
		if (!multiple) {
			toggleDropdown();
		}
	};

	const toggleDropdown = () => {
		setIsDropdownOpen(!isDropdownOpen);
	};

	useEffect(() => {
		if ((!value && !selectedItem) || value === selectedItem?.value) {
			return;
		}

		if (multiple) {
			const items = value?.length
				? options.filter((item) => value.includes(item.value))
				: [];
			setSelectedItem(items);
		} else {
			const item = options.find((item) => item.value === value);
			setSelectedItem(item ?? null);
		}
	}, [value]);

	useEffect(() => {
		const closeDropdown = (event) => {
			if (!event.target.closest('.siteleads-styled-select-control')) {
				setIsDropdownOpen(false);
			}
		};

		document.addEventListener('click', closeDropdown);
		return () => document.removeEventListener('click', closeDropdown);
	}, []);

	// Custom Dropdown Indicator to use your arrow
	const DropdownIndicator = (props) => {
		return (
			<components.DropdownIndicator {...props}>
				<Icon icon={ArrowUp} size={14} />
			</components.DropdownIndicator>
		);
	};

	// Custom styles to merge with your classes
	const customStyles = {
		control: (provided, state) => ({
			...provided,
			minHeight: '40px',
			borderRadius: '4px',
			borderColor: state.isFocused ? '#0070f3' : '#ccc',
			boxShadow: state.isFocused
				? '0 0 0 2px rgba(0,112,243,0.2)'
				: 'none',
		}),
		menu: (provided) => ({
			...provided,
			zIndex: 9999,
		}),
	};

	return (
		<div
			className={classnames('siteleads-styled-select-control', className)}
		>
			{label && (
				<span className="siteleads-styled-select-control__label">
					{label}
				</span>
			)}

			<Select
				options={options}
				value={selectedItem}
				onChange={(item) => onItemClick(item)}
				placeholder={placeholder}
				isSearchable
				components={{ DropdownIndicator }}
				styles={customStyles}
				classNamePrefix="siteleads-styled-select-control"
				isMulti={multiple}
				isClearable={multiple}
			/>
		</div>
	);
};

export { StyledSelect };
