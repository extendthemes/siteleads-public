import {
	createContext,
	memo,
	useContext,
	useMemo,
	useState,
	useCallback,
	useEffect,
} from '@wordpress/element';
import { useDataHelper, usePageData, usePluginData } from '@siteleads/core';
import _ from 'lodash';
import { toast } from 'sonner';
import { EVENT_TYPE } from '@siteleads/admin-pages/hooks/use-chatbot-integration';

const ValidationContext = createContext({});

const ValidationContextWrapper = memo(({ children }) => {
	const { dataHelper } = useDataHelper();
	const {
		pluginData,
		pluginDataHasChanges,
		onChangePluginData,
		pluginDataDiff,
	} = usePluginData();
	const {
		currentPage,
		currentWidgetId,
		isEditingWidget,
		changePageTo,
		setIsEditingWidget,
		setCurrentWidgetId,
	} = usePageData();
	const firstTimeSave = dataHelper.getProp('firstTimeSave');

	const [errors, setErrors] = useState({});
	const [showErrors, setShowErrors] = useState(false);

	useEffect(() => {
		if (showErrors) {
			setShowErrors(false);
		}
	}, [errors]);

	const setPageErrors = useCallback((name, pageErrors = []) => {
		const err = Array.isArray(pageErrors) ? pageErrors : [pageErrors];
		const validErrors = err.filter(
			(e) => e && typeof e === 'object' && 'field' in e && 'message' in e
		);
		setErrors((prev) => ({ ...prev, [name]: validErrors }));
	}, []);

	const getPageErrors = useCallback((name) => {
		return errors[name] || [];
	});

	const getPageErrorsByField = useCallback(
		(name) => {
			const pageErrors = (name && errors[name]) || [];
			return pageErrors.reduce((acc, error) => {
				acc[error.field] = error.message;
				return acc;
			}, {});
		},
		[errors]
	);

	const getPageFieldError = useCallback(
		(name, field) => {
			const list = getPageErrorsByField(name);
			return list[field];
		},
		[getPageErrorsByField]
	);

	const clearPageErrors = useCallback((name) => {
		setErrors((prev) => {
			if (!prev[name]) {
				return prev;
			}
			const next = { ...prev };
			delete next[name];
			return next;
		});
	}, []);

	const clearAllErrors = useCallback(() => {
		setErrors({});
	}, []);

	const clearPageFieldError = useCallback((name, field) => {
		setErrors((prev) => {
			const list = prev[name];
			if (!list) {
				return prev;
			}
			const filtered = list.filter((e) => e.field !== field);
			if (filtered === list) {
				return prev;
			}
			return { ...prev, [name]: filtered };
		});
	}, []);

	const pageHasErrors = useCallback(
		(name) => {
			return getPageErrors(name).length > 0;
		},
		[getPageErrorsByField]
	);

	const hasErrors = useCallback(() => {
		const fields = Object.keys(errors);
		return fields.some((field) => errors[field]?.length > 0);
	}, [errors]);

	const noChannelIsSetAndActive = useCallback(() => {
		const channels = _.get(pluginData, `${currentWidgetId}.props.channels`);

		// TODO: Checked only if some is enabled, not checked for actual custom settings
		return !Object.keys(channels).some((key) => channels[key]?.enabled);
	}, [pluginData, currentWidgetId]);

	const hasValidationErrors = useCallback(() => {
		const fields = Object.keys(errors) ?? [];
		const messages = [];

		fields.forEach((field) => {
			const fieldErrors = errors[field];
			fieldErrors.forEach((error) => {
				messages.push(error.message);
			});
		});

		const step3Errors = getPageErrorsByField('step3');
		if (step3Errors?.dates) {
			messages.push(step3Errors.dates);
		}

		return messages;
	}, [getPageErrorsByField, errors]);

	const emitMessageToIframes = useCallback((messagePayload) => {
		if (!messagePayload) {
			return;
		}

		// Send to all iframes
		const iframes = document.querySelectorAll('iframe');
		iframes.forEach((iframe) => {
			if (iframe.contentWindow) {
				iframe.contentWindow.postMessage(messagePayload, '*');
			}
		});
	}, []);

	const saveWithValidation = useCallback(
		async ({ beforeSave = null, afterSave = null } = {}) => {
			// Creating new widget
			if (!isEditingWidget && currentWidgetId) {
				const { widgets } = pluginData;

				if (noChannelIsSetAndActive()) {
					if (
						!confirm('There is no channel set or active. Continue?')
					) {
						return false;
					}
				}

				const ids = _.get(pluginData, 'widgets.props.ids');
				if (!(_.isArray(ids) ? ids : []).includes(currentWidgetId)) {
					_.set(pluginData, 'widgets.props.ids', [
						...(widgets.props.ids?.length ? widgets.props.ids : []),
						currentWidgetId,
					]);
				}
			}

			if (pluginDataHasChanges) {
				const validationMessages = hasValidationErrors();
				if (validationMessages.length > 0) {
					setShowErrors(true);
					validationMessages.forEach((validationMessage) =>
						toast.error(validationMessage)
					);
					return false;
				}
			}

			// Disable firstTimeSave flag if the widget is being saved for the first time
			if (firstTimeSave) {
				_.set(
					pluginData,
					`${currentWidgetId}.props.firstTimeSave`,
					false
				);
			}

			const shouldContinue = beforeSave?.() ?? true;
			if (!shouldContinue) {
				return false;
			}

			const messagePayload = {
				type: EVENT_TYPE.PLUGIN_SAVE,
				changedData: pluginDataDiff?.props?.channels?.aiAgent || {},
			};

			await onChangePluginData(pluginData, { withSave: true });

			afterSave?.();

			emitMessageToIframes(messagePayload);

			return true;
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
			firstTimeSave,
			emitMessageToIframes,
			pluginDataDiff,
		]
	);

	const contextValue = useMemo(
		() => ({
			errors,
			setPageErrors,
			clearPageFieldError,
			getPageErrors,
			getPageErrorsByField,
			getPageFieldError,
			pageHasErrors,
			clearPageErrors,
			clearAllErrors,
			hasErrors,
			saveWithValidation,
			showErrors,
			setShowErrors,
		}),
		[
			errors,
			setPageErrors,
			clearPageFieldError,
			getPageErrors,
			getPageErrorsByField,
			getPageFieldError,
			pageHasErrors,
			clearPageErrors,
			clearAllErrors,
			hasErrors,
			saveWithValidation,
			showErrors,
			setShowErrors,
		]
	);

	return (
		<ValidationContext.Provider value={contextValue}>
			{children}
		</ValidationContext.Provider>
	);
});

const useValidationContext = () => {
	const context = useContext(ValidationContext);
	if (!context.setPageErrors) {
		console.error(
			'useValidationContext must be used within a ValidationContextWrapper.'
		);
	}
	return context;
};

export { ValidationContextWrapper, useValidationContext };
