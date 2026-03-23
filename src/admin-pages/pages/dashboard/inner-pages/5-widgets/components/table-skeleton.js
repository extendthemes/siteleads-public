import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import {
	Table,
	TableBody,
	TableCell,
	TableRow,
} from '@siteleads/shadcn-ui/components/ui/table';
import WidgetTableHeader from './widgets-table-header';
import { Skeleton } from '@siteleads/shadcn-ui/components/ui/skeleton';

const TableSkeleton = () => {
	return (
		<div className="w-full rounded-xl border bg-card overflow-hidden">
			<Table>
				<WidgetTableHeader />

				<TableBody>
					{Array.from({ length: 6 }).map((_, i) => (
						<TableRow
							key={i}
							className="hover:bg-transparent h-[65px]"
						>
							<TableCell className={'flex justify-center'}>
								<Skeleton className="h-10 w-10 rounded-full" />
							</TableCell>
							<TableCell className={'text-foreground w-auto'}>
								<Skeleton className="h-4 w-[260px]" />
							</TableCell>
							<TableCell className={'text-foreground w-auto'}>
								<div className="flex gap-2">
									<Skeleton className="h-6 w-16 rounded-full" />
									<Skeleton className="h-6 w-14 rounded-full" />
									<Skeleton className="h-6 w-20 rounded-full" />
									<Skeleton className="h-6 w-18 rounded-full" />
									<Skeleton className="h-6 w-12 rounded-full" />
								</div>
							</TableCell>
							<TableCell className={'text-foreground w-[260px]'}>
								<div className="flex justify-start gap-3">
									<Skeleton className="h-6 w-6 rounded-md" />
									<Skeleton className="h-6 w-6 rounded-md" />
									<Skeleton className="h-6 w-6 rounded-md" />
									<Skeleton className="h-6 w-6 rounded-md" />
								</div>
							</TableCell>
							<TableCell className={'text-foreground w-[260px]'}>
								<Skeleton className="h-6 w-10 rounded-full" />
							</TableCell>
							<TableCell className={'text-foreground w-[260px]'}>
								<div className="flex gap-2">
									<Skeleton className="h-6 w-16 rounded-full" />
									<Skeleton className="h-6 w-14 rounded-full" />
								</div>
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
};

export default withErrorBoundary(TableSkeleton);
