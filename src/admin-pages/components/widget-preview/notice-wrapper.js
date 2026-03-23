import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';

const NoticeWrapper = ({ children }) => {
	return (
		<div
			className={
				'h-full flex flex-col items-center justify-center gap-5 bg-white'
			}
		>
			{children}
		</div>
	);
};

export default withErrorBoundary(NoticeWrapper);
