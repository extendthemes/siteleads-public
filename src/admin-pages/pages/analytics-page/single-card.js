import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@siteleads/shadcn-ui/components/ui/card.jsx';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';

/**
 * A card component that displays a title, description, and either custom content or a numeric value.
 *
 * @param {string}        title       - The title of the card, defaults to 'Card title'
 * @param {string}        description - The description text below the title, defaults to 'Card description'
 * @param {ReactNode}     children    - Optional custom content to display in the card body
 * @param {string|number} value       - The value to display when no children are provided, defaults to '123'
 * @return {JSX.Element} A styled card component
 * @class
 */
export default withErrorBoundary(({ title, description, children, value }) => {
	return (
		<Card>
			<CardHeader className={'pb-4'}>
				<CardTitle className={'!text-xl'}>
					{title || 'Card title'}
				</CardTitle>
				<CardDescription>
					{description || 'Card description'}
				</CardDescription>
			</CardHeader>
			<CardContent>
				{!!children && <>{children}</>}
				{!children && (
					<span className={'text-4xl font-bold'}>{value}</span>
				)}
			</CardContent>
		</Card>
	);
});
