import { memo } from '@wordpress/element';
import Table from 'react-bootstrap/Table';
import { Button } from '@wordpress/components';
import { plusCircle } from '@wordpress/icons';
import { __ } from '@wordpress/i18n';
import _ from 'lodash';

const CrudTable = memo(
	({
		addButtonProps,
		items,
		columnsLabels = [],
		itemRenderer = _.noop,
		isLoading = false,
		showHeader = true,
		showEmptyMessage = true,
		emptyMessage = __('No items found', 'siteleads'),
	}) => {
		const hasItems = items.length > 0;
		let Content;

		if (isLoading) {
			Content = LoadingTableContent;
		} else if (hasItems) {
			Content = TableContent;
		} else {
			Content = showEmptyMessage ? EmptyTableContent : () => <></>;
		}

		return (
			<div className="siteleads-templates-crud-table">
				{showHeader && (
					<div className="siteleads-templates-crud-table__header">
						<Button isPrimary icon={plusCircle} {...addButtonProps}>
							{__('Add', 'siteleads')}
						</Button>
					</div>
				)}

				<Table striped bordered hover>
					<thead>
						<tr>
							{columnsLabels.map((label) => (
								<th
									key={label}
									className={`column-header_${label
										.toLowerCase()
										.replaceAll(' ', '-')}`}
								>
									{label}
								</th>
							))}
							<th className={'column-header_actions'}>
								{__('Actions', 'siteleads')}
							</th>
						</tr>
					</thead>
					<tbody>
						<Content
							items={items}
							itemRenderer={itemRenderer}
							labels={columnsLabels}
							emptyMessage={emptyMessage}
						/>
					</tbody>
				</Table>
			</div>
		);
	}
);

const LoadingTableContent = () => {
	return (
		<tr>
			<td colSpan="3">
				<div className="siteleads-templates-crud-table__empty-content">
					{__('Loading…', 'siteleads')}
				</div>
			</td>
		</tr>
	);
};

const TableContent = memo(({ items, itemRenderer, labels }) => {
	return (
		<>
			{items.map((item, index) => (
				<tr key={index}>{itemRenderer({ item, index, labels })}</tr>
			))}
		</>
	);
});

const EmptyTableContent = memo(({ emptyMessage }) => {
	return (
		<tr>
			<td colSpan="3">
				<div className="siteleads-templates-crud-table__empty-content">
					{emptyMessage}
				</div>
			</td>
		</tr>
	);
});

export { CrudTable };
