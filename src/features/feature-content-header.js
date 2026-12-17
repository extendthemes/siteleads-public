import { SaveButton } from '@siteleads/controls';
import {
	IS_AI_AVAILABLE,
	getAssetPath,
	getSearchParam,
	updateSearchParam,
} from '@siteleads/utils';
import { useDataHelper, usePageData, usePluginData } from '@siteleads/core';
import { useMemo, useCallback, useState, useEffect } from '@wordpress/element';
import { Button, Modal, Icon } from '@wordpress/components';
import _ from 'lodash';
import { __ } from '@wordpress/i18n';
import { ArrowNext, ArrowPrev, Square } from '@siteleads/icons';
import classnames from 'classnames';
import { widgetTemplate } from '@siteleads/admin-pages/pages/config';

const widgetFlowSteps = [
	{
		label: __('Channel Selection', 'siteleads'),
		path: 'channel-selection',
		position: 1,
	},
	{
		label: __('Visual Customization', 'siteleads'),
		path: 'customization',
		position: 2,
	},
	{
		label: __('Targeting & Display Triggers', 'siteleads'),
		path: 'targeting-and-triggers',
		position: 3,
	},
	{
		label: __('AI Assistant Settings', 'siteleads'),
		path: 'agent-settings',
		position: 4,
	},
];

const agentFlowSteps = [
	{
		label: __('AI Assistant Settings', 'siteleads'),
		path: 'agent-settings',
		position: 1,
	},
	{
		label: __('Visual Customization', 'siteleads'),
		path: 'customization',
		position: 2,
	},
	{
		label: __('Targeting & Display Triggers', 'siteleads'),
		path: 'targeting-and-triggers',
		position: 3,
	},
	{
		label: __('Channel Selection', 'siteleads'),
		path: 'channel-selection',
		position: 4,
	},
];

const ProVersionModal = ({ showModal, onClose }) => {
	if (!showModal) {
		return null;
	}

	return (
		<Modal
			title={__('Pro Version', 'siteleads')}
			onRequestClose={onClose}
			className={'siteleads-pro-version-modal'}
			shouldCloseOnClickOutside={true}
			shouldCloseOnEsc={true}
			__experimentalHideHeader={true}
		>
			<div className="siteleads-pro-card-container">
				<div className="siteleads-pro-header">
					<h1>
						{__(
							'Multiple chat widgets are a PRO feature',
							'siteleads'
						)}
					</h1>
					<p>
						{__(
							"We're putting the finishing touches on our Pro version with advanced multi-widget support, custom styling, analytics, and more.",
							'siteleads'
						)}
					</p>
				</div>

				<section className="siteleads-pro-cta-section">
					<h3>
						{__(
							'BE THE FIRST TO KNOW WHEN WE LAUNCH!',
							'siteleads'
						)}
					</h3>
					<p>
						{__('Enter your email below to receive a', 'siteleads')}{' '}
						<strong>
							{__('20% early bird discount', 'siteleads')}
						</strong>{' '}
						{__('when Pro becomes available.', 'siteleads')}
					</p>
				</section>

				<div className="siteleads-pro-form-container">
					<input
						type="email"
						placeholder={__(
							'example@email.com - custom input with button component',
							'siteleads'
						)}
					/>
					<button>{__('Get My Discount', 'siteleads')}</button>
				</div>
			</div>
		</Modal>
	);
};

