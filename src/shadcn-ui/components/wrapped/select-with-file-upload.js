import { __ } from '@wordpress/i18n';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectSeparator,
	SelectTrigger,
	SelectValue,
} from '@siteleads/shadcn-ui/components/ui/select.jsx';
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from '@siteleads/shadcn-ui/components/ui/dialog.jsx';
import { useEffect, useState } from '@wordpress/element';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { Label } from '@siteleads/shadcn-ui/components/ui/label';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import { AlertCircle, Eye, SquarePen, Upload, X } from 'lucide-react';
import TooltipWrapper from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';

/* global wp */
export default function SelectWithFileUpload({
	label,
	value,
	options = [],
	onChange,
	className,
	triggerClassName,
	disabled = false,
	placeholder = 'Select...',
	isGhost = false,
	beforeChange = () => {},
	afterChange = () => {},
	disabledOptions = [],
	allowReset = false,
	orientation = 'vertical',
	defaultValue = '',
	suffix = null,
	// File upload specific props
	uploadedFileUrl = null,
	uploadedFileName = null,
	onFileUpload = () => {},
	onFileReset = () => {},
	allowedMimeTypes = [
		'image/png',
		'image/jpeg',
		'image/jpg',
		'image/svg+xml',
	],
	fileUploadValue = 'custom',
	fileUploadLabel = 'Upload your own icon',
	fileUploadIcon = <Upload />,
	tooltip = null,
	...restProps
}) {
	const [theValue, setTheValue] = useState(value);
	const [previousValue, setPreviousValue] = useState(value);
	const [imageValidationError, setImageValidationError] = useState(false);
	const [isModalOpen, setIsModalOpen] = useState(false);

	useEffect(() => {
		if (theValue !== value) {
			setTheValue(value);
		}
	}, [value, theValue]);

	const handleFileSelection = () => {
		const mediaFrame = wp.media({
			title: __('Upload File', 'siteleads'),
			button: { text: 'Select' },
			library: {
				type: 'image',
			},
			multiple: false,
		});

		// Enable filters in the media library (uploaded, mine, etc.)
		mediaFrame.states.get('library').set('filterable', 'uploaded');

		mediaFrame.on('select', () => {
			const attachment = mediaFrame
				.state()
				.get('selection')
				.first()
				.toJSON();

			// Validate mime type
			const isValidMimeType = allowedMimeTypes.includes(attachment.mime);

			if (!isValidMimeType) {
				setImageValidationError(true);
				return;
			}

			// Valid file - set it
			setImageValidationError(false);
			onFileUpload({
				url: attachment.url,
				filename: attachment.filename,
				mime: attachment.mime,
			});

			// Set value to file upload option
			setTheValue(fileUploadValue);
			onChange(fileUploadValue);
		});

		mediaFrame.on('close', () => {
			if (!uploadedFileUrl) {
				setTheValue(previousValue);
				onChange(previousValue);
			}
		});

		mediaFrame.open();
	};

	const handleResetFile = () => {
		setImageValidationError(false);
		onFileReset();

		// Set to first available option (excluding the file upload option)
		if (options.length > 0) {
			const firstOption = options[0].value;
			setTheValue(firstOption);
			onChange(firstOption);
		}
	};

	const handleViewFile = () => {
		if (uploadedFileUrl) {
			setIsModalOpen(true);
		}
	};

	const handleBeforeChange = (oldVal, newVal) => {
		// Store the previous value before switching to custom
		if (oldVal !== fileUploadValue) {
			setPreviousValue(oldVal);
		}

		// If selecting the file upload option
		if (newVal === fileUploadValue) {
			// If no file is uploaded yet, trigger file selection
			if (!uploadedFileUrl) {
				handleFileSelection();
			}
			// If file already exists, just select it (no action needed)
		}

		beforeChange(oldVal, newVal);
	};

	const onChangeValue = (newValue) => {
		handleBeforeChange(theValue, newValue);
		if (isGhost) {
			setTheValue(null);
		} else {
			setTheValue(newValue);
		}
		onChange(newValue);
		afterChange(newValue);
	};

	// Generate dynamic label for file upload option
	const getFileUploadLabel = () => {
		if (!uploadedFileName && !imageValidationError) {
			return fileUploadLabel;
		}

		if (imageValidationError) {
			return (
				<span className="flex items-center gap-1 text-red-600">
					<AlertCircle className="w-4 h-4" />
					Invalid file type
				</span>
			);
		}

		return fileUploadLabel;
	};

	// Build final options list with file upload option
	const allOptions = [
		...options,
		{
			value: fileUploadValue,
			label: getFileUploadLabel(),
			icon: fileUploadIcon,
		},
	];

	return (
		<div
			className={cn(
				'flex !gap-1.5 w-full',
				{
					'items-center': orientation === 'horizontal',
					'flex-col': orientation === 'vertical',
				},
				className
			)}
		>
			{label && (
				<Label
					className={
						'!text-sm !font-medium !text-foreground text-left'
					}
				>
					{label}
				</Label>
			)}

			{/* Show file controls when file is uploaded, outside of select */}
			{uploadedFileName && theValue === fileUploadValue ? (
				<div className="flex items-center gap-2 px-2 py-1 border rounded-md bg-background">
					<div className="flex-1 truncate text-sm">
						{uploadedFileName}
					</div>
					<div className="flex gap-1">
						<Button
							variant="ghost"
							size="xs"
							onClick={handleViewFile}
							disabled={!uploadedFileUrl}
							title="View file"
						>
							<Eye className="text-muted-foreground" size={18} />
						</Button>
						<Button
							variant="ghost"
							size="xs"
							onClick={handleFileSelection}
							title="Change file"
						>
							<SquarePen
								className="text-muted-foreground"
								size={18}
							/>
						</Button>
						<Button
							variant="ghost"
							size="xs"
							onClick={handleResetFile}
							title="Remove file"
						>
							<X className="text-muted-foreground" size={18} />
						</Button>
					</div>
				</div>
			) : (
				<Select
					value={theValue}
					onValueChange={onChangeValue}
					disabled={disabled}
					defaultValue={defaultValue}
					{...restProps}
				>
					<div className={'relative flex flex-1 gap-1.5'}>
						<SelectTrigger
							className={cn(
								`relative siteleads-shadcn-select bg-background shadow-none !text-sm whitespace-break-spaces [&>span]:text-left [&>span]:w-full`,
								{
									'!border !border:1 !border-red-500 !outline-red-500':
										imageValidationError,
								},
								triggerClassName
							)}
						>
							{!isGhost && (
								<SelectValue placeholder={placeholder} />
							)}
							{isGhost && (
								<span className={'!text-muted-foreground'}>
									{placeholder}
								</span>
							)}
							<TooltipWrapper tooltip={tooltip}>
								<div className="absolute inset-0" />
							</TooltipWrapper>
						</SelectTrigger>

						{allowReset && theValue && !isGhost && (
							<Button
								variant={'icon'}
								className={
									'absolute text-muted-foreground hover:text-red-600 right-8 !p-0'
								}
								onClick={() => onChangeValue('')}
							>
								<X size={16} />
							</Button>
						)}

						{suffix && (
							<div className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center">
								{suffix}
							</div>
						)}
					</div>

					{allOptions?.length !== disabledOptions?.length && (
						<SelectContent className={'max-h-[400px]'}>
							{allOptions?.map((option, index) => {
								// Add separator before the custom file upload option
								const isLastOption =
									index === allOptions.length - 1;
								const isCustomOption =
									option.value === fileUploadValue;

								return (
									<>
										{isLastOption && isCustomOption && (
											<SelectSeparator
												key={`separator-${index}`}
											/>
										)}
										<SelectItem
											key={index}
											value={option.value}
											icon={option?.icon}
											className={cn('flex', {
												hidden: disabledOptions.includes(
													option.value
												),
											})}
											disabled={
												option?.disabled ||
												disabledOptions.includes(
													option.value
												)
											}
										>
											<div className="flex items-center gap-2 [&>svg]:size-[15px] truncate">
												{option?.icon}
												{option?.label}
											</div>
										</SelectItem>
									</>
								);
							})}
						</SelectContent>
					)}
				</Select>
			)}

			<Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
				<DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
					<DialogHeader>
						<DialogTitle>
							{uploadedFileName || 'File Preview'}
						</DialogTitle>
					</DialogHeader>
					<div className="flex items-center justify-center p-4">
						{uploadedFileUrl && (
							<img
								src={uploadedFileUrl}
								alt={uploadedFileName || 'Uploaded file'}
								className="max-w-full h-auto"
							/>
						)}
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
