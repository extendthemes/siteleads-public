import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { CircleAlert } from 'lucide-react';

const NoChannelsNotice = () => {
	return (
		<div className={'grid place-items-center h-full'}>
			<div
				className={
					'flex flex-col items-center gap-1 w-[70%] bg-white p-4 text-muted-foreground rounded-md text-center text-sm font-medium'
				}
			>
				<CircleAlert size={20} className={'text-muted-foreground'} />
				{__(
					'Add a channel or enable the AI Assistant to preview this widget.',
					'siteleads'
				)}
			</div>
		</div>
	);
};

export default withErrorBoundary(NoChannelsNotice);
