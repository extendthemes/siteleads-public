import apiFetch from '@wordpress/api-fetch';

export const getExactGMTOffset = (timeZone) => {
	const now = new Date();

	const dtf = new Intl.DateTimeFormat('en-US', {
		timeZone,
		hour12: false,
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit',
		second: '2-digit',
	});

	const parts = dtf.formatToParts(now);
	const values = Object.fromEntries(parts.map((p) => [p.type, p.value]));

	const targetDate = new Date(
		Date.UTC(
			parseInt(values.year),
			parseInt(values.month) - 1,
			parseInt(values.day),
			parseInt(values.hour),
			parseInt(values.minute),
			parseInt(values.second)
		)
	);

	// Difference in ms between target zone and UTC
	const diffMs = targetDate.getTime() - now.getTime();

	// Round to the nearest minute, then convert to hours
	const diffMinutes = Math.round(diffMs / (1000 * 60));
	const diffHours = diffMinutes / 60;

	return diffHours;
};

export const formatDateToDDMMYYYY = (date = new Date()) => {
	const day = String(date.getDate()).padStart(2, '0');
	const month = String(date.getMonth() + 1).padStart(2, '0'); // months are 0-based
	const year = date.getFullYear();
	return `${day}.${month}.${year}`;
};

export const hoursOptions = Array.from({ length: 24 }, (_, i) => ({
	label: i.toString().padStart(2, '0'),
	value: i,
}));

export const minutesOptions = Array.from({ length: 60 }, (_, i) => ({
	label: i.toString().padStart(2, '0'),
	value: i,
}));

export const setWidgetPreviewData = async (widgetId, widgetData, signal) => {
	if (!widgetData || !widgetId) {
		console.log('No widget data or id provided', widgetData, widgetId);
		return;
	}

	return await apiFetch({
		path: '/site-leads/v1/set-preview-data',
		method: 'POST',
		data: {
			widgetId,
			widgetData,
		},
		signal,
	});
};
