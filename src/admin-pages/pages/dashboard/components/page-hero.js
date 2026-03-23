import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { cn } from '@siteleads/shadcn-ui/lib/utils';

export default withErrorBoundary(({ title, description, children }) => {
	return (
		<div className="siteleads_page_header flex flex-col gap-1 py-3 px-[40px] py-[30px]">
			<h3 className={'!text-2xl !mt-0 !mb-0 !font-semibold leading-none'}>
				{title}
			</h3>
			{description && (
				<p className={'!text-base !text-muted-foreground !m-0'}>
					{description}
				</p>
			)}
			{children && (
				<div className={cn({ 'mt-4': !!description })}>{children}</div>
			)}
		</div>
	);
});
