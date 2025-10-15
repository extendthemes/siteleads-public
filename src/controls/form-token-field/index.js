import { memo } from '@wordpress/element';
import {
	BaseControl,
	FormTokenField as WordpressFormTokenField,
} from '@wordpress/components';
import _ from 'lodash';
import { useDeepMemo, useDeepCallback } from '@site-leads/core';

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
				label="Choose items"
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
			<BaseControl.VisualLabel>Choose items</BaseControl.VisualLabel>
			<div>No items</div>
		</BaseControl>
	);
};

const PendingControl = () => {
	return (
		<BaseControl>
			<BaseControl.VisualLabel>Choose items</BaseControl.VisualLabel>
			<div>Loading...</div>
		</BaseControl>
	);
};
export { FormTokenField };
