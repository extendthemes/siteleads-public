import { memo } from '@wordpress/element';
import {
	BaseControl,
	FormTokenField as WordpressFormTokenField,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import _ from 'lodash';
import { useDeepMemo, useDeepCallback } from '@siteleads/core';

const FormTokenField = memo(
	({ value = [], onChange, options = [], isPending = false, ...props }) => {
		const labelsFromOptions = useDeepMemo(() => {
			return options.map(({ label }) => label);
		}, [options]);

		const labelsByValue = useDeepMemo(() => {
			return _.keyBy(options, 'value');
		}, [options]);

		const valuesByLabel = useDeepMemo(() => {
			return _.keyBy(options, 'label');
		}, [options]);

		const currentSelectedItems = useDeepMemo(() => {
			return value
				.map((value) => {
					return labelsByValue[value]?.label;
				})
				.filter(Boolean);
		}, [labelsByValue, value]);

		const onChangeIndividualItems = useDeepCallback(
			(newLabels) => {
				const newValues = newLabels.map(
					(label) => valuesByLabel[label]?.value
				);
				onChange(newValues);
			},
			[valuesByLabel, value, onChange]
		);

		if (isPending) {
			return <PendingControl />;
		}

		const isEmpty = options.length === 0;
		if (isEmpty) {
			return <EmptyControl />;
		}
		return (
			<WordpressFormTokenField
				__experimentalAutoSelectFirstMatch
				__experimentalExpandOnFocus
				label={__('Choose items', 'siteleads')}
				value={currentSelectedItems}
				onChange={onChangeIndividualItems}
				suggestions={labelsFromOptions}
				{...props}
			/>
		);
	}
);

const EmptyControl = () => {
	return (
		<BaseControl>
			<BaseControl.VisualLabel>
				{__('Choose items', 'siteleads')}
			</BaseControl.VisualLabel>
			<div>{__('No items', 'siteleads')}</div>
		</BaseControl>
	);
};

const PendingControl = () => {
	return (
		<BaseControl>
			<BaseControl.VisualLabel>
				{__('Choose items', 'siteleads')}
			</BaseControl.VisualLabel>
			<div>{__('Loading…', 'siteleads')}</div>
		</BaseControl>
	);
};
export { FormTokenField };
