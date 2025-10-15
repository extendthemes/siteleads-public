import _ from 'lodash';
import CustomSelectControl from '@site-leads/controls/custom-select-control/custom-select-control';

const PrefixedInput = ({
	name,
	prefixOptions,
	prefixValue,
	textValue,
	onChange = _.noop,
	onChangePrefix = _.noop,
	onChangeText = _.noop,
	prefixProps = {},
	textProps = {},
	type = 'tel',
}) => {
	return (
		<div className="siteleads-prefixed-input-control">
			<CustomSelectControl
				value={prefixValue}
				options={prefixOptions}
				onChange={(newValue) => {
					onChangePrefix(newValue);
					onChange(newValue + textValue);
				}}
				{...prefixProps}
			/>

			<div
				className={'siteleads-prefixed-input-control__separator'}
			></div>

			<input
				className={'siteleads-prefixed-input-control__text'}
				id={`siteleads-${name}-${parseInt(Math.random() * 100000)}`}
				value={textValue}
				type={type}
				name={name}
				autoComplete="tel"
				onChange={(e) => {
					onChangeText(e.target.value);
					onChange(prefixValue + e.target.value);
				}}
				pattern="[0-9]*"
				{...textProps}
			/>
		</div>
	);
};

export { PrefixedInput };
