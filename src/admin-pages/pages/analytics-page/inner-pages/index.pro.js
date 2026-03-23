import { __ } from '@wordpress/i18n';
import Select2 from '@siteleads/shadcn-ui/components/wrapped/select';
import AnalyticsPageHero from '@siteleads/admin-pages/pages/analytics-page/page-hero';
import { LoaderCircle } from 'lucide-react';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import DatePicker from '@siteleads/shadcn-ui/components/wrapped/date-picker';
import { useAnalyticsContext } from './context';
import { dateRangeOptions } from './config';
import WidgetPerformance from '@siteleads/admin-pages/pages/analytics-page/widget-performance/widget-performance';
import AgentPerformance from '@siteleads/admin-pages/pages/analytics-page/agent-performance/agent-performance';
import { usePageData, usePluginData } from '@siteleads/core';
import NoAgentsPlaceholder from '@siteleads/admin-pages/pages/analytics-page/no-agents-placeholder';
import NoWidgetsPlaceholder from '@siteleads/admin-pages/pages/dashboard/inner-pages/0-welcome/no-widgets-placeholder';
import { FullPageBlurryLoader } from '@siteleads/shadcn-ui/components/wrapped/blurry-loader';

const TitlePlaceholder = () => {
	return (
		<div className={'flex flex-col max-w-[640px] mx-auto'}>
			<h1
				className={'sl-welcome-title  !text-foreground leading-none'}
				dangerouslySetInnerHTML={{
					__html: __(
						'<strong>Nothing</strong> to show yet',
						'siteleads'
					),
				}}
			/>
			<p
				className={
					'sl-welcome-subtitle !font-medium !m-0 text-center !text-muted-foreground'
				}
			>
				{__(
					'Set up your first widget or AI Assistant and SiteLeads will start tracking which channels your visitors use, where your leads come from, and how your AI Assistant is performing.',
					'siteleads'
				)}
			</p>
		</div>
	);
};

const AnalyticsPage = () => {
	const { isReady, hasWidgets } = usePluginData();
	const { isRedirecting, setIsRedirecting } = usePageData();

	const {
		isLoading,
		startDate,
		setStartDate,
		endDate,
		setEndDate,
		rangeType,
		agentIds,
		onChangeRange,
	} = useAnalyticsContext();

	if (!isReady || isRedirecting) {
		return <FullPageBlurryLoader />;
	}

	if (!hasWidgets) {
		return (
			<div className="absolute siteleads-admin-min-fh inset-0 z-50 siteleads-hide-wp-footer">
				<NoWidgetsPlaceholder
					title={TitlePlaceholder}
					onCreateAgent={() => setIsRedirecting(true)}
				/>
			</div>
		);
	}

	return (
		<div className={'relative'}>
			<div className={'mb-10'}>
				<AnalyticsPageHero>
					{hasWidgets && (
						<div className={'flex flex-col gap-3'}>
							<>
								<div className={'flex gap-3 items-end w-max'}>
									<Select2
										label={'Date range selector'}
										value={rangeType}
										options={dateRangeOptions}
										onChange={onChangeRange}
									/>

									{isLoading > 0 && (
										<LoaderCircle
											className={cn(
												'mb-1.5 animate-spin'
											)}
										/>
									)}
								</div>

								{rangeType === 'custom' && (
									<div className={'flex gap-2 max-w-md'}>
										<DatePicker
											onChange={(date) =>
												setStartDate(date)
											}
											disabledAfter={
												endDate ? endDate : new Date()
											}
										/>
										<DatePicker
											onChange={(date) =>
												setEndDate(date)
											}
											disabledBefore={
												startDate ? startDate : null
											}
											disabledAfter={new Date()}
										/>
									</div>
								)}
							</>
						</div>
					)}
				</AnalyticsPageHero>

				<div className={'p-10 bg-background w-full min-h-[500px]'}>
					{hasWidgets && (
						<div className={''}>
							<div className={'mt-[0px]'}>
								<div className={'grid grid-cols-2 gap-10'}>
									{/*--- Widget Performance ---*/}
									<WidgetPerformance />

									{/*--- AI Assistant Performance ---*/}
									{agentIds?.length > 0 && (
										<AgentPerformance />
									)}
									{!agentIds?.length > 0 && (
										<NoAgentsPlaceholder />
									)}
								</div>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default AnalyticsPage;
