import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { BadgeX } from 'lucide-react';

const ErrorListMessages = ({ errors }) => {
	return (
		<div className={'flex gap-1'}>
			<BadgeX size={16} className={'text-red-500'} />
			<div className={'flex flex-col gap-1 w-full'}>
				{Array.isArray(errors) &&
					errors.map((error, index) => (
						<div className="text-red-500 text-xs">{error}</div>
					))}
				{typeof errors === 'string' && (
					<div className="text-red-500 text-xs">{errors}</div>
				)}
			</div>
		</div>
	);
};

export default withErrorBoundary(ErrorListMessages);
