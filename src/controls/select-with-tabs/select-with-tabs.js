import { useEffect, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

const defaultSelectOptions = [
	{
		label: __('Homepage', 'siteleads'),
		value: 'homepage',
	},
	{
		label: __('Link that contain', 'siteleads'),
		value: 'linkContain',
	},
	{
		label: __('A specific link', 'siteleads'),
		value: 'specificLink',
	},
	{
		label: __('Links starting with', 'siteleads'),
		value: 'linksStartWith',
	},
	{
		label: __('Links ending with', 'siteleads'),
		value: 'linksEndWith',
	},
	{
		label: __('Wordpress Pages', 'siteleads'),
		value: 'wp_pages',
	},
	{
		label: __('Wordpress Posts', 'siteleads'),
		value: 'wp_posts',
	},
	{
		label: __('Wordpress Categories', 'siteleads'),
		value: 'wp_categories',
	},
	{
		label: __('Wordpress Tags', 'siteleads'),
		value: 'wp_tags',
	},
];

const TAB_OPTIONS = {
	SHOW_ON: 'show-on',
	DONT_SHOW_ON: 'dont-show-on',
};

/*

	path: [activeTab].rules.[option.value].enabled: checked,

	Example:
	showOn : {
		rules: {
			linkContains: {
				enabled: true,
				value: "fruits"
			}
		}
	}
*/

const SelectWithTabs = ({
	//tabOptions,
	values = {},
	selectOptions = defaultSelectOptions,
	excludeSelectedInOtherTabs = false,
	onChange = (value) => {},
	multiple = false,
	onChangeTab = () => {},
}) => {
	const [activeTab, setActiveTab] = useState(TAB_OPTIONS.SHOW_ON);
	const [showOnRules, setShowOnRules] = useState(values?.showOn ?? []);
	const [dontShowOnRules, setDontShowOnRules] = useState(
		values?.dontShowOn ?? []
	);
	const [isDropdownOpen, setIsDropdownOpen] = useState(false);

	const activeRules =
		activeTab === TAB_OPTIONS.SHOW_ON ? showOnRules : dontShowOnRules;
	const selectedText =
		activeRules.length > 0
			? activeRules.map((rule) => rule.label).join(', ')
			: __('Select rule', 'siteleads');

	useEffect(() => {
		onChangeTab(activeTab, {
			showOn: showOnRules,
			dontShowOn: dontShowOnRules,
		});
	}, [activeTab]);

	const handleTabClick = (tab) => {
		setActiveTab(tab);
		setIsDropdownOpen(false);
	};

	const handleCheckboxChange = (rule, checked) => {
		if (!multiple) {
			if (activeTab === TAB_OPTIONS.SHOW_ON) {
				if (checked) {
					setShowOnRules([rule]);
				} else {
					setShowOnRules([]);
				}
			} else if (checked) {
				setDontShowOnRules([rule]);
			} else {
				setDontShowOnRules([]);
			}

			onChange({
				showOn:
					activeTab === TAB_OPTIONS.SHOW_ON ? [rule] : showOnRules,
				dontShowOn:
					activeTab === TAB_OPTIONS.DONT_SHOW_ON
						? [rule]
						: dontShowOnRules,
			});
			toggleDropdown();
			return;
		}

		let newRules = [];
		if (activeTab === TAB_OPTIONS.SHOW_ON) {
			if (checked) {
				newRules = [...showOnRules, rule];
				setShowOnRules(newRules);
			} else {
				newRules = showOnRules.filter(
					(oldRule) => oldRule.value !== rule.value
				);
				setShowOnRules(newRules);
			}
		} else if (checked) {
			newRules = [...dontShowOnRules, rule];
			setDontShowOnRules(newRules);
		} else {
			newRules = dontShowOnRules.filter(
				(oldRule) => oldRule.value !== rule.value
			);
			setDontShowOnRules(newRules);
		}

		onChange({
			showOn: activeTab === TAB_OPTIONS.SHOW_ON ? newRules : showOnRules,
			dontShowOn:
				activeTab === TAB_OPTIONS.DONT_SHOW_ON
					? newRules
					: dontShowOnRules,
		});
	};

	const toggleDropdown = () => {
		setIsDropdownOpen(!isDropdownOpen);
	};

	useEffect(() => {
		const closeDropdown = (event) => {
			if (!event.target.closest('.siteleads-select-with-tabs__select')) {
				setIsDropdownOpen(false);
			}
		};

		document.addEventListener('click', closeDropdown);
		return () => document.removeEventListener('click', closeDropdown);
	}, []);

	return (
		<>
			<div className="siteleads-select-with-tabs-container">
				<div className="siteleads-select-with-tabs__tab">
					<button
						className={`siteleads-tab-button ${
							activeTab === TAB_OPTIONS.SHOW_ON ? 'active' : ''
						}`}
						onClick={() => handleTabClick(TAB_OPTIONS.SHOW_ON)}
						id="show-on-tab"
					>
						{__('Show on', 'siteleads')}
					</button>
					<button
						className={`siteleads-tab-button ${
							activeTab === TAB_OPTIONS.DONT_SHOW_ON
								? 'active'
								: ''
						}`}
						onClick={() => handleTabClick(TAB_OPTIONS.DONT_SHOW_ON)}
						id="dont-show-on-tab"
					>
						{__("Don't show on", 'siteleads')}
					</button>
				</div>

				<div className="siteleads-select-with-tabs__select">
					<div
						className={`siteleads-select-with-tabs__select-button ${
							isDropdownOpen ? 'open' : ''
						}`}
						onClick={toggleDropdown}
						id="select-button"
					>
						<span id="selected-text">{selectedText}</span>
						<span id="dropdown-arrow" className="siteleads-arrow">
							&#9662;
						</span>
					</div>

					<div
						className={`siteleads-select-with-tabs__select-dropdown ${
							isDropdownOpen ? 'show' : ''
						}`}
						id="options-dropdown"
					>
						{selectOptions.map((rule) => {
							const isSelected =
								showOnRules.find(
									(theRule) => theRule.value === rule.value
								) ||
								dontShowOnRules.find(
									(theRule) => theRule.value === rule.value
								);
							const isChecked = activeRules.find(
								(theRule) => theRule.value === rule.value
							);
							const isDisabled =
								excludeSelectedInOtherTabs &&
								isSelected &&
								!isChecked;

							return (
								<label
									key={rule.value}
									style={{
										cursor: isDisabled
											? 'not-allowed'
											: 'pointer',
									}}
								>
									<input
										type="checkbox"
										value={rule.value}
										checked={isChecked}
										onChange={(e) =>
											handleCheckboxChange(
												rule,
												e.target.checked
											)
										}
										disabled={isDisabled}
									/>
									<span>{rule.label}</span>
								</label>
							);
						})}
					</div>
				</div>
			</div>
		</>
	);
};

export { SelectWithTabs };
