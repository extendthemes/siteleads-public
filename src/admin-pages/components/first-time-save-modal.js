import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@siteleads/shadcn-ui/components/ui/dialog';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import { toast } from 'sonner';
import { useDataHelper, usePageData, usePluginData } from '@siteleads/core';
import { removeSearchParam } from '@siteleads/utils';
import { ExternalLink } from 'lucide-react';

const FirstTimeSaveModal = ({ open, onOpenChange: setModalOpened }) => {
	const { onSave } = usePluginData();
	const { dataHelper } = useDataHelper();
	const { changePageTo } = usePageData();

	const onCloseModal = () => {
		setModalOpened(false);
		dataHelper.setProp('firstTimeSave', false);
		onSave();
	};

	return (
		<Dialog open={open} onOpenChange={onCloseModal}>
			<DialogContent
				onOpenAutoFocus={(event) => {
					event.preventDefault();
				}}
				className={cn('!max-w-[440px] py-3.5')}
			>
				<DialogHeader>
					<DialogTitle
						className={cn('!m-0 !mt-2 !text-xl leading-normal')}
					>
						{__('Widget saved successfully', 'siteleads')}
					</DialogTitle>
					<DialogDescription className={'!text-sm'}>
						{__(
							"If you're done with the widget configuration, you can publish it now. Otherwise, continue editing until everything is right and publish it then.",
							'siteleads'
						)}
					</DialogDescription>
				</DialogHeader>
				<DialogFooter className={cn('justify-end gap-2')}>
					<Button variant={'outline'} onClick={() => onCloseModal()}>
						{__('Continue', 'siteleads')}
					</Button>
					<Button
						//variant={'contrast'}
						onClick={() => {
							dataHelper.setProp('isEnabled', true);
							onCloseModal();
							toast.success('Your widget is live!');
						}}
					>
						{__('Publish now', 'siteleads')}
					</Button>
				</DialogFooter>
				<div
					className={cn(
						'border-t pt-4 text-sm text-muted-foreground flex items-center gap-1'
					)}
				>
					<span>{__('Quit for now?', 'siteleads')}</span>
					<Button
						variant={'link'}
						className={cn(
							'inline-flex items-center gap-2 !font-medium underline underline-offset-2 hover:bg-primary-foreground'
						)}
						onClick={() => {
							removeSearchParam(['action', 'widgetId']);
							onCloseModal();
							changePageTo('welcome');
						}}
					>
						{__('Go to Dashboard', 'siteleads')}
						<ExternalLink />
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	);
};

export default withErrorBoundary(FirstTimeSaveModal);
