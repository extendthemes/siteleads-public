import classnames from 'classnames';
import { partial, noop, find } from 'lodash';
import { useEffect, useState, useCallback } from '@wordpress/element';
import { useInstanceId } from '@wordpress/compose';
import { NavigableMenu, Button } from '@wordpress/components';
import { usePluginData } from '@siteleads/core';
import _ from 'lodash';
import { getAssetPath } from '@siteleads/utils';

const TabButton = ({ tabId, onClick, children, selected, ...rest }) => (
	<Button
		role="tab"
		tabIndex={selected ? null : -1}
		aria-selected={selected}
		id={tabId}
		onClick={onClick}
		{...rest}
	>
		{children}
	</Button>
);

const TabPanel = ({
	className,
	children,
	tabs,
	initialTabName,
	currentTab,
	orientation = 'horizontal',
	activeClass = 'is-active',
	onSelect = noop,
	beforeTabContent = null,
	beforeTabButtons = null,
}) => {
	const {
		pluginData,
		pluginDataHasChanges,
		isSaving,
		currentWidgetId,
		onChangePluginData,
		isEditingWidget,
		setIsEditingWidget,
	} = usePluginData();
	const instanceId = useInstanceId(TabPanel, 'tab-panel');
	const [selected, setSelected] = useState(
		initialTabName || (tabs.length > 0 ? tabs[0].name : null)
	);

	const ids = _.get(pluginData, 'widgets.props.ids', []);

	const handleClick = (tabKey) => {
		setSelected(tabKey);
		onSelect(tabKey);
	};

	useEffect(() => {
		const tabsKeys = tabs.map(({ name }) => name);
		if (tabsKeys.includes(currentTab)) {
			setSelected(currentTab);
		}
	}, [currentTab]);

	const onNavigate = (childIndex, child) => {
		child.click();
	};

	const selectedTab = find(tabs, { name: selected });
	const selectedId = `${instanceId}-${selectedTab.name}`;
	const showCreateButton = ['welcome-tab', 'widgets-tab'].includes(
		selectedTab.name
	);

	const unsetCurrentWidget = useCallback(() => {
		_.unset(pluginData, currentWidgetId);
		//_.set(pluginData, 'currentWidgetId', null);

		onChangePluginData(pluginData, { withSave: true, shouldNotify: false });
	}, [currentWidgetId, pluginData, onChangePluginData]);

	const onCancel = useCallback(() => {
		if (!isEditingWidget) {
			unsetCurrentWidget();
		}
		setIsEditingWidget(false);

		const hasWidgets = _.get(pluginData, 'widgets.props.ids');

		if (hasWidgets?.length > 0) {
			handleClick('widgets-tab');
		} else {
			handleClick('welcome-tab');
		}
	}, [pluginData, selected, unsetCurrentWidget, isEditingWidget]);

	return (
		<div className={className}>
			<header className="kubio-feature-content-header">
				<img src={getAssetPath('/icons/logo.svg')} alt="Logo" />

				{/*<div className={'siteleads-header-buttons-container'}>
					{!showCreateButton && (
						<Button
							variant={'secondary'}
							onClick={onCancel}
						>
							Cancel
						</Button>
					)}

					{showCreateButton && !ids?.length && (
						<Button
							variant={'primary'}
							onClick={() => setSelected('create-widget-tab')}
						>
							{__('Create widget', 'siteleads')}
						</Button>
					)}
					{(!showCreateButton || pluginDataHasChanges) &&
						!isSaving && (
							<SaveButton
								selectedTabName={selectedTab.name}
								onPublish={() => setSelected('widgets-tab')}
							/>
						)}
				</div>*/}
			</header>

			<div className={'components-tab-panel__tabs-outer'}>
				<NavigableMenu
					role="tablist"
					orientation={orientation}
					onNavigate={onNavigate}
					className="components-tab-panel__tabs siteleads-inspector-tabs"
				>
					{beforeTabButtons}
					{tabs
						.filter((tab) => !tab?.hideTab)
						.map((tab) => (
							<TabButton
								className={classnames(
									'components-tab-panel__tabs-item',
									tab.className,
									{
										[activeClass]: tab.name === selected,
									}
								)}
								tabId={`${instanceId}-${tab.name}`}
								aria-controls={`${instanceId}-${tab.name}-view`}
								selected={tab.name === selected}
								key={tab.name}
								onClick={partial(handleClick, tab.name)}
							>
								{typeof tab.title === 'function'
									? tab.title()
									: tab.title}
							</TabButton>
						))}
				</NavigableMenu>
			</div>
			{beforeTabContent}
			{selectedTab && (
				<div
					aria-labelledby={selectedId}
					role="tabpanel"
					id={`${selectedId}-view`}
					className={classnames(
						'components-tab-panel__tab-content',
						selectedTab.className
					)}
				>
					{children({ ...selectedTab, changeTab: handleClick })}
				</div>
			)}
		</div>
	);
};
export { TabPanel };
