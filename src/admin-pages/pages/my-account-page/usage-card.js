import {
	Card,
	CardHeader,
	CardContent,
} from '@siteleads/shadcn-ui/components/ui/card.jsx';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { Progress } from '@siteleads/shadcn-ui/components/ui/progress.jsx';

export default withErrorBoundary(({ title, icon, value, max, description }) => {
	const percent = Math.min((value / max) * 100, 100);

	return (
		<Card className="w-[280px] p-5">
			<CardHeader className="flex flex-row items-center justify-between p-0 mb-2">
				<div className="!text-base font-semibold">{title}</div>
				<div className="bg-muted rounded-full p-3 flex items-center justify-center">
					{icon}
				</div>
			</CardHeader>
			<CardContent className="p-0">
				<div className="flex items-end gap-1 mb-2">
					<span className="text-2xl font-bold">{value}</span>
					<span className="text-2xl text-muted-foreground">
						/{max}
					</span>
				</div>

				<Progress value={percent} className={'mb-2'} />

				<div className="text-muted-foreground !text-sm">
					{description}
				</div>
			</CardContent>
		</Card>
	);
});
