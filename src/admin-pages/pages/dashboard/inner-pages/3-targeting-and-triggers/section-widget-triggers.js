import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import TriggerCard from './components/trigger-card';
import { Input } from '@siteleads/shadcn-ui/components/ui/input';
import { useDataHelper } from '@siteleads/core';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { SwitchWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path';
import { ProFeature } from '@siteleads/admin-pages/components/pro-feature';
import { PRO_FEATURES } from '@siteleads/admin-pages/components/pro-features/utils';
import TooltipWrapper from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';

const WidgetTriggers = () => {
	const { dataHelper } = useDataHelper();
	const displayAfterEnabled = dataHelper.getProp(
		'trigger.initialDelay.enabled'
	);
	const onScrollEnabled = dataHelper.getProp('trigger.onScroll.enabled');

	return (
		<TriggerCard
			title={'Widget Triggers'}
			description={
				'Display the widget at the right moment to boost engagement.'
			}
			tooltip={__(
				'Define when the widget automatically appears based on visitor behavior',
				'siteleads'
			)}
		>
			<div className={'space-y-2.5'}>
				<div className={'flex gap-2 items-center'}>
					<SwitchWithPath
						label={__('Display after', 'siteleads')}
						path={'trigger.initialDelay.enabled'}
						type={'props'}
						tooltip={__(
							'Widget appears on page after this many seconds',
							'siteleads'
						)}
					/>
					<TooltipWrapper
						tooltip={
							displayAfterEnabled
								? __(
										'Widget appears on page after this many seconds.',
										'siteleads'
								  )
								: null
						}
						className={'-translate-x-[40%]'}
					>
						<Input
							type={'number'}
							className={cn(
								'w-[50px] text-xs pl-2 !pr-0 shadow-none !border-input h-6'
							)}
							placeholder={'6'}
							value={dataHelper.getProp(
								'trigger.initialDelay.seconds'
							)}
							onChange={(e) => {
								const value = Math.min(
									Math.max(0, Number(e.target.value) || 0),
									100
								);

								if (value >= 0 && value <= 100) {
									dataHelper.setProp(
										'trigger.initialDelay.seconds',
										value
									);
								}
							}}
							disabled={!displayAfterEnabled}
						/>
					</TooltipWrapper>

					<span className={'text-foreground-alt'}>
						{__('seconds on page', 'siteleads')}
					</span>
				</div>

				<ProFeature
					component={'div'}
					className={'flex gap-2 items-center'}
					modalProps={PRO_FEATURES.targeting_extra_triggers}
				>
					<SwitchWithPath
						label={__('Display at', 'siteleads')}
						path={'trigger.onScroll.enabled'}
						type={'props'}
						tooltip={__(
							'Show the widget after the visitor scrolls this percentage of the page',
							'siteleads'
						)}
					/>
					<TooltipWrapper
						tooltip={
							onScrollEnabled
								? __(
										'Show the widget after the visitor scrolls this percentage of the page.',
										'siteleads'
								  )
								: null
						}
						className={'-translate-x-[40%]'}
					>
						<Input
							type={'number'}
							className={
								'w-[50px] text-xs pl-2 !pr-0 shadow-none !border-input h-6'
							}
							placeholder={'50'}
							value={dataHelper.getProp(
								'trigger.onScroll.percent'
							)}
							onChange={(e) => {
								const value = Math.min(
									Math.max(0, Number(e.target.value) || 0),
									100
								);

								if (value >= 0 && value <= 100) {
									dataHelper.setProp(
										'trigger.onScroll.percent',
										value
									);
								}
							}}
							disabled={!onScrollEnabled}
						/>
					</TooltipWrapper>
					<span>{__('percent scroll', 'siteleads')}</span>
				</ProFeature>
			</div>
		</TriggerCard>
	);
};

export default withErrorBoundary(WidgetTriggers);
