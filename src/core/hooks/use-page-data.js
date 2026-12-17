import {
	createContext,
	memo,
	useContext,
	useMemo,
	useState,
	useEffect,
	useCallback,
} from '@wordpress/element';
import { getSearchParam, updateSearchParam } from '@siteleads/utils';
import { usePluginData } from '@siteleads/core';
import { openProModal } from '@siteleads/admin-pages/components/pro-features/pro-modal';
import { PRO_FEATURES } from '@siteleads/admin-pages/components/pro-features/utils';

const PageDataContext = createContext({});

const PageDataContextWrapper = memo(({ parentPage, pages, children }) => {
	const { pluginData } = usePluginData();

	const [currentPage, setCurrentPage] = useState(null);
	const [currentWidgetId, setCurrentWidgetId] = useState(null);
	const [isEditingWidget, setIsEditingWidget] = useState(false);
	const [isCreateAgentModalOpen, setIsCreateAgentModalOpenBase] =
		useState(false);
	const [createAgentSource, setCreateAgentSource] = useState(null);
	const [modalDataChanged, setModalDataChanged] = useState(false);
	const [agentDirtyData, setAgentDirtyDataBase] = useState(null);
	const [isRedirecting, setIsRedirecting] = useState(false);
	const [activeDevice, setActiveDevice] = useState('desktop');

	/**
	 * Opens the "Create AI Assistant" modal. The AI Assistant is a PRO feature: in the free plugin
	 * every "Create AI Assistant" button opens the upgrade modal instead.
	 */
	const setIsCreateAgentModalOpen = useCallback((isOpen) => {
		if (isOpen) {
			openProModal(PRO_FEATURES.ai_assistant);
		}
	}, []);

	const setAgentDirtyData = useCallback(async (data) => {
		if (!data || !data.agentId || !data.settings) {
			data = null;
		}

		setAgentDirtyDataBase(data);
	}, []);

	useEffect(() => {
		const innerPage = getSearchParam('inner_page');
		if (innerPage) {
			const page = getPageByPath(innerPage);
			setCurrentPage(page);
		} else {
			setCurrentPage(pages?.[0]);
		}
	}, []);

	// Update inner_page param when page is changing
	useEffect(() => {
		if (!currentPage) {
			return;
		}

		updateSearchParam('inner_page', currentPage.path);
	}, [currentPage]);

	// Handle widgetId changes
	useEffect(() => {
		const widgetId = getSearchParam('widgetId');
		if (
			!!widgetId &&
			pluginData?.[widgetId] &&
			currentWidgetId !== widgetId
		) {
			setCurrentWidgetId(widgetId);
		}
	}, [currentPage, currentWidgetId, pluginData]);

	// Handle action changes
	useEffect(() => {
		const action = getSearchParam('action');
		if (!!action) {
			setIsEditingWidget(action !== 'create');
		}
	}, []);

	const getPageByPath = (path) => {
		const page = pages.find((p) => p.path === path);

		return page;
	};

	const changePageTo = useCallback(
		(newPage) => {
			const page = pages.find((page) => page.path === newPage);
			if (page) {
				setCurrentPage(page);
			}
		},
		[pages]
	);

	const contextValue = useMemo(() => {
		return {
			parentPage,
			currentPage,
			changePageTo,
			currentWidgetId,
			setCurrentWidgetId,
			isEditingWidget,
			setIsEditingWidget,
			isCreateAgentModalOpen,
			setIsCreateAgentModalOpen,
			createAgentSource,
			setCreateAgentSource,
			modalDataChanged,
			setModalDataChanged,
			agentDirtyData,
			setAgentDirtyData,
			isRedirecting,
			setIsRedirecting,
			activeDevice,
			setActiveDevice,
		};
	}, [
		changePageTo,
		createAgentSource,
		currentPage,
		currentWidgetId,
		isCreateAgentModalOpen,
		isEditingWidget,
		modalDataChanged,
		parentPage,
		setCurrentWidgetId,
		setCreateAgentSource,
		setModalDataChanged,
		agentDirtyData,
		setAgentDirtyData,
		isRedirecting,
		setIsRedirecting,
		activeDevice,
		setActiveDevice,
	]);

	return (
		<PageDataContext.Provider value={contextValue}>
			{children}
		</PageDataContext.Provider>
	);
});

const usePageData = () => {
	return useContext(PageDataContext);
};

export { PageDataContextWrapper, usePageData };
