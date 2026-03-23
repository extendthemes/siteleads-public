import { __ } from '@wordpress/i18n';
import { useState, forwardRef } from '@wordpress/element';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { Label } from '@siteleads/shadcn-ui/components/ui/label';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@siteleads/shadcn-ui/components/ui/dialog';
import { MediaUpload } from '@wordpress/media-utils';
import { SquarePen, X, Eye } from 'lucide-react';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import TooltipWrapper from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';

const InputFile = ({
	label,
	value,
	onChange,
	onReset,
	containerClassName,
	labelClassName,
	allowedTypes = ['image'],
	onOpen = () => {},
	orientation = 'vertical',
	disabled = false,
	maxFileSize = null,
	showPreLabel = false,
	filenameMaxWidth = '100%',
	className = null,
	tooltip = null,
}) => {
	const [error, setError] = useState('');
	const [isPreviewOpen, setIsPreviewOpen] = useState(false);

	const FileUploadTrigger = forwardRef(
		({ open, onOpen, disabled, tooltip }, ref) => {
			return (
				<TooltipWrapper tooltip={tooltip}>
					<Button
						ref={ref}
						onClick={() => {
							if (!disabled) {
								onOpen();
								open();
							}
						}}
						variant={'ghost'}
						className={cn(
							'justify-start px-3 border border-input w-full h-9 min-w-0 bg-white',
							error && 'border-red-500'
						)}
						disabled={disabled}
					>
						<div className="flex gap-2 items-center flex-1 min-w-0">
							<span className="font-medium whitespace-nowrap text-sm">
								{__('Choose file', 'siteleads')}
							</span>
							<span className="font-normal whitespace-nowrap text-sm text-muted-foreground truncate">
								{__('No file chosen', 'siteleads')}
							</span>
						</div>
					</Button>
				</TooltipWrapper>
			);
		}
	);

	return (
		<div
			className={cn(
				'sl-input-file flex flex-col gap-1.5 min-w-0',
				{
					'flex-row items-center flex-1':
						orientation === 'horizontal',
					'opacity-50 pointer-events-none': disabled,
				},
				containerClassName
			)}
		>
			<Label
				className={cn(
					'!text-sm !font-medium !text-foreground whitespace-nowrap',
					labelClassName
				)}
			>
				{label}
			</Label>

			<div className="width-fill flex-1 min-w-0">
				<MediaUpload
					onSelect={(media) => {
						const isAllowed =
							allowedTypes.includes(media.mime) ||
							allowedTypes.includes(media.type);
						if (!isAllowed) {
							setError(__('Invalid file type', 'siteleads'));
							onReset();
						} else if (
							maxFileSize &&
							media.filesize > maxFileSize
						) {
							setError(__('File too large', 'siteleads'));
							onReset();
						} else {
							setError('');
							onChange({
								url: media.url,
								filename: media.filename,
							});
						}
					}}
					allowedTypes={allowedTypes}
					multiple={false}
					render={({ open }) => (
						<div className="min-w-0 w-full">
							{!value ? (
								<FileUploadTrigger
									open={open}
									onOpen={onOpen}
									disabled={disabled}
									tooltip={tooltip}
								/>
							) : (
								<TooltipWrapper tooltip={tooltip}>
									<div
										className={cn(
											'sl-input-file__file-container flex items-center justify-between min-w-0 pl-3 pr-1 border border-input rounded-md w-full h-9 overflow-hidden bg-white',
											className
										)}
									>
										<div className="flex items-center gap-2 flex-1 min-w-0 mr-2">
											{showPreLabel && (
												<span className="text-sm font-medium whitespace-nowrap shrink-0">
													{__(
														'Choose file',
														'siteleads'
													)}
												</span>
											)}
											<Label
												className="truncate text-sm font-normal flex-1 min-w-0"
												style={{
													maxWidth: filenameMaxWidth,
												}}
											>
												{value?.filename}
											</Label>
										</div>

										<div className="flex shrink-0 gap-0.5 items-center">
											<Button
												variant="ghost"
												size="xs"
												onClick={() =>
													!disabled && open()
												}
												disabled={disabled}
												className="h-7 w-7 p-0 shrink-0"
											>
												<SquarePen
													className="text-muted-foreground"
													size={18}
												/>
											</Button>

											<Dialog
												open={isPreviewOpen}
												onOpenChange={setIsPreviewOpen}
											>
												<DialogTrigger asChild>
													<Button
														variant="ghost"
														size="xs"
														disabled={disabled}
														className="h-7 w-7 p-0 shrink-0"
													>
														<Eye
															className="text-muted-foreground"
															size={18}
														/>
													</Button>
												</DialogTrigger>
												<DialogContent>
													<DialogHeader>
														<DialogTitle
															className={
																'!m-0 !mb-2.5 text-center'
															}
														>
															{__(
																'Image Preview',
																'siteleads'
															)}
														</DialogTitle>
													</DialogHeader>
													{value && (
														<div
															className={
																'flex flex-col items-center justify-center gap-3'
															}
														>
															<img
																src={value.url}
																alt={
																	value.filename
																}
																className="max-w-full max-h-96 rounded-lg object-contain"
															/>
															<span
																className={
																	'text-sm font-medium'
																}
															>
																{value.filename}
															</span>
														</div>
													)}
												</DialogContent>
											</Dialog>

											<Button
												variant="ghost"
												size="xs"
												onClick={() =>
													!disabled && onReset()
												}
												disabled={disabled}
												className="h-7 w-7 p-0 shrink-0 hover:text-destructive"
											>
												<X
													className="text-muted-foreground"
													size={18}
												/>
											</Button>
										</div>
									</div>
								</TooltipWrapper>
							)}
						</div>
					)}
				/>

				{error && (
					<div className="text-red-500 text-xs mt-1">{error}</div>
				)}
			</div>
		</div>
	);
};

export default withErrorBoundary(InputFile);
