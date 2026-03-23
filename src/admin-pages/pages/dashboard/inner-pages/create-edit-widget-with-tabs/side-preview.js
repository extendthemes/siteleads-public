import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '@siteleads/shadcn-ui/components/ui/sheet';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import { Eye } from 'lucide-react';
import IframeWidgetPreview from '@siteleads/admin-pages/components/widget-preview/iframe-widget-preview';

const SidePreview = () => {
	return (
		<Sheet>
			<SheetTrigger asChild>
				<Button
					variant="contrast"
					className={
						'flex min-wp-3xl:hidden fixed top-[286px] -right-9 -rotate-90 z-[12345] rounded-b-none'
					}
				>
					<Eye size={20} />
					{__('Preview', 'siteleads')}
				</Button>
			</SheetTrigger>
			<SheetContent
				className={
					'sl-side-preview-content flex flex-col z-[123456] p-0 !max-w-[500px] gap-0'
				}
			>
				<SheetHeader className={'h-12 flex items-start justify-center'}>
					<SheetTitle className={'!m-0 !text-xl !font-bold px-3'}>
						{__('Preview', 'siteleads')}
					</SheetTitle>
				</SheetHeader>

				<div className={'h-full flex-1'}>
					<IframeWidgetPreview
						className={'relative top-auto h-full m-0 rounded-none'}
					/>
				</div>

				{/*<SheetFooter>
					<Button type="submit">Save changes</Button>
					<SheetClose asChild>
						<Button variant="outline">Close</Button>
					</SheetClose>
				</SheetFooter>*/}
			</SheetContent>
		</Sheet>
	);
};

export default withErrorBoundary(SidePreview);
