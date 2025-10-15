import { useCallback } from '@wordpress/element';
import classnames from 'classnames';

const toggleOptions = [
	{ label: 'B', value: 'bold' },
	{ label: 'I', value: 'italic' },
	{ label: 'U', value: 'underline' },
];

/*
const data = {
	value: 'Hello World',
	format: ['bold'],
}
*/

const InputWithTextFormatControl = ({
	label,
	value: data = {
		value: '',
		format: [],
	},
	name,
	onChange,
	placeholder = 'Enter text here...',
	className,
	//onToggleChange,
	...rest
}) => {
	const onToggle = useCallback(
		(optionValue) => {
			let newValues;

			if (data?.format?.includes(optionValue)) {
				newValues = data.format?.filter(
					(value) => value !== optionValue
				);
			} else {
				newValues = [...(data?.format || []), optionValue];
			}

			onChange({ value: data.value, format: newValues });
		},
		[data.format, onChange]
	);

	const inputClasses = data?.format?.map(
		(format) => `siteleads-${format}-text`
	);

	return (
		<div
			className={classnames(
				'siteleads-input-with-icons-control',
				className
			)}
		>
			<label
				htmlFor="siteleads-text-input"
				className="siteleads-input-with-icons-control__label"
			>
				{label}
			</label>
			<div className="siteleads-input-with-icons-control__input-container">
				<input
					type="text"
					id="siteleads-text-input"
					className={classnames('siteleads-text-input', inputClasses)}
					placeholder={placeholder}
					value={data.value}
					onChange={(e) =>
						onChange({ value: e.target.value, format: data.format })
					}
				/>
				<div className="siteleads-toolbar">
					{toggleOptions.map((option) => (
						<button
							className={classnames(
								'siteleads-icon-button siteleads-bold-icon',
								{
									'--toggle-enabled': data?.format?.includes(
										option.value
									),
								}
							)}
							onClick={() => onToggle(option.value)}
						>
							<span className={`siteleads-${option.value}-text`}>
								{option.label}
							</span>
						</button>
					))}

					{/*<button className="siteleads-icon-button siteleads-emoji-icon">
						<span className="siteleads-emoji-text">
							<Icon icon={EmojiIcon} size={16} />
						</span>
					</button>*/}
				</div>
			</div>
		</div>
	);
};

export { InputWithTextFormatControl };
