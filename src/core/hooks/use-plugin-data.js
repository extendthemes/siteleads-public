import { useDispatch, useSelect } from '@wordpress/data';
import {
	createContext,
	memo,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
} from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import _ from 'lodash';
import { useSiteLeadsNotices } from '../notices';
import {
	convertObjectsToArrays,
	getAgentIds,
	getSearchParam,
} from '@siteleads/utils';
import { widgetTemplate } from '@siteleads/admin-pages/pages/config';
import { diff } from 'deep-object-diff';
import { WIDGET_DRAFT_KEY } from '@siteleads/constants';
import { setPreviewDataDebounced } from '@siteleads/admin-pages/pages/utils';

const PluginDataContext = createContext({
	value: {},
	onChange: _.noop,
});

const siteLeadsDataPostType = window.siteLeadsUtils.siteLeadsDataPostType;

// TODO: @alsestac maybe add logic to detect edited data

const PluginDataContextWrapper = memo(({ children }) => {
	const [localPluginData, setLocalPluginData] = useState({});
	const [isSaving, setIsSaving] = useState(false);
	const [isEditingWidget, setIsEditingWidget] = useState(false);
	const [prevPluginDataDiff, setPrevPluginDataDiff] = useState(null);

	const {
		pluginDataEntity,
		pluginDataHasChanges,
		pluginDataEntityChanges,
		pluginDataSaved,
	} = useSelect((select) => {
		const {
			getEntityRecords,
			getEditedEntityRecord,
			getEntityRecordEdits,
		} = select('core');

		const entityRecords =
			getEntityRecords('postType', siteLeadsDataPostType) || [];
		const entityRecord = _.get(entityRecords, 0);
		if (!entityRecord) {
			return {};
		}
		const pluginDataEntity = getEditedEntityRecord(
			'postType',
			siteLeadsDataPostType,
			entityRecord.id
		);

		const pluginDataHasChanges = getEntityRecordEdits(
			'postType',
			siteLeadsDataPostType,
			pluginDataEntity?.id
		);

		return {
			pluginDataSaved: entityRecord,
			pluginDataEntity,
			pluginDataHasChanges: !_.isEmpty(pluginDataHasChanges)
				? true
				: false,
			pluginDataEntityChanges: pluginDataHasChanges,
		};
	}, []);

	const { saveEditedEntityRecord, editEntityRecord } = useDispatch('core');

	const { createSuccessSiteLeadsNotice, createErrorSiteLeadsNotice } =
		useSiteLeadsNotices();

	const pluginData = useMemo(() => {
		try {
			const content = _.get(pluginDataEntity, 'content', '{}');
			const parsedContent = JSON.parse(content);
			const fixedParsedContent = convertObjectsToArrays(parsedContent);
			return fixedParsedContent;
		} catch (e) {
			return {};
		}
	}, [pluginDataEntity]);

	useEffect(() => {
		if (!_.isEqual(pluginData, localPluginData)) {
			setLocalPluginData(pluginData);
		}
	}, [localPluginData, pluginData]);

	const { pluginDataDiff = null, lastPluginDataDiff = null } = useMemo(() => {
		if (!pluginDataHasChanges || _.isEmpty(pluginDataEntityChanges)) {
			if (!pluginDataHasChanges) {
				setPrevPluginDataDiff(null);
			}
			return {};
		}

		const widgetId = getSearchParam('widgetId');
		if (!widgetId) {
			return {};
		}

		const savedData = JSON.parse(pluginDataSaved?.content?.raw)?.[widgetId];
		const changesData = JSON.parse(pluginDataEntityChanges.content)?.[
			widgetId
		];
		const changes = diff(savedData, changesData);

		// Remove props.formData from changes as they are temporary data
		_.unset(changes, 'props.formData');
		if (changes?.props && Object.keys(changes?.props ?? {}).length === 0) {
			_.unset(changes, 'props');
		}

		// Remove hash key from changes
		//_.unset(changes, 'hash');

		let lastChanges = prevPluginDataDiff;
		if (!_.isEmpty(changes)) {
			setPrevPluginDataDiff(changes);
			if (!_.isEqual(prevPluginDataDiff, changes)) {
				lastChanges = diff(prevPluginDataDiff, changes);
			}
		}

		const data = {
			pluginDataDiff: changes,
			lastPluginDataDiff: lastChanges,
		};

		return data;
	}, [pluginDataEntityChanges]);

	const isPendingRef = useRef(false);

	const onSave = useCallback(
		async ({ shouldNotify } = { shouldNotify: false }) => {
			setIsSaving(true);

			const updatedRecord = await saveEditedEntityRecord(
				'postType',
				siteLeadsDataPostType,
				pluginDataEntity?.id
			);

			if (shouldNotify) {
				if (updatedRecord) {
					createSuccessSiteLeadsNotice(
						__('Changes have been saved successfully!', 'siteleads')
					);
				} else {
					createErrorSiteLeadsNotice(
						__(
							'Changes have not been saved! A server error occurred.',
							'siteleads'
						)
					);
				}
			}

			setIsSaving(false);
			setIsEditingWidget(false);

			// Clean draft widget from localStorage
			localStorage.removeItem(WIDGET_DRAFT_KEY);
		},
		[
			createErrorSiteLeadsNotice,
			createSuccessSiteLeadsNotice,
			pluginDataEntity?.id,
			saveEditedEntityRecord,
		]
	);

	const onChange = useCallback(
		async (newContent, options = {}) => {
			if (isPendingRef.current) {
				return;
			}
			isPendingRef.current = true;

			const entity = pluginDataEntity;

			if (!entity?.id) {
				isPendingRef.current = false;
				return;
			}

			const newContentClone = _.cloneDeep(newContent);
			newContentClone.lastUpdate = Date.now();

			setLocalPluginData(newContentClone);

			setPreviewDataDebounced(newContentClone);

			await editEntityRecord(
				'postType',
				siteLeadsDataPostType,
				entity?.id,
				{
					content: JSON.stringify(newContentClone),
				}
			);

			if (options?.withSave) {
				await onSave({ shouldNotify: options?.shouldNotify });
			}

			isPendingRef.current = false;
		},
		[pluginDataEntity, editEntityRecord, onSave]
	);

	const creteNewWidget = useCallback(() => {
		const newId = `widget-${Date.now()}`;
		const widget = _.cloneDeep(widgetTemplate);

		const nextId =
			Object.keys(pluginData).filter((key) => key.startsWith('widget-'))
				.length + 1;

		return {
			id: newId,
			data: {
				...widget,
				props: {
					...widget.props,
					name: `Widget #${nextId}`,
				},
			},
		};
	}, [pluginData]);

	const initNewWidget = useCallback(
		({ withSave = false, beforeSave = null } = {}) => {
			if (!pluginDataEntity) {
				return;
			}

			const { id, data } = creteNewWidget();

			const newPluginData = {
				...pluginData,
				[id]: data,
			};

			if (!withSave) {
				onChange(newPluginData, {
					withSave,
					shouldNotify: false,
				});

				return id;
			}

			newPluginData.widgets.props.ids = [
				...(pluginData.widgets?.props?.ids || []),
				id,
			];

			beforeSave?.(id);

			return new Promise(async (resolve) => {
				await onChange(newPluginData, {
					withSave: true,
					shouldNotify: false,
				});
				resolve(id);
			});
		},
		[creteNewWidget, onChange, pluginData, pluginDataEntity]
	);

	const isReady = useMemo(() => !!pluginDataEntity, [pluginDataEntity]);
	const { hasWidgets, widgetIds, firstWidgetId, hasAgents } = useMemo(() => {
		const ids = _.get(pluginData, 'widgets.props.ids', []);

		const has = ids.length > 0;

		if (!has) {
			return {
				hasWidgets: false,
				widgetIds: [],
				firstWidgetId: null,
				hasAgents: false,
			};
		}

		const widgetsById = ids.reduce((acc, id) => {
			acc[id] = pluginData?.[id];
			return acc;
		}, {});

		return {
			hasWidgets: has,
			widgetIds: ids,
			firstWidgetId: ids?.[0] || null,
			hasAgents: getAgentIds(widgetsById)?.length > 0,
		};
	}, [pluginData]);

	const contextValue = useMemo(() => {
		return {
			isReady,
			pluginData,
			onChangePluginData: onChange,
			onSave,
			isSaving,
			pluginDataHasChanges,
			isEditingWidget,
			setIsEditingWidget,
			initNewWidget,
			pluginDataDiff,
			lastPluginDataDiff,
			hasWidgets,
			hasAgents,
			creteNewWidget,
			firstWidgetId,
			widgetIds,
		};
	}, [
		isReady,
		pluginData,
		onChange,
		onSave,
		isSaving,
		pluginDataHasChanges,
		isEditingWidget,
		initNewWidget,
		pluginDataDiff,
		lastPluginDataDiff,
		hasWidgets,
		hasAgents,
		creteNewWidget,
		firstWidgetId,
		widgetIds,
	]);

	return (
		<PluginDataContext.Provider value={contextValue}>
			{children}
		</PluginDataContext.Provider>
	);
});

const usePluginData = () => {
	return useContext(PluginDataContext);
};

export { usePluginData, PluginDataContextWrapper };
