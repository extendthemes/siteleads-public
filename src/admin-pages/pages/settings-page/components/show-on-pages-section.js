import { __ } from '@wordpress/i18n';
import {
	InputControlWithPath,
	SegmentedToggleControl,
	StyledSelect,
	ToggleControl,
} from '@site-leads/controls';
import { showOnOptions } from '@site-leads/admin-pages/pages/settings-page/config';
import { useDataHelper } from '@site-leads/core';
import { useState, useMemo } from '@wordpress/element';
import { Icon } from '@wordpress/components';
import { Trash } from '@site-leads/icons';

const example = {
	showOnPages: {
		enabled: true,
		rules: {
			showOn: [],
		},
	},
};

export default function ShowOnPagesSection() {
	const { dataHelper } = useDataHelper();
	const [activeTab, setActiveTab] = useState(showOnOptions[0].value);
	const rawRules = dataHelper.getProp(`showOnPages.rules.${activeTab}`, {});

	const currentRule = useMemo(() => {
		//const values = dataHelper.getProp(`showOnPages.rules.${activeTab}`, {});
		return rawRules &&
			typeof rawRules === 'object' &&
			!Array.isArray(rawRules)
			? Object.keys(rawRules)[0]
			: rawRules || '';
	}, [activeTab, rawRules]);

	const onChangeRule = (value) => {
		dataHelper.setProp(
			`showOnPages.rules.${activeTab}`,
			{
				[value]: '',
			},
			{ mergeData: false }
		);
	};

	const onDeleteRule = () => {
		dataHelper.setProp(
			`showOnPages.rules.${activeTab}`,
			{},
			{ mergeData: false }
		);
	};

	return (
		<div
			className={
				'siteleads-toggle-section siteleads_targeting-and-triggers-step__show-on-pages'
			}
		>
			<ToggleControl
				label={__('Show on pages', 'siteleads')}
				value={dataHelper.getProp('showOnPages.enabled')}
				onChange={(newValue) =>
					dataHelper.setProp('showOnPages.enabled', newValue)
				}
				showStateLabel={false}
				orientation={'horizontal'}
			/>

			<div className={'siteleads-toggle-section__content'}>
				<SegmentedToggleControl
					options={showOnOptions}
					onChange={(newValue) => {
						setActiveTab(newValue);
					}}
				/>

				<StyledSelect
					value={currentRule}
					onChange={(value) => onChangeRule(value)}
					placeholder={'Select rule'}
				/>

				{currentRule?.toLowerCase()?.includes('link') && (
					<div className={'siteleads-toggle-section__rule-value'}>
						<InputControlWithPath
							path={`showOnPages.rules.${activeTab}.${currentRule}`}
							type={'props'}
							placeholder={'https://mywebsite.com/services'}
						/>
						<a href={'javascript:void(0);'} onClick={onDeleteRule}>
							<Icon icon={Trash} size={12} />
							Delete rule
						</a>
					</div>
				)}
			</div>
		</div>
	);
}
