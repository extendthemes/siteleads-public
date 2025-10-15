import { useEffect, useState } from '@wordpress/element';

const defaultSelectOptions = [
	{
		label: 'Homepage',
		value: 'homepage',
	},
	{
		label: 'Link that contain',
		value: 'linkContain',
	},
	{
		label: 'A specific link',
		value: 'specificLink',
	},
	{
		label: 'Links starting with',
		value: 'linksStartWith',
	},
	{
		label: 'Links ending with',
		value: 'linksEndWith',
	},
	{
		label: 'Wordpress Pages',
		value: 'wp_pages',
	},
	{
		label: 'Wordpress Posts',
		value: 'wp_posts',
	},
	{
		label: 'Wordpress Categories',
		value: 'wp_categories',
	},
	{
		label: 'Wordpress Tags',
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
			: 'Select rule';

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
						Show on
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
						Don't show on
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
