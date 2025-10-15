import { withErrorBoundary } from '@site-leads/admin-pages/components/error-boundery';
import { getAssetPath } from '@site-leads/utils';

export default withErrorBoundary(({ useTabs }) => {
	return (
		<div
			className={
				'flex items-center w-[calc(100% + 20%)] h-20 bg-white px-[40px] justify-between -ml-[20px] -mt-[20px]'
			}
		>
			<img
				src={getAssetPath('/icons/logo.svg')}
				width={122}
				height={39}
				alt="Logo"
			/>

			{useTabs && (
				<div className={''}>
					<span>Tabs here</span>
				</div>
			)}

			{/*<div className={'buttons'}>
				<span>Buttons here</span>
			</div>*/}
		</div>
	);
});
