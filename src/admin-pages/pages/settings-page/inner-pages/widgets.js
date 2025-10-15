import { useDataHelper, usePageData, usePluginData } from '@site-leads/core';
import { useCallback, useEffect } from '@wordpress/element';
import _ from 'lodash';
import { removeSearchParam, updateSearchParam } from '@site-leads/utils';
import WidgetsTable from '@site-leads/admin-pages/pages/settings-page/components/widgets-table/widgets-table';

function WidgetsInnerPage() {
	const { dataHelper } = useDataHelper();
	const { pluginData, onChangePluginData } = usePluginData();
	const {
		changePageTo,
		currentPage,
		setIsEditingWidget,
		setCurrentWidgetId,
	} = usePageData();
	const widgetIds = dataHelper.getProp('ids', []);

	useEffect(() => {
		removeSearchParam('widgetId');
		removeSearchParam('action');
	}, [currentPage]);

	const onDelete = (id) => {
		if (!confirm('Are you sure you want to delete this widget?')) {
			return;
		}

		//const newPluginData = _.cloneDeep(pluginData);
		const newWidgetIds =
			widgetIds?.filter?.((widgetId) => widgetId !== id) || [];
		_.set(pluginData, 'widgets.props.ids', newWidgetIds);
		_.unset(pluginData, id);

		setCurrentWidgetId(null);

		onChangePluginData(pluginData, { withSave: true });

		if (newWidgetIds.length === 0) {
			changePageTo('welcome');
		}
	};

	const onEdit = useCallback(
		(id) => {
			setIsEditingWidget(true);

			updateSearchParam('widgetId', id);
			updateSearchParam('action', 'edit');

			changePageTo('channel-selection');
		},
		[changePageTo, setIsEditingWidget]
	);

	const onToggle = useCallback(
		(id, newValue) => {
			_.set(pluginData, `${id}.props.isEnabled`, newValue);
			onChangePluginData(pluginData, { withSave: true });
		},
		[pluginData]
	);

	return (
		<>
			<WidgetsTable ids={widgetIds} {...{ onToggle, onEdit, onDelete }} />
		</>
	);
}

export default WidgetsInnerPage;
