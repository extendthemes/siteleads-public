import { __ } from '@wordpress/i18n';
import { useDataHelper } from '@siteleads/core';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import NoticeWrapper from '@siteleads/admin-pages/components/widget-preview/notice-wrapper';

const UnavailableOnDeviceNotice = ({ activeDevice, setActiveDevice }) => {
	const { dataHelper } = useDataHelper();
	const showOn = dataHelper.getProp('showOn') || [];

	return (
		<NoticeWrapper>
			<span className={'text-center text-gray-500'}>
				{__('This widget is not visible on', 'siteleads')}{' '}
				{activeDevice}
			</span>
			<div className={'flex flex-col gap-2'}>
				<Button
					variant="outline"
					//className={'ml-2'}
					size="sm"
					onClick={() => {
						//setPreviewLoaded(false);
						setActiveDevice(
							activeDevice === 'desktop' ? 'mobile' : 'desktop'
						);
					}}
				>
					{activeDevice === 'desktop'
						? __('Switch to mobile', 'siteleads')
						: __('Switch to desktop', 'siteleads')}
				</Button>
				<Button
					size="sm"
					className={
						'bg-[var(--contrast)] hover:bg-[var(--contrast)]/90'
					}
					onClick={() => {
						dataHelper.setProp('showOn', [...showOn, activeDevice]);
					}}
				>
					{__(`Activate ${activeDevice} view`, 'siteleads')}
				</Button>
			</div>
		</NoticeWrapper>
	);
};

export default withErrorBoundary(UnavailableOnDeviceNotice);
