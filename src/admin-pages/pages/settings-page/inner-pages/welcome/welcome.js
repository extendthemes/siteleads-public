import {
	smartFeatures,
	widgetTemplate,
} from '@site-leads/admin-pages/pages/settings-page/config';
import { usePageData, usePluginData } from '@site-leads/core';
import {
	getAssetPath,
	getSearchParam,
	updateSearchParam,
} from '@site-leads/utils';
import { Button } from '@wordpress/components';
import { useCallback, useEffect, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import _, { cloneDeep } from 'lodash';

function WelcomeInnerPage() {
	const { isReady, pluginData, onChangePluginData } = usePluginData();
	const { changePageTo, setIsEditingWidget, setCurrentWidgetId } =
		usePageData();
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		if (!pluginData?.widgets) {
			return;
		}

		const ids = _.get(pluginData, 'widgets.props.ids', []);

		if (ids?.length > 0) {
			changePageTo('widgets');
			return;
		}

		setIsLoading(false);
	}, [changePageTo, pluginData]);

	const onCreateWidget = () => {
		const newId = createCopyOfWidgetTemplate();
		setCurrentWidgetId(newId);

		updateSearchParam('action', 'create');
		updateSearchParam('widgetId', newId);

		setIsEditingWidget(false);
		changePageTo('channel-selection');
	};

	useEffect(() => {
		if (!isReady) {
			return;
		}

		// Clean dummy widgets created but never saved by user
		const keys = Object.keys(pluginData);
		const ids = _.get(pluginData, 'widgets.props.ids', []);
		const pattern = /^widget-\d+$/;
		keys.forEach((key) => {
			if (pattern.test(key) && ids?.length > 0 && !ids?.includes(key)) {
				delete pluginData[key];
			}
		});
		// end

		const newId = createCopyOfWidgetTemplate();

		if (newId) {
			setCurrentWidgetId(newId);
		}
	}, [isReady, pluginData?.currentWidgetId, setCurrentWidgetId]);

	const createCopyOfWidgetTemplate = useCallback(() => {
		const ids = _.get(pluginData, 'widgets.props.ids', []);
		if (ids.length > 0) {
			return;
		}

		let isGenerated = false;
		let newId = getSearchParam('widgetId');
		if (!newId) {
			newId = `widget-${Date.now()}`;
			isGenerated = true;
		}
		if (!isGenerated && newId && !pluginData[newId]) {
			return;
		}

		const defaultData = cloneDeep(widgetTemplate);
		_.set(pluginData, newId, defaultData);

		onChangePluginData(pluginData, { withSave: true });

		return newId;
	}, [pluginData, onChangePluginData]);

	if (isLoading) {
		return null;
	}

	return (
		<div className="siteleads__welcome-tab siteleads_container --large-container">
			<div className="siteleads__header">
				<h1>{__('Accelerate Your Revenue', 'siteleads')}</h1>
				<p>
					{__(
						'Engage visitors, qualify leads, and automate support with a WordPress-ready chat widget.',
						'siteleads'
					)}
				</p>
			</div>
			<div className="siteleads__cards-container">
				<div className="siteleads__card siteleads__card--smart">
					<img
						className="siteleads__card__image"
						src={getAssetPath('/images/smart-engagement.png')}
						alt={__('Smart Engagement Hub', 'siteleads')}
					/>
					<h2 className="siteleads__card__title">
						{__('Smart Engagement Hub', 'siteleads')}
					</h2>
					<p className="siteleads__card__subtitle">
						{__(
							'Conversion-optimized messaging widget',
							'siteleads'
						)}
					</p>
					<ul className="siteleads__list">
						{smartFeatures.map((feature) => (
							<li key={feature} className="siteleads__list__item">
								{feature}
							</li>
						))}
					</ul>
					<Button
						variant={'primary'}
						className="siteleads__button siteleads__button--dark"
						onClick={onCreateWidget}
					>
						{__('Create widget', 'siteleads')}
					</Button>
				</div>
			</div>
		</div>
	);
}

export default WelcomeInnerPage;
