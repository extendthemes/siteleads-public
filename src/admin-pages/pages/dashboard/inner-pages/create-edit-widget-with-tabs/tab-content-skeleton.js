import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { Card, CardContent } from '@siteleads/shadcn-ui/components/ui/card';
import { Skeleton } from '@siteleads/shadcn-ui/components/ui/skeleton';

const TabContentSkeleton = () => {
	return (
		<div className="flex flex-col lg:flex-row gap-6 min-h-screen">
			{/* LEFT SIDE: Main Configuration Flow */}
			<div className="flex-1 space-y-6">
				{/* Top Section: Widget Name & Show On */}
				<Card>
					<CardContent className="p-4 flex flex-col md:flex-row justify-between items-end gap-4">
						<div className="space-y-2 flex-1 w-full">
							<Skeleton className="h-4 w-24" /> {/* Label */}
							<Skeleton className="h-10 w-full rounded-md" />{' '}
							{/* Input */}
						</div>
						<div className="space-y-2 w-full md:w-auto">
							<Skeleton className="h-4 w-16 ml-auto" />{' '}
							{/* Label */}
							<div className="flex gap-2">
								<Skeleton className="h-10 w-24 rounded-md" />
								<Skeleton className="h-10 w-24 rounded-md" />
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Channels Section */}
				<Card>
					<CardContent className="p-6">
						<Skeleton className="h-5 w-32 mb-6" />{' '}
						{/* Title: Choose channels */}
						<div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6">
							{Array.from({ length: 12 }).map((_, i) => (
								<div
									key={i}
									className="flex flex-col items-center space-y-2"
								>
									<Skeleton className="h-12 w-12 rounded-full" />{' '}
									{/* Icon circle */}
									<Skeleton className="h-3 w-12" />{' '}
									{/* Name label */}
								</div>
							))}
							{/* AI Assistant Promotion Card Placeholder */}
							<div className="col-span-2 flex flex-col items-start p-4 bg-muted/50 rounded-lg space-y-3">
								<div className="flex items-center gap-2">
									<Skeleton className="h-8 w-8 rounded-md" />
									<Skeleton className="h-4 w-24" />
								</div>
								<Skeleton className="h-3 w-full" />
								<Skeleton className="h-8 w-full rounded-md" />
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Detailed Settings Accordions */}
				<div className="space-y-3">
					{/* Expanded Setting Card */}
					<Card>
						<CardContent className="p-4 space-y-6">
							<div className="flex justify-between items-center border-b pb-4">
								<div className="flex items-center gap-2">
									<Skeleton className="h-6 w-6 rounded-full" />
									<Skeleton className="h-5 w-32" />
								</div>
								<Skeleton className="h-4 w-24" />
							</div>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								<div className="space-y-2">
									<Skeleton className="h-4 w-20" />
									<Skeleton className="h-9 w-full" />
								</div>
								<div className="space-y-2">
									<Skeleton className="h-4 w-20" />
									<Skeleton className="h-9 w-full" />
								</div>
								<div className="space-y-2">
									<Skeleton className="h-4 w-20" />
									<Skeleton className="h-9 w-full" />
								</div>
								<div className="space-y-2">
									<Skeleton className="h-4 w-20" />
									<Skeleton className="h-9 w-full" />
								</div>
							</div>
						</CardContent>
					</Card>

					{/* Collapsed Rows */}
					{[1, 2, 3].map((item) => (
						<Card key={item}>
							<CardContent className="p-4 flex justify-between items-center">
								<div className="flex items-center gap-3">
									<Skeleton className="h-8 w-8 rounded-full" />
									<Skeleton className="h-4 w-24" />
								</div>
								<div className="flex gap-4">
									<Skeleton className="h-4 w-20" />
									<Skeleton className="h-4 w-4" />
								</div>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</div>
	);
};

export default withErrorBoundary(TabContentSkeleton);
