import { ColorPicker, Button } from '@wordpress/components';
import { useState, useCallback, useEffect, useRef } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { Label } from '@siteleads/shadcn-ui/components/ui/label';
import { Input } from '@siteleads/shadcn-ui/components/ui/input';
import TooltipWrapper from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@siteleads/shadcn-ui/components/ui/popover';

const ColorPickerControl = ({
	value,
	options,
	label,
	name,
	onChange,
	className,
	labelClassName,
	containerClassName,
	buttonClassName,
	allowHexEdit = true,
	allowReset = false,
	onReset = () => {},
	showColorCode = true,
	liveUpdate = false,
	orientation = 'vertical',
	modalClassName = '',
	disabled = false,
	enableAlpha = false,
	tooltip = null,
	...rest
}) => {
	const [showModal, setShowModal] = useState(false);
	const [localColor, setLocalColor] = useState(value);
	const [popoverProps, setPopoverProps] = useState({
		side: 'right',
		align: 'start',
	});
	const triggerRef = useRef(null);

	const onColorChange = (newColor) => {
		setLocalColor(newColor);
		if (liveUpdate) {
			onChange(newColor);
		}
	};

	const computePopoverProps = useCallback(() => {
		if (!triggerRef.current) {
			return;
		}

		const rect = triggerRef.current.getBoundingClientRect();
		const viewportWidth = window.innerWidth;
		const viewportHeight = window.innerHeight;

		const spaceRight = viewportWidth - rect.right;
		const spaceLeft = rect.left;
		const spaceBottom = viewportHeight - rect.bottom;
		const spaceTop = rect.top;

		setPopoverProps({ spaceRight, spaceLeft, spaceBottom, spaceTop });
		return { spaceRight, spaceLeft, spaceBottom, spaceTop };
	}, []);

	useEffect(() => {
		if (showModal) {
			computePopoverProps();
			window.addEventListener('scroll', computePopoverProps, true);
			window.addEventListener('resize', computePopoverProps);
		}
		return () => {
			window.removeEventListener('scroll', computePopoverProps, true);
			window.removeEventListener('resize', computePopoverProps);
		};
	}, [showModal, computePopoverProps]);

	useEffect(() => {
		if (!showModal && value !== localColor) {
			setLocalColor(value);
		}
	}, [localColor, showModal, value]);

	const onApply = useCallback(() => {
		setShowModal(false);
		onChange(localColor);
	}, [localColor, onChange]);

	return (
		<div
			className={cn(
				'siteleads-color-picker-control flex gap-1.5',
				{
					'flex-col': orientation === 'vertical',
					'flex-row items-center': orientation === 'horizontal',
				},
				className
			)}
		>
			{label && (
				<div className={'flex items-end gap-1.5 w-min'}>
					<TooltipWrapper tooltip={tooltip}>
						<Label
							className={cn(
								'!text-sm !text-foreground !font-medium whitespace-nowrap',
								labelClassName,
								{
									'opacity-50 cursor-not-allowed': disabled,
								}
							)}
						>
							{label}
						</Label>
					</TooltipWrapper>
				</div>
			)}

			<div
				className={cn(
					'siteleads-color-picker-control__container',
					containerClassName
				)}
			>
				<Popover open={showModal} onOpenChange={setShowModal}>
					<PopoverTrigger asChild>
						<button
							ref={triggerRef}
							disabled={disabled}
							className={cn(
								'siteleads-color-picker-control__action-button !border-1 bg-white hover:bg-secondary',
								{
									'!rounded-md h-[36px]': showColorCode,
									'!p-2.5 !rounded-lg': !showColorCode,
									'opacity-50 cursor-not-allowed': disabled,
								},
								buttonClassName
							)}
						>
							<div
								className={cn(
									'siteleads-color-picker-control color-wrapper grid place-items-center w-4 h-4 border-1 rounded',
									{
										'!m-0': !showColorCode,
										'm-2.5': showColorCode,
									}
								)}
								style={{
									backgroundColor: value,
								}}
							></div>
							{showColorCode && (
								<span
									className={cn('text-muted-foreground', {
										'uppercase text-foreground': !!value,
									})}
								>
									{value ?? 'Select...'}
								</span>
							)}
						</button>
					</PopoverTrigger>
					<PopoverContent
						className={cn(
							'siteleads-color-picker-control__modal !w-auto !p-3 bg-white z-[99999]',
							modalClassName,
							{
								'-translate-y-[100%]':
									popoverProps.spaceBottom < 330,
								'-translate-x-[100%]':
									popoverProps.spaceRight < 250,
							}
						)}
						side={popoverProps.spaceRight < 250 ? 'left' : 'right'}
						align={popoverProps.spaceBottom < 330 ? 'end' : 'start'}
						sideOffset={5}
						collisionPadding={20}
						//sticky="always"
						updatePositionStrategy="always"
					>
						<ColorPicker
							color={localColor}
							onChange={(newColor) => onColorChange(newColor)}
							defaultValue={value}
							enableAlpha={enableAlpha}
							{...rest}
						/>
						{(allowHexEdit || allowReset) && (
							<div className={'flex gap-5 max-w-[216px] mt-2'}>
								{allowHexEdit && (
									<Input
										value={localColor}
										onChange={(e) => {
											onColorChange(e.target.value);
										}}
										className={
											'flex-1 text-center shadow-none'
										}
									/>
								)}
								{allowReset && (
									<Button
										variant={'ghost'}
										className={'!w-max'}
										onClick={() => {
											const color = onReset();
											if (color) {
												onColorChange(color);
											} else {
												console.error(
													'Reset color not returned.'
												);
											}
										}}
									>
										{__('Reset', 'siteleads')}
									</Button>
								)}
							</div>
						)}

						{!liveUpdate && (
							<div
								className={
									'siteleads-color-picker-control__modal__buttons flex gap-2 justify-end mt-4'
								}
							>
								<Button onClick={() => setShowModal(false)}>
									{__('Cancel', 'siteleads')}
								</Button>
								<Button onClick={onApply} variant={'primary'}>
									{__('Apply', 'siteleads')}
								</Button>
							</div>
						)}
					</PopoverContent>
				</Popover>
			</div>
		</div>
	);
};

export { ColorPickerControl };
