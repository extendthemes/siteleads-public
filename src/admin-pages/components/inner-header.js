import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import {
	getAssetPath,
	getSearchParam,
	updateSearchParam,
} from '@siteleads/utils';
import { useDataHelper, usePageData, usePluginData } from '@siteleads/core';
import { SaveButton } from '@siteleads/controls';
import { Button } from '@siteleads/shadcn-ui/components/ui/button.jsx';
import Toggle from '@siteleads/shadcn-ui/components/wrapped/toggle';
import { toast } from 'sonner';
import { Send } from 'lucide-react';
import _ from 'lodash';
import { ProFeature } from './pro-feature';
import { PRO_FEATURES } from './pro-features/utils';
import { openProModal } from './pro-features/pro-modal';

const widgetEditInnerPages = [
	'channel-selection',
	'visual-customization',
	'targeting-and-triggers',
	'agent-settings',
];

const widgetListingInnerPages = ['widgets', 'welcome'];

const InnerHeader = () => {
	const {
		isReady,
		initNewWidget,
		pluginData,
		hasWidgets,
		hasAgents,
		isSaving,
		firstWidgetId,
	} = usePluginData();
	const {
		currentPage,
		changePageTo,
		currentWidgetId,
		setCurrentWidgetId,
		setIsEditingWidget,
		setIsCreateAgentModalOpen,
		setCreateAgentSource,
	} = usePageData();
	const { dataHelper } = useDataHelper();
	const page = getSearchParam('page');
	const status = dataHelper.getProp('isEnabled', null);
	const publishDate = dataHelper.getProp('publishedAt', false);

	const onCreateWidget = async () => {
		const newId = await initNewWidget({
			withSave: true,
			beforeSave: (id) => {
				setCurrentWidgetId(id);
				changePageTo('channel-selection');
				setIsEditingWidget(false);
			},
		});

		updateSearchParam('action', 'create');
		updateSearchParam('widgetId', newId);
	};

	const widgetEditButton = (
		<>
			{isReady && !publishDate && (
				<SaveButton
					label={__('Save & Publish', 'siteleads')}
					icon={<Send className={'text-white mr-0.5 '} size={16} />}
					variant={'contrast'}
					alwaysEnable={true}
					beforeSave={() => {
						_.set(
							pluginData,
							`${currentWidgetId}.props.isEnabled`,
							true
						);
						_.set(
							pluginData,
							`${currentWidgetId}.props.publishedAt`,
							new Date().toISOString()
						);
						return true; // can continue saving
					}}
					afterSave={() => {
						// If we are creating a new widget, we need to change the action to edit so that the widget is saved properly.
						const action = getSearchParam('action');
						if (action === 'create') {
							updateSearchParam('action', 'edit');
						}
						const innerPage = getSearchParam('inner_page');
						//Here we instantly receive a success notification, it works on plugin but not when using iframes that wait for
						// the response of the servers. Also the iframe sends a toast after finish request so this is not needed.
						if (innerPage !== 'agent-settings') {
							toast.success(
								__('Saved successfully', 'siteleads')
							);
						}
					}}
				/>
			)}
			{isReady && publishDate && (
				<Toggle
					label={'Status'}
					className={'gap-2.5'}
					options={[
						{
							label: __('Published', 'siteleads'),
							value: 'published',
						},
						{ label: __('Draft', 'siteleads'), value: 'draft' },
					]}
					value={
						status !== null
							? status
								? 'published'
								: 'draft'
							: null
					}
					orientation={'horizontal'}
					isSingleValue={true}
					onChange={(value) =>
						dataHelper.setProp('isEnabled', value === 'published')
					}
					disabled={isSaving}
				/>
			)}
			<SaveButton
				afterSave={() => {
					// If we are creating a new widget, we need to change the action to edit so that the widget is saved properly.
					const action = getSearchParam('action');
					if (action === 'create') {
						updateSearchParam('action', 'edit');
					}
					const innerPage = getSearchParam('inner_page');
					if (innerPage !== 'agent-settings') {
						toast.success(__('Saved successfully', 'siteleads'));
					}
				}}
				className={'siteleads-save-widget-button --use-secondary-color'}
			/>
		</>
	);

	const widgetCreateButtons = (
		<>
			<Button
				variant={'assistant'}
				onClick={() => {
					if (hasAgents) {
						return openProModal(PRO_FEATURES.agents_add_more);
					}

					if (firstWidgetId) {
						setCurrentWidgetId(firstWidgetId);
						return setTimeout(() => {
							setCreateAgentSource('external');
							setIsCreateAgentModalOpen(true);
						}, 0);
					}

					setCreateAgentSource('external');
					setIsCreateAgentModalOpen(true);
				}}
			>
				{__('Create AI Assistant', 'siteleads')}
			</Button>

			<ProFeature
				component={Button}
				variant={'widget'}
				onClick={onCreateWidget}
				skipProFeatureCheck={!hasWidgets}
				modalProps={PRO_FEATURES.widgets_add_more}
			>
				{__('Create Contact Widget', 'siteleads')}
			</ProFeature>
		</>
	);

	const isWidgetCreationPage =
		page === 'siteleads' &&
		currentPage &&
		widgetEditInnerPages.includes(currentPage.path);

	const isWidgetListingPage =
		page === 'siteleads' &&
		currentPage &&
		widgetListingInnerPages.includes(currentPage.path);

	return (
		<div
			className={
				'siteleads-inner-header sticky top-[32px] z-50 flex items-center h-20 bg-background px-[40px] justify-between shadow-sm'
			}
		>
			<img
				src={getAssetPath('/icons/logo.svg')}
				width={148}
				height={25}
				alt="Logo"
			/>

			<div className={'buttons flex gap-4.5'}>
				{isWidgetCreationPage && widgetEditButton}
				{isWidgetListingPage && widgetCreateButtons}
			</div>
		</div>
	);
};

export default withErrorBoundary(InnerHeader);