const FeatureContentHeader = (props) => {
	const { title } = props;
	const {
		currentWidgetId,
		pluginData,
		pluginDataHasChanges,
		onChangePluginData,
	} = usePluginData();
	const {
		currentPage,
		changePageTo,
		setCurrentWidgetId,
		setIsEditingWidget,
		isCreateAgentModalOpen,
		setIsCreateAgentModalOpen,
		setCreateAgentSource,
	} = usePageData();
	const { dataHelper } = useDataHelper();
	const [showProModal, setShowProModal] = useState(false);
	const isTryingAgent = dataHelper.getProp('isTryingAgent', null);
	const hasAiAgent =
		IS_AI_AVAILABLE &&
		!!dataHelper.getProp('channels.aiAgent.chatbotData.id', false);
	const [steps, setSteps] = useState([]);
	const page = getSearchParam('page');

	useEffect(() => {
		if (isTryingAgent !== null) {
			setSteps(isTryingAgent ? agentFlowSteps : widgetFlowSteps);
		}
	}, [isTryingAgent]);

	const ids = _.get(pluginData, 'widgets.props.ids', []);

	const showSaveButton = useMemo(
		() =>
			page === 'siteleads' &&
			currentPage &&
			!['welcome', 'widgets'].includes(currentPage.path),
		[currentPage]
	);

	const unsetCurrentWidget = useCallback(() => {
		_.unset(pluginData, currentWidgetId);
		//_.set(pluginData, 'currentWidgetId', null);

		onChangePluginData(pluginData, { withSave: true, shouldNotify: false });
	}, [currentWidgetId, pluginData, onChangePluginData]);

	/*const onCancel = useCallback(() => {
		removeSearchParam('widgetId');
		removeSearchParam('action');

		if (!isEditingWidget) {
			unsetCurrentWidget();
		}
		const hasWidgets = _.get(pluginData, 'widgets.props.ids');

		if (hasWidgets?.length > 0) {
			changePageTo('widgets');
		} else {
			changePageTo('welcome');
		}
	}, [pluginData, unsetCurrentWidget, isEditingWidget]);
*/

	const createCopyOfWidgetTemplate = useCallback(() => {
		const newId = `widget-${Date.now()}`;

		//const defaultData = _.get(pluginData, 'widgetTemplate', {});
		_.set(pluginData, newId, widgetTemplate);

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

	// TODO: needs update for 4 steps now
	const onNavigateSteps = (type = 'next') => {
		const min = 1; // isTryingAgent || hasAiAgent ? 1 : 2;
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
		<header
			className={classnames('kubio-feature-content-header', {
				'--no-agent': !hasAiAgent,
			})}
		>
			<img
				src={getAssetPath('/icons/logo.svg')}
				alt="Logo"
				width={122}
				height={39}
			/>

			{currentPage?.step > 0 && (
				<div className={'siteleads-header-steps-container'}>
					{steps.map((step, index) => {
						/*						if (
							(!activeChannels?.includes('aiAgent') &&
								key * 1 === 1) ||
							(isTryingAgent && key * 1 === 2)
						) {
							return null;
						}*/

						return (
							<a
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
				{currentPage?.step > 0 && (
					<div
						className={
							'siteleads-header-buttons-container__steps-navigation'
						}
					>
						<a
							href="javascript:void(0)"
							onClick={() => onNavigateSteps('prev')}
							disabled={currentPage?.position < 2}
						>
							<Icon icon={ArrowPrev} size={14} />
						</a>
						<a
							href="javascript:void(0)"
							onClick={() => onNavigateSteps()}
							disabled={currentPage?.position > 3}
						>
							<Icon icon={ArrowNext} size={14} />
						</a>
					</div>
				)}

				{currentPage.path === 'widgets' && (
					/*selected !== 'welcome-tab' &&*/
					<>
						<Button
							variant={'primary'}
							onClick={onCreateWidget}
							//disabled={ids?.length > 0}
						>
							{__('Create widget', 'siteleads')}
						</Button>
						{IS_AI_AVAILABLE && (
							<Button
								variant={'primary'}
								className={
									'ai-button siteleads__button--gradient'
								}
								onClick={() => {
									setCreateAgentSource(currentPage.path);
									setIsCreateAgentModalOpen(true);
								}}
							>
								{__('Create AI Assistant', 'siteleads')}
							</Button>
						)}
					</>
				)}
				{(showSaveButton || pluginDataHasChanges) &&
					!['welcome', 'widgets'].includes(currentPage.path) &&
					!isCreateAgentModalOpen && (
						<SaveButton
							afterSave={() => {
								/*setCurrentWidgetId(null);
								changePageTo('widgets');*/
							}}
							className={
								'siteleads-save-widget-button --use-secondary-color'
							}
						/>
					)}
			</div>

			<ProVersionModal
				showModal={showProModal}
				onClose={() => setShowProModal(false)}
			/>
		</header>
	);
};

export { FeatureContentHeader };
