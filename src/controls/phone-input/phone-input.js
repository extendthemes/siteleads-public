import ReactPhoneInput from 'react-phone-input-2';
import { useEffect, useRef, useCallback } from '@wordpress/element';

const PhoneInput = ({ value, onChange, ...restProps }) => {
	const inputRef = useRef(null);

	useEffect(() => {
		if (inputRef.current) {
			inputRef.current.addEventListener('change', (e) => {
				console.log(e);
			});
		}
	}, [inputRef]);

	const onPhoneChangeWrapper = useCallback(
		(props, onChange) => {
			const [value, country, e, formattedValue] = props;

			if (inputRef.current) {
				const flag =
					inputRef.current.nextElementSibling?.querySelector(
						'.selected-flag'
					);

				if (flag) {
					flag.setAttribute('data-dial-code', inputRef.current.value);
				}
			}

			onChange(...props);
		},
		[inputRef]
	);

	return (
		<div className="siteleads-phone-input-control">
			<ReactPhoneInput
				//onChange={phone => console.log(phone)}
				onChange={(...props) =>
					onPhoneChangeWrapper(props, (phone) => console.log(phone))
				}
				enableSearch={true}
				disableSearchIcon={true}
				enableAreaCodes={true}
				inputProps={{ ref: inputRef }}
				{...restProps}
			/>

			{/*<CustomSelectControl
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
			/>*/}
		</div>
	);
};

export { PhoneInput };
