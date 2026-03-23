import { __ } from '@wordpress/i18n';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@siteleads/shadcn-ui/components/ui/button.jsx';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { useDataHelper } from '@siteleads/core';
import { Card, CardContent } from '@siteleads/shadcn-ui/components/ui/card.jsx';
import Select2 from '@siteleads/shadcn-ui/components/wrapped/select';
import {
	PAGE_TARGETING_VALUES,
	pageTargetingOptions,
	showOnOptions,
} from '@siteleads/admin-pages/pages/config';
import { Input } from '@siteleads/shadcn-ui/components/ui/input.jsx';
import _ from 'lodash';
import { useMemo, useEffect, useState } from '@wordpress/element';
import WordpressEntitySelector from '@siteleads/admin-pages/pages/dashboard/inner-pages/3-targeting-and-triggers/components/wordpress-entity-selector';
import { useTargetingAndTriggersContext } from '../context';
import TooltipWrapper from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';

const pageTargetingOptionsBySlug = pageTargetingOptions.reduce((acc, item) => {
	acc[item.value] = item;
	return acc;
});

const defaultRules = {
	'rule-1': {
		action: 'showOn',
		value: 'homepage',
		values: [],
	},
};

const woocommercePageTargetingOptions = [
	PAGE_TARGETING_VALUES.PRODUCTS,
	PAGE_TARGETING_VALUES.SPECIFIC_PRODUCTS,
];

const PageRule = withErrorBoundary(({ rule }) => {
	const settings = pageTargetingOptionsBySlug[rule.value];
	const { dataHelper } = useDataHelper();
	const [prevRule, setPrevRule] = useState(null);
	const { isWcActive } = useTargetingAndTriggersContext();

	// Clear values when rule changed
	useEffect(() => {
		if (prevRule && prevRule?.value !== rule?.value) {
			dataHelper.setProp(`showOnPages.rules.${rule.id}.values`, [], {
				mergeData: false,
			});
		}
		setPrevRule(rule);
	}, [rule?.value]);

	const deleteRule = () => {
		let newRules = _.cloneDeep(dataHelper.getProp('showOnPages.rules', {}));

		delete newRules[rule.id];

		// If no rules left, disable the widget and set default rules for when the user enables it again
		if (Object.keys(newRules).length === 0) {
			dataHelper.setProp('showOnPages.enabled', false);
			newRules = defaultRules;
		}

		dataHelper.setProp('showOnPages.rules', newRules, {
			mergeData: false,
		});
	};

	const isWordpressSelector = useMemo(() => {
		return (
			rule.value === PAGE_TARGETING_VALUES.SPECIFIC_PAGES ||
			rule.value === PAGE_TARGETING_VALUES.SPECIFIC_POSTS ||
			rule.value === PAGE_TARGETING_VALUES.SPECIFIC_PRODUCTS
		);
	}, [rule]);

	const isLinkType = useMemo(() => {
		return false;
		return (
			rule.value === 'specificLink' ||
			rule.value === 'linkContain' ||
			rule.value === 'linksStartWith' ||
			rule.value === 'linksEndWith'
		);
	}, [rule]);

	const entityType = useMemo(() => {
		if (
			rule.value === PAGE_TARGETING_VALUES.SPECIFIC_PAGES ||
			rule.value === PAGE_TARGETING_VALUES.SPECIFIC_POSTS ||
			rule.value === PAGE_TARGETING_VALUES.SPECIFIC_PRODUCTS
		) {
			return 'postType';
		}
	}, [rule]);

	const postType = useMemo(() => {
		if (rule.value === PAGE_TARGETING_VALUES.SPECIFIC_PAGES) {
			return 'page';
		}
		if (rule.value === PAGE_TARGETING_VALUES.SPECIFIC_POSTS) {
			return 'post';
		}
		if (rule.value === PAGE_TARGETING_VALUES.SPECIFIC_PRODUCTS) {
			return 'product';
		}
	}, [rule]);

	return (
		<Card className={'bg-primary-foreground shadow-none border-none'}>
			<CardContent className={'space-y-3.5 py-4.5 px-2'}>
				<div className={'flex gap-2 items-center'}>
					<Select2
						value={rule.action}
						options={showOnOptions}
						className={'flex-1'}
						width={'100%'}
						onChange={(value) => {
							dataHelper.setProp(
								`showOnPages.rules.${rule.id}.action`,
								value
							);
						}}
						tooltip={__(
							'Choose whether the widget appears on or excludes selected content',
							'siteleads'
						)}
					/>
					<Select2
						value={rule.value}
						options={pageTargetingOptions}
						className={'flex-1'}
						width={'100%'}
						onChange={(value) => {
							dataHelper.setProp(
								`showOnPages.rules.${rule.id}.value`,
								value
							);
						}}
						disabledOptions={
							isWcActive ? [] : woocommercePageTargetingOptions
						}
						tooltip={__(
							'Select the content scope this rule applies to',
							'siteleads'
						)}
					/>

					<Button variant={'ghost'} size={'sm'} onClick={deleteRule}>
						<Trash2 size={16} />
						{__('Delete rule', 'siteleads')}
					</Button>
				</div>

				{isWordpressSelector && (
					<WordpressEntitySelector
						entityType={entityType}
						postType={postType}
						label={settings?.valuesLabel}
						values={rule.values}
						onChange={(newValue) => {
							const newValues = [...rule.values, newValue];
							dataHelper.setProp(
								`showOnPages.rules.${rule.id}.values`,
								newValues,
								{
									mergeData: false,
								}
							);
						}}
						onRemove={(item) => {
							const newValues = rule.values.filter(
								(val) => val !== item
							);
							dataHelper.setProp(
								`showOnPages.rules.${rule.id}.values`,
								newValues,
								{
									mergeData: false,
								}
							);
						}}
					/>
				)}

				{isLinkType && (
					<div className={'flex items-center gap-2'}>
						{settings?.valuesLabel && (
							<span className={'text-sm'}>
								{settings?.valuesLabel}
							</span>
						)}
						<Input
							className={'shadow-none'}
							placeholder={'Add here'}
							onKeyDown={(e) => {
								if (e.key === 'Enter') {
									const newValues =
										rule.values.length > 0
											? [...rule.values]
											: [];
									newValues.push(e.target.value);
									dataHelper.setProp(
										`showOnPages.rules.${rule.id}.values`,
										newValues,
										{
											mergeData: false,
										}
									);
									e.target.value = '';
								}
							}}
						/>
					</div>
				)}
			</CardContent>
		</Card>
	);
});

export default withErrorBoundary(() => {
	const { dataHelper } = useDataHelper();

	const pageRules = dataHelper.getProp('showOnPages.rules', {}) || {};

	const onAddRule = () => {
		dataHelper.setProp(`showOnPages.rules.rule-${Date.now()}`, {
			action: '',
			value: '',
			values: [],
		});
	};

	return (
		<>
			<TooltipWrapper
				tooltip={__(
					'Add a new rule to control where the widget appears',
					'siteleads'
				)}
			>
				<Button
					variant={'secondary'}
					className={'w-max'}
					onClick={onAddRule}
				>
					{__('Add rule', 'siteleads')}
					<Plus size={16} />
				</Button>
			</TooltipWrapper>

			{Object.keys(pageRules)?.map((key) => (
				<PageRule key={key} rule={{ id: key, ...pageRules[key] }} />
			))}
		</>
	);
});
