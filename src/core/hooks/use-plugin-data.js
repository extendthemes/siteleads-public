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
import { convertObjectsToArrays } from '@site-leads/utils';

const PluginDataContext = createContext({
	value: {},
	onChange: _.noop,
});

const siteLeadsDataPostType = window.siteLeadsUtils.siteLeadsDataPostType;

const PluginDataContextWrapper = memo(({ children }) => {
	const [localPluginData, setLocalPluginData] = useState({});
	const [isSaving, setIsSaving] = useState(false);
	const [isEditingWidget, setIsEditingWidget] = useState(false);

	const { pluginDataEntity, pluginDataHasChanges } = useSelect((select) => {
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
			pluginDataEntity,
			pluginDataHasChanges: !_.isEmpty(pluginDataHasChanges)
				? true
				: false,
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

	const isPendingRef = useRef(false);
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
			setLocalPluginData(newContentClone);

			const newContentAsString = JSON.stringify(newContentClone);

			const record = {
				content: newContentAsString,
			};

			editEntityRecord(
				'postType',
				siteLeadsDataPostType,
				entity?.id,
				record
			);

			if (options?.withSave) {
				await onSave({ shouldNotify: options?.shouldNotify });
			}

			isPendingRef.current = false;
		},
		[isPendingRef, pluginDataEntity, pluginData, setLocalPluginData]
	);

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
		},
		[pluginDataEntity, saveEditedEntityRecord, setIsSaving]
	);

	const initNewWidget = useCallback(() => {
		const newId = `widget-${Date.now()}`;

		const defaultData = _.get(pluginData, 'widgetTemplate', {});
		_.set(pluginData, newId, defaultData);

		onChange(pluginData);

		return newId;
	}, [pluginData, onChange]);

	const contextValue = useMemo(() => {
		return {
			isReady: !!pluginDataEntity,
			pluginData,
			onChangePluginData: onChange,
			onSave,
			isSaving,
			pluginDataHasChanges,
			isEditingWidget,
			setIsEditingWidget,
			initNewWidget,
		};
	}, [
		pluginData,
		onChange,
		onSave,
		isSaving,
		pluginDataHasChanges,
		isEditingWidget,
		setIsEditingWidget,
		initNewWidget,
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
