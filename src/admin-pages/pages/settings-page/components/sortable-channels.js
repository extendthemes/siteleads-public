import { arraySwapItems } from '@site-leads/utils';
import { useEffect, useState } from '@wordpress/element';
import { dragHandle, Icon } from '@wordpress/icons';
import {
	SortableContainer,
	SortableElement,
	SortableHandle,
} from 'react-sortable-hoc';
import cn from 'classnames';

const DragHandle = SortableHandle(() => (
	<div className={'siteleads-drag-handle'}>
		<Icon icon={dragHandle} size={20} />
	</div>
));

const SortableItem = SortableElement(({ value, children }) => (
	<div className={'siteleads-sortable-item'}>
		<DragHandle />

		{children ?? value}
	</div>
));

const SortableList = SortableContainer(
	({ items, children, className = '', isSorting }) => {
		return (
			<div
				className={cn('siteleads-sortable-list', className, {
					'--is-sorting': isSorting,
					'--is-ready': !isSorting,
				})}
			>
				{children &&
					children.map((child, index) => (
						<SortableItem key={`item-${index}`} index={index}>
							{child}
						</SortableItem>
					))}

				{!children &&
					items.map((value, index) => (
						<SortableItem
							key={`item-${value.props.name || value.key}`}
							index={index}
							value={value}
						/>
					))}
			</div>
		);
	}
);

const SortableChannels = ({
	children,
	order,
	className,
	onSortEnd,
	...props
}) => {
	const [items, setItems] = useState([]);
	const [isSorting, setIsSorting] = useState(false);

	useEffect(() => {
		if (!order) {
			setItems(children);
			return;
		}

		const orderedChildren = [];
		const orderByName = {};
		order?.forEach((value, index) => (orderByName[value] = index));
		children.forEach((child) => {
			/*			if (!order.includes(child.props.name)) {
				return;
			}*/

			const childName = child.props.name;
			orderedChildren[orderByName[childName]] = child;
		});

		const filteredChildren = orderedChildren.filter(Boolean);
		setItems(filteredChildren);
	}, [order, children]);

	const handleSortEnd = ({ oldIndex, newIndex }) => {
		const newList = arraySwapItems(items, oldIndex, newIndex);
		onSortEnd(newList.map((item) => item.props.name));
		setItems(newList);

		setIsSorting(false);
	};

	return (
		<SortableList
			items={items}
			onSortEnd={handleSortEnd}
			className={className}
			onSortStart={() => setIsSorting(true)}
			isSorting={isSorting}
			useDragHandle={true}
			{...props}
		/>
	);
};

export { SortableChannels };
