import classnames from 'classnames';

const RadioIconControl = ({
	value,
	options,
	label,
	name,
	onChange,
	showItemLabel = true,
	size = 60,
	iconColor,
	className,
	disabledValues = [],
	customOptions = () => {
		return <></>;
	},
	disabledOverlay = () => <></>,
}) => {
	const onClickOption = (e, option) => {
		e.stopPropagation();

		if (disabledValues.includes(option.value)) {
			return;
		}

		if (e.target.tagName !== 'INPUT') {
			e.preventDefault();
		}

		if (option?.isCustom) {
			console.log('is custom');
			onChange(option.value);
			if (value === option.value) {
				console.log('Already selected');
			}
		} else {
			if (value === option.value) {
				return;
			}

			onChange(option.value);
		}
	};

	return (
		<div
			className={classnames('siteleads-radio-icon-control', className)}
			role="radiogroup"
			aria-label={label}
		>
			{label && <p>{label}</p>}

			<div
				className="siteleads-radio-icon-control__options"
				/*onKeyDown={(e) => {
					const options = Array.from(e.currentTarget.children);
					const currentIndex = options.findIndex(
						(option) =>
							option.getAttribute('aria-checked') === 'true'
					);

					if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
						e.preventDefault();
						const nextIndex = (currentIndex + 1) % options.length;
						onChange(options[nextIndex].getAttribute('data-value'));
						options[nextIndex].focus();
					}

					if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
						e.preventDefault();
						const prevIndex =
							(currentIndex - 1 + options.length) %
							options.length;
						onChange(options[prevIndex].getAttribute('data-value'));
						options[prevIndex].focus();
					}
				}}*/
			>
				{options.map((option) => {
					const id = `${name}_${option.value}`;

					return (
						<div
							key={option.value}
							className={classnames(
								'siteleads-radio-icon-control__option',
								{
									'siteleads-radio-icon-control__option--disabled':
										disabledValues.includes(option.value),
								}
							)}
							onClick={(e) => onClickOption(e, option)}
							onKeyDown={(e) => {
								if (e.key === 'Enter' || e.key === ' ') {
									e.preventDefault();
									onChange(option.value);
								}
							}}
							role="radio"
							aria-checked={value === option.value}
							tabIndex={value === option.value ? 0 : -1}
							data-value={option.value}
						>
							<label
								htmlFor={id}
								onClick={(e) => onClickOption(e, option)}
							>
								<div
									className={
										'siteleads-radio-icon-control__option__icon'
									}
									style={{
										width: `${size}px`,
										height: `${size}px`,
										color: iconColor,
									}}
								>
									{option?.icon}
								</div>

								{disabledValues.includes(option.value) && (
									<div
										className={
											'siteleads-radio-icon-control__option__disabled-overlay'
										}
									>
										<div
											className={
												'siteleads-radio-icon-control__option__disabled-overlay__content'
											}
										>
											{disabledOverlay()}
										</div>
									</div>
								)}
							</label>

							<div
								className={
									'siteleads-radio-icon-control__option__radio-with-text'
								}
							>
								<span>
									{(showItemLabel || option.onlyLabel) &&
										option.label}
								</span>
								<input
									type="radio"
									id={id}
									name={name}
									value={option.value}
									checked={value && value === option.value}
									onChange={(e) => onClickOption(e, option)}
									style={{
										display: option.onlyLabel
											? 'none'
											: 'block',
									}}
									disabled={disabledValues.includes(
										option.value
									)}
								/>
							</div>
						</div>
					);
				})}

				{customOptions()}
			</div>
		</div>
	);
};

export { RadioIconControl };
