import { __ } from '@wordpress/i18n';
import classnames from 'classnames';
import { ToggleControl } from '@site-leads/controls';
import { useDataHelper } from '@site-leads/core';
import DateScheduling from '@site-leads/admin-pages/pages/settings-page/components/date-scheduling';
import DayScheduling from '@site-leads/admin-pages/pages/settings-page/components/day-scheduling';

export default function SchedulingSection({ className }) {
	const { dataHelper } = useDataHelper();

	return (
		<div className={classnames('siteleads-scheduling-section', className)}>
			<div
				className={
					'siteleads-toggle-section siteleads_targeting-and-triggers-step__date-scheduling'
				}
			>
				<ToggleControl
					label={__('Date scheduling', 'siteleads')}
					value={dataHelper.getProp('trigger.dateScheduling.enabled')}
					onChange={(newValue) =>
						dataHelper.setProp(
							'trigger.dateScheduling.enabled',
							newValue
						)
					}
					showStateLabel={false}
					orientation={'horizontal'}
				/>

				<div className={'siteleads-toggle-section__content'}>
					<DateScheduling />
				</div>
			</div>

			<div
				className={
					'siteleads-toggle-section siteleads_targeting-and-triggers-step__day-scheduling'
				}
			>
				<ToggleControl
					label={__('Day scheduling', 'siteleads')}
					value={dataHelper.getProp('trigger.dayScheduling.enabled')}
					onChange={(newValue) =>
						dataHelper.setProp(
							'trigger.dayScheduling.enabled',
							newValue
						)
					}
					showStateLabel={false}
					orientation={'horizontal'}
				/>

				<div className={'siteleads-toggle-section__content'}>
					<DayScheduling />
				</div>
			</div>
		</div>
	);
}
