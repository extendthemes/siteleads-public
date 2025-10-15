import { memo, useEffect, useState, useCallback } from '@wordpress/element';
import { usePageData, usePluginData } from '@site-leads/core';
import _ from 'lodash';
import { Button, Icon } from '@wordpress/components';
import { Save } from '@site-leads/icons';
import { __ } from '@wordpress/i18n';

const SaveButton = memo(({ className, afterSave }) => {
	const {
		onSave,
		isSaving,
		pluginDataHasChanges,
		pluginData,
		onChangePluginData,
	} = usePluginData();

	const {
		currentPage,
		currentWidgetId,
		isEditingWidget,
		changePageTo,
		setIsEditingWidget,
		setCurrentWidgetId,
	} = usePageData();

	const [localIsSaving, setIsLocalSaving] = useState(isSaving);

	useEffect(() => {
		if (isSaving !== localIsSaving) {
			setIsLocalSaving(isSaving);
		}
	}, [isSaving]);

	const noChannelIsSetAndActive = useCallback(() => {
		const channels = _.get(pluginData, `${currentWidgetId}.props.channels`);

		// TODO: Checked only if some is enabled, not checked for actual custom settings
		return !Object.keys(channels).some((key) => channels[key]?.enabled);
	}, [pluginData, currentWidgetId]);

	const hasValidationErrors = () => {
		const widget = _.get(pluginData, currentWidgetId);
		const widgetName = _.get(widget, 'props.name');

		if (!widgetName) {
			return 'No name provided for widget';
		}

		return '';
	};

	const onClick = useCallback(
		async (item) => {
			// Creating new widget
			let isNewWidget = false;
			if (!isEditingWidget && currentWidgetId) {
				isNewWidget = true;
				const { widgets } = pluginData;

				if (noChannelIsSetAndActive()) {
					if (
						!confirm('There is no channel set or active. Continue?')
					) {
						return;
					}
				}

				const ids = _.get(pluginData, 'widgets.props.ids');
				if (!(_.isArray(ids) ? ids : []).includes(currentWidgetId)) {
					_.set(pluginData, 'widgets.props.ids', [
						...(widgets.props.ids?.length ? widgets.props.ids : []),
						currentWidgetId,
					]);
				}
			} else if (pluginDataHasChanges) {
				const validationMessage = hasValidationErrors();
				if (validationMessage) {
					alert(validationMessage);
					return;
				}
			}

			if (item.value === 'save-exit') {
				if (isEditingWidget) {
					setIsEditingWidget(false);
				}
			}

			if (item.value === 'save-publish') {
				_.set(pluginData, `${currentWidgetId}.props.isEnabled`, true);
			}

			setIsLocalSaving(true);
			await onChangePluginData(pluginData, { withSave: true });

			if (item.value === 'save-exit') {
				if (isEditingWidget) {
					setIsEditingWidget(false);
				}
				setCurrentWidgetId(null);
				changePageTo('widgets');
			}

			afterSave?.();
		},
		[
			pluginDataHasChanges,
			pluginData,
			currentPage,
			isEditingWidget,
			setIsEditingWidget,
			currentWidgetId,
			noChannelIsSetAndActive,
			hasValidationErrors,
		]
	);

	return (
		<div className="siteleads__save-button">
			<Button
				variant="primary"
				className="siteleads__save-button__main-action"
				onClick={() => onClick({ value: 'save-exit' })}
			>
				<Icon icon={Save} size={18} />
				<span>{__('Save', 'siteleads')}</span>
			</Button>
		</div>
	);
});

export { SaveButton };
