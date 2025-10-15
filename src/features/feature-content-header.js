import { SaveButton } from '@site-leads/controls';
import {
	getAssetPath,
	getSearchParam,
	updateSearchParam,
} from '@site-leads/utils';
import { useDataHelper, usePageData, usePluginData } from '@site-leads/core';
import { useMemo, useCallback } from '@wordpress/element';
import { Icon } from '@wordpress/components';
import _ from 'lodash';
import { Square } from '@site-leads/icons';
import classnames from 'classnames';

const widgetFlowSteps = [
	{ label: 'Channel Selection', path: 'channel-selection', position: 1 },
	{ label: 'Visual Customization', path: 'customization', position: 2 },
];

const FeatureContentHeader = () => {
	const { pluginData, pluginDataHasChanges, onChangePluginData } =
		usePluginData();
	const {
		currentPage,
		changePageTo,
		setCurrentWidgetId,
		setIsEditingWidget,
	} = usePageData();
	const { dataHelper } = useDataHelper();

	const widgetIds = dataHelper.getProp('ids', []);

	const steps = widgetFlowSteps;
	const page = getSearchParam('page');

	const showSaveButton = useMemo(
		() =>
			page === 'site-leads' &&
			currentPage &&
			!['welcome', 'widgets'].includes(currentPage.path),
		[currentPage, page]
	);

	const createCopyOfWidgetTemplate = useCallback(() => {
		const newId = `widget-${Date.now()}`;

		const defaultData = _.get(pluginData, 'widgetTemplate', {});
		_.set(pluginData, newId, defaultData);

		onChangePluginData(pluginData);

		return newId;
	}, [pluginData, onChangePluginData]);

	const onCreateWidget = () => {
		const newId = createCopyOfWidgetTemplate();
		setCurrentWidgetId(newId);

		updateSearchParam('action', 'create');
		updateSearchParam('widgetId', newId);

		setIsEditingWidget(false);
		changePageTo('channel-selection');
	};

	const onNavigateSteps = (type = 'next') => {
		const min = 1;
		const currentStep = steps.find(
			(step) => step.path === currentPage.path
		);

		if (type === 'next' && currentStep?.position < 4) {
			changePageTo(steps[currentStep.position].path);
		} else if (type === 'prev' && currentPage?.step > min) {
			changePageTo(steps[currentStep.position - 2].path);
		}
	};

	return (
		<header className={classnames('siteleads-feature-content-header')}>
			<img
				src={getAssetPath('/icons/logo.svg')}
				alt="Logo"
				width={122}
				height={39}
			/>

			{currentPage?.step > 0 && (
				<div className={'siteleads-header-steps-container'}>
					{steps.map((step, index) => {
						return (
							// eslint-disable-next-line jsx-a11y/anchor-is-valid, jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
							<a
								key={step.path}
								className={classnames(
									`siteleads-header-step-${step?.path}`,
									{
										active: currentPage.path === step.path,
									}
								)}
								onClick={() => {
									changePageTo(step.path);
								}}
							>
								<Icon icon={Square} size={22} />
								{step.label}
							</a>
						);
					})}
				</div>
			)}

			<div className={'siteleads-header-buttons-container'}>
				{(showSaveButton || pluginDataHasChanges) &&
					!['welcome', 'widgets'].includes(currentPage.path) && (
						<SaveButton
							className={
								'siteleads-save-widget-button --use-secondary-color'
							}
						/>
					)}
			</div>
		</header>
	);
};

export { FeatureContentHeader };
