import { useState, useRef, useEffect } from '@wordpress/element';
import classnames from 'classnames';

const countries = [
	{
		label: 'US',
		value: '+1',
		flagUrl:
			'http://purecatamphetamine.github.io/country-flag-icons/3x2/US.svg',
	},
	{
		label: 'GB',
		value: '+44',
		flagUrl:
			'http://purecatamphetamine.github.io/country-flag-icons/3x2/GB.svg',
	},
];

// TODO: maybe replace with react-phone-input-2
export default function CustomSelectControl({
	value,
	options = countries,
	onChange,
}) {
	const [isOpen, setIsOpen] = useState(false);
	const [selectedCountry, setSelectedCountry] = useState({});

	useEffect(() => {
		const defaultValue = options.find((option) => option.value === value);

		if (defaultValue) {
			setSelectedCountry(defaultValue);
		}
	}, [value]);

	const dropdownRef = useRef(null);

	const handleSelectCountry = (country) => {
		setSelectedCountry(country);
		setIsOpen(false);
		onChange(country.value);
	};

	useEffect(() => {
		function handleClickOutside(event) {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target)
			) {
				setIsOpen(false);
			}
		}

		function handleKeyDown(event) {
			if (!isOpen) {
				return;
			}

			const key = event.key.toLowerCase();
			const matchingOption = options.find(
				(option) =>
					option.label.toLowerCase().startsWith(key) ||
					option.value.toLowerCase().startsWith(key) ||
					option.value.toLowerCase().includes(`+${key}`)
			);

			if (matchingOption) {
				const matchingElement = document.querySelector(
					`[data-value="${matchingOption.value}"]`
				);
				matchingElement?.scrollIntoView({ block: 'nearest' });
			}
		}

		document.addEventListener('mousedown', handleClickOutside);
		document.addEventListener('keydown', handleKeyDown);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [dropdownRef, isOpen, options]);

	useEffect(() => {
		if (isOpen && selectedCountry.value) {
			const selectedElement = document.querySelector(
				`[data-value="${selectedCountry.value}"]`
			);
			console.log('Scroll useEffect');
			selectedElement?.scrollIntoView({ block: 'nearest' });
		}
	}, [isOpen, selectedCountry.value]);

	return (
		<div className="siteleads-custom-select-control" ref={dropdownRef}>
			<div
				className="siteleads-custom-select-control__dropdown-toggle"
				onClick={() => setIsOpen(!isOpen)}
			>
				<img
					src={`http://purecatamphetamine.github.io/country-flag-icons/3x2/${selectedCountry.label}.svg`}
					alt={`${selectedCountry.label} flag`}
				/>

				<span className="siteleads-custom-select-control__select-label">
					{selectedCountry.value}
				</span>
			</div>

			{isOpen && (
				<ul className="siteleads-custom-select-control__dropdown">
					{options.map((country) => (
						<li
							key={country.label}
							data-value={country.value}
							className={classnames(
								'siteleads-custom-select-control__dropdown-item',
								{
									'--selected':
										selectedCountry.label === country.label,
								}
							)}
							onClick={() => handleSelectCountry(country)}
						>
							<img
								src={`http://purecatamphetamine.github.io/country-flag-icons/3x2/${country.label}.svg`}
								alt={`${country.label} flag`}
							/>
							<span className="siteleads-custom-select-control__dropdown-item__label">
								{`${country.label} ${country.value}`}
							</span>
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
