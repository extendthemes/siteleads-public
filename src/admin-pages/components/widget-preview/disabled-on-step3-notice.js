import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import NoticeWrapper from '@siteleads/admin-pages/components/widget-preview/notice-wrapper';
import { usePageData } from '@siteleads/core';
import { addQueryArgs } from '@wordpress/url';

const DisabledOnStep3Notice = () => {
	const { currentWidgetId } = usePageData();

	return (
		<NoticeWrapper>
			<div
				className={
					'flex flex-col justify-center items-center gap-2 max-w-[70%]'
				}
			>
				<span className={'text-center'}>
					{__(
						'Targeting & Display triggers can only be tested in the live preview',
						'siteleads'
					)}
				</span>
				<Button
					variant={'contrast'}
					className={
						'bg-[var(--contrast)] hover:bg-[var(--contrast)]/90'
					}
					size={'sm'}
					asChild
				>
					<a
						href={addQueryArgs(window.siteLeadsUtils.base_url, {
							'siteleads-live-preview': true,
							'siteleads-preview-nonce':
								window.siteLeadsUtils.preview_nonce,
							widgetId: currentWidgetId,
							'sl-preview-rand': Date.now(),
						})}
						target={'_blank'}
						rel="noreferrer"
						className={'!text-background focus:!ring-0 '}
					>
						{__('Open Live Preview', 'siteleads')}
					</a>
				</Button>
			</div>
		</NoticeWrapper>
	);
};

export default withErrorBoundary(DisabledOnStep3Notice);
