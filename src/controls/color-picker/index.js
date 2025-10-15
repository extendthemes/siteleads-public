import { ColorPicker, Button, Icon, BaseControl } from '@wordpress/components';
import { useState, useCallback, useEffect, useRef } from '@wordpress/element';
import { ColorPickerIcon } from '@site-leads/icons';

const ColorPickerControl = ({
	value,
	options,
	label,
	name,
	onChange,
	showColorCode = true,
	liveUpdate = false,
	...rest
}) => {
	const [showModal, setShowModal] = useState(false);
	const [localColor, setLocalColor] = useState(value);
	const [modalPosition, setModalPosition] = useState({});
	const modalRef = useRef(null);
	const buttonRef = useRef(null);

	useEffect(() => {
		const handleEscKey = (e) => {
			if (e.key === 'Escape' && showModal) {
				setShowModal(false);
			}
		};

		const handleClickOutside = (e) => {
			if (
				modalRef.current &&
				!modalRef.current.contains(e.target) &&
				showModal
			) {
				setShowModal(false);
			}
		};

		const handleScroll = () => {
			if (showModal && buttonRef.current) {
				const buttonRect = buttonRef.current.getBoundingClientRect();
				setModalPosition({ x: buttonRect.x + 5, y: buttonRect.y + 5 });
			}
		};

		document.addEventListener('keydown', handleEscKey);
		document.addEventListener('mousedown', handleClickOutside);
		document.addEventListener('scroll', handleScroll, true);

		return () => {
			document.removeEventListener('keydown', handleEscKey);
			document.removeEventListener('mousedown', handleClickOutside);
			document.removeEventListener('scroll', handleScroll, true);
		};
	}, [showModal]);

	useEffect(() => {
		if (liveUpdate) {
			onChange(localColor);
		}
	}, [localColor]);

	const onApply = useCallback(() => {
		setShowModal(false);
		onChange(localColor);
	}, [localColor, onChange]);

	const onClick = useCallback(
		(e) => {
			e.preventDefault();

			const { x, y } = buttonRef?.current.getBoundingClientRect();
			setModalPosition({ x: x + 5, y: y + 5 });
			setShowModal((state) => !state);
		},
		[buttonRef]
	);

	return (
		<div className="siteleads-color-picker-control">
			<BaseControl label={label} id={name}>
				<div className="siteleads-color-picker-control__container">
					<button
						onClick={onClick}
						className="siteleads-color-picker-control__action-button"
						ref={buttonRef}
					>
						<div
							className={
								'siteleads-color-picker-control color-wrapper'
							}
							style={{
								backgroundColor: value,
							}}
						>
							{!showColorCode && (
								<Icon icon={ColorPickerIcon} size={18} />
							)}
						</div>
						{showColorCode && <span>{value}</span>}
					</button>

					{showModal && (
						<div
							ref={modalRef}
							className={`siteleads-color-picker-control__modal ${
								showModal && '--is-open'
							}`}
							style={{
								left: modalPosition.x,
								top: modalPosition.y,
								translate: `15px calc(${
									modalPosition.y > 380 ? -100 : 0
								}% + 15px)`,
							}}
						>
							<ColorPicker
								color={localColor}
								onChange={(newColor) => setLocalColor(newColor)}
								defaultValue={value}
								enableAlpha={true}
								{...rest}
							/>
							{!liveUpdate && (
								<div
									className={
										'siteleads-color-picker-control__modal__buttons'
									}
								>
									<Button onClick={() => setShowModal(false)}>
										Cancel
									</Button>
									<Button
										onClick={onApply}
										variant={'primary'}
									>
										Apply
									</Button>
								</div>
							)}
						</div>
					)}
				</div>
			</BaseControl>
		</div>
	);
};

export { ColorPickerControl };
