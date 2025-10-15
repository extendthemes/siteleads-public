// @ts-nocheck
import { useDispatch } from '@wordpress/data';
import { store as noticesStore } from '@wordpress/notices';
import shortid from 'shortid';

const useSiteLeadsNotices = () => {
	const { createNotice, removeNotice } = useDispatch(noticesStore);

	/**
	 * createSiteLeadsNotice - Create new notice
	 *  *
	 *
	 * @param {string} content
	 * @param {Object} options
	 * @param {string} noticeType
	 */
	const createSiteLeadsNotice = (
		content,
		options,
		noticeType = 'default'
	) => {
		const id = options ?? `siteleads-notice-` + shortid.generate();
		const noticeOptions = [
			noticeType,
			content,
			{
				type: 'snackbar',
				...options,
				id,
			},
		];
		const result = createNotice(...noticeOptions);

		if (options?.duration) {
			setTimeout(() => {
				removeNotice(id);
			}, options?.duration);
		}

		return result;
	};

	/**
	 * createDefaultSiteLeadsNotice - Create new default notice
	 *  *
	 *
	 * @param {string} message
	 * @param {number} duration
	 */
	const createDefaultSiteLeadsNotice = (message, duration = 5000) => {
		return createSiteLeadsNotice(message, { duration }, 'default');
	};

	/**
	 * createInfoSiteLeadsNotice - Create new info notice
	 *  *
	 *
	 * @param {string} message
	 * @param {number} duration
	 */
	const createInfoSiteLeadsNotice = (message, duration = 5000) => {
		return createSiteLeadsNotice(message, { duration }, 'info');
	};

	/**
	 * createSuccessSiteLeadsNotice - Create new success notice
	 *  *
	 *
	 * @param {string} message
	 * @param {number} duration
	 */
	const createSuccessSiteLeadsNotice = (message, duration = 5000) => {
		return createSiteLeadsNotice(message, { duration }, 'success');
	};

	/**
	 * createErrorSiteLeadsNotice - Create new error notice
	 *  *
	 *
	 * @param {string} message
	 * @param {number} duration
	 */
	const createErrorSiteLeadsNotice = (message, duration = 5000) => {
		return createSiteLeadsNotice(message, { duration }, 'error');
	};

	/**
	 * createWarningSiteLeadsNotice - Create new warning notice
	 *  *
	 *
	 * @param {string} message
	 * @param {number} duration
	 */
	const createWarningSiteLeadsNotice = (message, duration = 5000) => {
		return createSiteLeadsNotice(message, { duration }, 'warning');
	};

	return {
		createSiteLeadsNotice,
		createDefaultSiteLeadsNotice,
		createInfoSiteLeadsNotice,
		createErrorSiteLeadsNotice,
		createSuccessSiteLeadsNotice,
		createWarningSiteLeadsNotice,
	};
};

export { useSiteLeadsNotices };
