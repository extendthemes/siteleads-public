import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { Card, CardContent } from '@siteleads/shadcn-ui/components/ui/card';
import { InputTextWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/input-text-with-path';
import { ToggleWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/toggle-with-path';
import { showOnOptions } from '@siteleads/admin-pages/pages/dashboard/inner-pages/1-channel-selection/config';
import { useDataHelper, usePageData } from '@siteleads/core';
import { useValidationContext } from '@siteleads/admin-pages/pages/context';
import useWatchForError from '@siteleads/admin-pages/hooks/use-watch-for-error';
import { cn } from '@siteleads/shadcn-ui/lib/utils';

const CommonTabSettings = () => {
	const { dataHelper } = useDataHelper();
	const { currentPage } = usePageData();
	const { getPageFieldError } = useValidationContext();
	const widgetName = dataHelper.getProp('name');
	const widgetNameError = getPageFieldError('common', 'props.name');

	useWatchForError(
		'common',
		'props.name',
		() => {
			const isValid = widgetName && widgetName?.length > 0;

			if (!isValid) {
				return __('Widget name is required.', 'siteleads');
			}

			return false;
		},
		[widgetName, currentPage]
	);

	const onChangeShowOn = (values) => {
		if (values.length === 0) {
			alert('At least one option must be selected.');
			return;
		}

		dataHelper.setProp('showOn', values, { mergeData: false });
	};

	return (
		<Card
			className={cn(
				'rounded-2xl shadow border border-muted w-full max-w-full p-6'
			)}
		>
			<CardContent className="p-0">
				<div className="flex flex-wrap wp-lg:flex-nowrap gap-2.5">
					<InputTextWithPath
						label={'Widget name *'}
						name={'widgetName'}
						id={'widget-name'}
						path={'name'}
						type={'props'}
						errors={widgetNameError}
						maxLength={50}
						tooltipText={__(
							'Internal name used to identify this widget in your dashboard.',
							'siteleads'
						)}
					/>

					<ToggleWithPath
						label={__('Show on', 'siteleads')}
						description={__(
							'Controls which devices can see this widget. Overrides individual channel settings.',
							'siteleads'
						)}
						options={showOnOptions}
						path={'showOn'}
						type={'props'}
						onChange={onChangeShowOn}
						orientation={'vertical'}
						mergeData={false}
					/>
				</div>
			</CardContent>
		</Card>
	);
};

export default withErrorBoundary(CommonTabSettings);
