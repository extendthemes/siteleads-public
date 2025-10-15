import {
	createContext,
	memo,
	useContext,
	useMemo,
	useState,
	useEffect,
	useCallback,
} from '@wordpress/element';
import { getSearchParam, updateSearchParam } from '@site-leads/utils';

const PageDataContext = createContext({});

const PageDataContextWrapper = memo(
	({ parentPage, pages, initialPage, children }) => {
		const [currentPage, setCurrentPage] = useState(null);
		const [currentWidgetId, setCurrentWidgetId] = useState();
		const [isEditingWidget, setIsEditingWidget] = useState(false);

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
			if (!!widgetId && currentWidgetId !== widgetId) {
				setCurrentWidgetId(widgetId);
			}
		}, [currentPage, currentWidgetId]);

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
				const page = pages.find((p) => p.path === newPage);
				if (page) {
					setCurrentPage(page);
				} else {
					console.error(newPage, 'not found in router');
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
			};
		}, [
			changePageTo,
			currentPage,
			currentWidgetId,
			isEditingWidget,
			parentPage,
		]);

		return (
			<PageDataContext.Provider value={contextValue}>
				{children}
			</PageDataContext.Provider>
		);
	}
);

const usePageData = () => {
	return useContext(PageDataContext);
};

export { PageDataContextWrapper, usePageData };
