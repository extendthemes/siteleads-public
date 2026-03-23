import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';

const MobileFrame = ({ children }) => {
	return (
		<div className="w-full h-full box-border z-10">
			<div className="h-full box-border">
				<div className="pt-2.5 px-7.5 h-full flex flex-col justify-center box-border">
					<div className="siteleads-preview-container__iframe-wrapper w-full max-w-[390px] m-auto relative flex flex-col h-full max-h-[665px] rounded-lg border-1 overflow-hidden">
						<div className="absolute left-0 right-0 mx-auto flex w-[116px] h-[24px] rounded-b-md bg-[#E5E5E5] z-10"></div>
						<div className="relative flex-1">{children}</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default withErrorBoundary(MobileFrame);
