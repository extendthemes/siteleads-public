import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import {
	Card,
	CardContent,
	CardHeader,
} from '@siteleads/shadcn-ui/components/ui/card.jsx';
import SectionHeader from '@siteleads/admin-pages/components/section-header';

export default withErrorBoundary(
	({ title, description, switchComponent, children, tooltip = null }) => {
		return (
			<Card>
				{(title || description) && (
					<CardHeader
						className={
							'space-y-0 py-2.5 px-4 flex-row justify-between'
						}
					>
						<SectionHeader
							title={title}
							description={description}
							tooltip={tooltip}
						/>
						{switchComponent}
					</CardHeader>
				)}
				<CardContent
					className={'flex flex-col px-4 gap-2.5 pb-2.5 empty:py-0'}
				>
					{children}
				</CardContent>
			</Card>
		);
	}
);
