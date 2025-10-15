const BarToggleControl = ({ value, options, label, name, onChange }) => {
	return (
		<div className="siteleads-bar-toggle-control">
			{label && <p>{label}</p>}

			<div className="siteleads-bar-toggle-control__options">
				{options.map((option) => {
					const id = `${name}_${option.value}`;

					return (
						<div
							className={'siteleads-bar-toggle-control__option'}
							onClick={() => onChange(option.value)}
						>
							<input
								type="radio"
								id={id}
								name={name}
								value={option.value}
								checked={value && value === option.value}
							/>
							<label htmlFor={id}>{option.label}</label>
						</div>
					);
				})}
			</div>
		</div>
	);
};

export { BarToggleControl };
