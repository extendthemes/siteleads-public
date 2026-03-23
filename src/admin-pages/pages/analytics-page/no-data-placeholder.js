import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@siteleads/shadcn-ui/components/ui/card';
import { BarChart3 } from 'lucide-react';

const NoDataPlaceholder = () => {
	return (
		<Card className="flex flex-col items-center justify-center border-dashed bg-muted/30 py-10 text-center mt-[30px]">
			<CardHeader>
				<div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
					<BarChart3 className="h-10 w-10 text-muted-foreground" />
				</div>
				<CardTitle className="text-xl">
					{__('No data to display', 'siteleads')}
				</CardTitle>
				<CardDescription className="max-w-[250px]">
					{__(
						"We haven't collected enough data yet to show your performance metrics.",
						'siteleads'
					)}
				</CardDescription>
			</CardHeader>
			<CardContent className="text-sm text-muted-foreground">
				{__(
					'Data typically appears within minutes after the first event.',
					'siteleads'
				)}
			</CardContent>
		</Card>
	);
};

export default withErrorBoundary(NoDataPlaceholder);
