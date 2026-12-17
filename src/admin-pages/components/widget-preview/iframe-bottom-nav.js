import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { Monitor, Eye, Smartphone, RefreshCcw } from 'lucide-react';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';
import { getSearchParam } from '@siteleads/utils';
import { addQueryArgs } from '@wordpress/url';

const IframeBottomNav = ({
	activeDevice,
	setActiveDevice,
	setPreviewLoaded,
	refreshFrame,
	widgetId,
}) => {
	widgetId = widgetId ? widgetId : getSearchParam('widgetId');

	return (
		<div className="siteleads-preview-container__buttons w-full p-1 z-10 flex gap-1 items-center">
			<div className={'flex bg-white gap-1 p-1 rounded-md grow-1'}>
				<Button
					variant="ghost"
					className={cn('flex-1 !font-medium', {
						'bg-[var(--contrast)]/5 hover:bg-[var(--contrast)]/5 text-[var(--contrast)] hover:text-[var(--contrast)]':
							activeDevice === 'desktop',
					})}
					size="xs"
					data-state={activeDevice === 'desktop' ? 'active' : ''}
					onClick={() => {
						if (activeDevice === 'desktop') {
							return;
						}

						setPreviewLoaded(false);
						setActiveDevice('desktop');
					}}
				>
					<Monitor />
					{__('Desktop view', 'siteleads')}
				</Button>
				<Button
					variant="ghost"
					className={cn('flex-1 !font-medium', {
						'bg-[var(--contrast)]/5 hover:bg-[var(--contrast)]/15 text-[var(--contrast)] hover:text-[var(--contrast)]':
							activeDevice === 'mobile',
					})}
					size="xs"
					data-state={activeDevice === 'mobile' ? 'active' : ''}
					onClick={() => {
						if (activeDevice === 'mobile') {
							return;
						}
						setPreviewLoaded(false);
						setActiveDevice('mobile');
					}}
				>
					<Smartphone />
					{__('Mobile view', 'siteleads')}
				</Button>
				<Button
					variant="ghost"
					className={cn('flex-1 !font-medium')}
					size="xs"
					asChild
				>
					<a
						href={addQueryArgs(window.siteLeadsUtils.base_url, {
							'siteleads-live-preview': true,
							'siteleads-preview-nonce':
								window.siteLeadsUtils.preview_nonce,
							widgetId,
							'sl-preview-rand': Date.now(),
						})}
						target={'_blank'}
						rel="noreferrer"
						className={'!text-foreground focus:!ring-0'}
					>
						<Eye />
						{__('Live Preview', 'siteleads')}
					</a>
				</Button>
			</div>
			<div className={'flex bg-white gap-1 p-1 rounded-md'}>
				<Button
					variant="ghost"
					className={cn('flex-0 !font-medium')}
					size="xs"
					onClick={() => {
						refreshFrame();
					}}
				>
					<RefreshCcw />
				</Button>
			</div>
		</div>
	);
};

export default withErrorBoundary(IframeBottomNav);
