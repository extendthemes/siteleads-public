import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import {
	TableHead,
	TableHeader,
	TableRow,
} from '@siteleads/shadcn-ui/components/ui/table';

const WidgetTableHeader = () => {
	return (
		<TableHeader>
			<TableRow className="bg-gray-100 overflow-hidden">
				<TableHead className={'text-foreground min-w-[74px] w-[74px]'}>
					{__('Published', 'siteleads')}
				</TableHead>
				<TableHead
					className={
						'text-foreground text-left min-w-[140px] w-[140px]'
					}
				>
					{__('Widget icon', 'siteleads')}
				</TableHead>
				<TableHead className={'text-foreground w-1/5'}>
					{__('Widget Name', 'siteleads')}
				</TableHead>
				<TableHead className={'text-foreground w-1/5'}>
					{__('Active Channels', 'siteleads')}
				</TableHead>
				<TableHead className={'text-foreground w-1/5'}>
					{__('AI Assistant', 'siteleads')}
				</TableHead>
				<TableHead className={'text-foreground w-1/5'}>
					{__('Creation date', 'siteleads')}
				</TableHead>
				<TableHead className={'text-foreground w-1/5'}>
					{__('Actions', 'siteleads')}
				</TableHead>
			</TableRow>
		</TableHeader>
	);
};

export default withErrorBoundary(WidgetTableHeader);
