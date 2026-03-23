import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import { Settings, X } from 'lucide-react';
import { useDataHelper, usePageData } from '@siteleads/core';
import { useState, useEffect } from '@wordpress/element';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@siteleads/shadcn-ui/components/ui/popover';
import { openProModal } from '@siteleads/admin-pages/components/pro-features/pro-modal';
import { PRO_FEATURES } from '@siteleads/admin-pages/components/pro-features/utils';
import {
	ModalContextWrapper,
	useModalContext,
} from '@siteleads/admin-pages/pages/dashboard/inner-pages/modal-context';
import InputTextConfigurable from '@siteleads/shadcn-ui/components/wrapped/input-text-configurable';
import TextAreaConfigurable from '@siteleads/shadcn-ui/components/wrapped/text-area-configurable';
import TooltipWrapper from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';

const MultiContactsSettingsModal = ({
	path,
	label = __('Multi-contact settings', 'siteleads'),
	icon = <Settings size={16} />,
}) => {
	const { dataHelper } = useDataHelper();
	const { currentWidgetId } = usePageData();
	const initialData = dataHelper.getProp(path, null);
	const { modalData, setModalData, setModalDataByPath } = useModalContext();

	useEffect(() => {
		if (!currentWidgetId) {
			return;
		}
		if (initialData) {
			setModalData(initialData);
		} else {
			setModalData({
				headline: {
					value: '',
					fontSettings: {
						color: '#FFFFFF',
						family: 'DM Sans',
						weight: '600',
						size: 20,
						align: 'left',
					},
				},
				welcomeText: {
					value: '',
					fontSettings: {
						color: '#404040',
						family: 'DM Sans',
						weight: '400',
						size: 14,
						align: 'left',
					},
				},
			});
		}
	}, [currentWidgetId]);

	const [open, setOpen] = useState(false);

	const onSubmit = (e) => {
		e.preventDefault();

		dataHelper.setProp(path, modalData);

		setOpen(false);
	};

	const onOpenModal = () => {
		// #if FREE
		openProModal(PRO_FEATURES.channel_scheduling); // TODO: define what feature is required
		//#endif

		//#if PRO
		setOpen(true);
		//#endif
	};

	return (
		<>
			<Popover open={open} modal={false}>
				<form
					onSubmit={(e) => {
						e.preventDefault();
					}}
				>
					<PopoverTrigger asChild>
						<Button
							variant={'ghost'}
							className={
								'h-[30px] shadow-none !font-medium !text-xs select-none relative'
							}
							onClick={onOpenModal}
						>
							<TooltipWrapper
								tooltip={__(
									'Configure welcome text for multiple contacts launcher',
									'siteleads'
								)}
							>
								<div className={'absolute inset-0 '} />
							</TooltipWrapper>

							<span className={'flex items-center gap-1'}>
								{icon}
								{label}
							</span>
						</Button>
					</PopoverTrigger>
					<PopoverContent
						className="sl-popover-content w-[90%] max-w-[440px] sl-popover-full-screen py-4 px-5"
						onPointerDownOutside={(e) => {
							e.preventDefault();
						}}
					>
						<div
							className={
								'siteleads-channel-settings-modal__header mb-7.5 flex justify-between'
							}
						>
							<div className={'flex flex-col'}>
								<h4
									className={
										'!text-xl !font-medium !m-0 !text-foreground'
									}
								>
									{__('Multi-contact settings', 'siteleads')}
								</h4>
								<p
									className={
										'!text-sm !text-muted-foreground !m-0'
									}
								>
									{__(
										'Configure the text displayed in your contact launcher when visitors open it.',
										'siteleads'
									)}
								</p>
							</div>
							<Button
								variant={'ghost'}
								onClick={() => setOpen(false)}
								className={'-mt-2.5 -mr-3.5'}
							>
								<X />
							</Button>
						</div>

						<div className={'flex flex-col gap-5 my-4'}>
							<InputTextConfigurable
								label={'Headline'}
								placeholder={__(
									"We're here to help!",
									'siteleads'
								)}
								value={modalData?.headline?.value ?? ''}
								onChange={(val) => {
									setModalDataByPath('headline.value', val);
								}}
								config={modalData?.headline?.fontSettings ?? {}}
								onConfigChange={(textConfig) =>
									setModalDataByPath(
										'headline.fontSettings',
										textConfig
									)
								}
								labelClassName={'!text-foreground'}
							/>
							<TextAreaConfigurable
								label={'Welcome message text'}
								placeholder={__(
									'How can we assist you today?',
									'siteleads'
								)}
								value={modalData?.welcomeText?.value ?? ''}
								onChange={(val) => {
									setModalDataByPath(
										'welcomeText.value',
										val
									);
								}}
								config={
									modalData?.welcomeText?.fontSettings ?? {}
								}
								onConfigChange={(textConfig) =>
									setModalDataByPath(
										'welcomeText.fontSettings',
										textConfig
									)
								}
								rows={4}
								resize={false}
							/>
						</div>

						<div className={'flex gap-4 justify-end mt-7.5'}>
							<Button
								variant="outline"
								onClick={() => {
									setOpen(false);
									dataHelper.setProp('formData', null);
								}}
							>
								{__('Cancel', 'siteleads')}
							</Button>
							<Button type="submit" onClick={onSubmit}>
								{__('Update', 'siteleads')}
							</Button>
						</div>
					</PopoverContent>
				</form>
			</Popover>
		</>
	);
};

const MultiContactsSettingsModalWithContext = (props) => {
	return (
		<ModalContextWrapper>
			<MultiContactsSettingsModal {...props} />
		</ModalContextWrapper>
	);
};

export default withErrorBoundary(MultiContactsSettingsModalWithContext);
