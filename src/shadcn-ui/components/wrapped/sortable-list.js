import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { DndContext, closestCorners } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import {
	SortableContext,
	verticalListSortingStrategy,
	useSortable,
	arrayMove,
} from '@dnd-kit/sortable';
import { useState, useMemo, useEffect } from '@wordpress/element';
import { GripVertical, MessageSquare } from 'lucide-react';
import { cn } from '@siteleads/shadcn-ui/lib/utils';

// ----------------------------------------------------------------------------------------------------------------------

// --- Example Usage ---

const initialTasks = [
	{ id: 1, content: 'Item 1: Read documentation', status: 'In Progress' },
	{ id: 2, content: 'Item 2: Write tests', status: 'To Do' },
	{ id: 3, content: 'Item 3: Refactor logic', status: 'Complete' },
	{ id: 4, content: 'Item 4: Deploy to staging', status: 'To Do' },
];

/**
 * Custom function to render the drag handle, receiving the necessary DND listeners.
 * @param {Object}                                                                        props           - Props passed from SortableItem.
 * @param {import('@dnd-kit/core/dist/hooks/utilities').SyntheticListenerMap | undefined} props.listeners - DND listeners to make the element draggable.
 * @return {JSX.Element} The custom drag handle.
 */
const RenderCustomHandle = ({ listeners }) => (
	<div
		{...listeners}
		className="mr-3 p-2 bg-blue-100 rounded-full cursor-grab hover:bg-blue-200"
		style={{ touchAction: 'none' }}
	>
		<MessageSquare size={16} className="text-blue-600" />
	</div>
);

const SortableListExample = () => {
	// State maintained by the parent component, updated via onChange
	const [tasks, setTasks] = useState(initialTasks);

	const handleSortChange = (newTasks) => {
		console.log('List order changed!', newTasks);
		setTasks(newTasks); // Update the parent state
	};

	const renderItemContent = (item) => (
		<div className="flex justify-between w-full p-1 gap-8">
			<strong className="text-gray-800">{item.content}</strong>
			<span className="text-xs font-semibold text-purple-600 bg-purple-100 px-2 py-0.5 rounded-full">
				{item.status}
			</span>
		</div>
	);

	const customWrapperClass =
		'flex items-center px-4 py-3 bg-yellow-50 border-yellow-300 border-2 rounded-lg shadow-lg mb-3';

	return (
		<div className="p-4 max-w-2xl mx-auto space-y-4">
			<h1 className="!text-2xl font-bold">Sortable List Example</h1>

			<_SortableList
				initialItems={tasks}
				renderItem={renderItemContent}
				itemClassName={customWrapperClass}
				renderDragHandle={RenderCustomHandle}
				onChange={handleSortChange}
			/>
		</div>
	);
};

// --------------- END USAGE------------------------------------------------------------------------------------

/**
 * Renders a single, sortable item wrapper. It handles the DND logic, styling,
 * and allows for a custom drag handle.
 *
 * @param {Object}                                   props              - Component props.
 * @param {import('@dnd-kit/core').UniqueIdentifier} props.id           - Unique ID of the item for DND context.
 * @param {React.ReactNode}                          props.children     - The content to be rendered inside the sortable item.
 * @param {string}                                   [props.className]  - Optional custom CSS class for the sortable item wrapper.
 * @param {Function}                                 [props.DragHandle] - Optional function that receives {listeners} and returns JSX for the custom drag handle.
 * @param                                            props.handleStyle
 * @param                                            props.handleSize
 * @param                                            props.isOnlyChild
 * @return {JSX.Element} The sortable item wrapper.
 */
const SortableItem = ({
	id,
	children,
	className,
	DragHandle,
	handleStyle,
	handleSize,
	isOnlyChild = false,
}) => {
	const {
		attributes,
		listeners,
		setNodeRef,
		transform,
		transition,
		isDragging,
	} = useSortable({
		id,
	});

	const style = {
		// Using the default transition: This will result in a smooth drag
		// but an instant snap upon release (transition: 0ms).
		transition,
		transform: CSS.Transform.toString(
			transform ? { ...transform, scaleY: 1 } : null
		),
		zIndex: isDragging ? 100 : 'auto',
	};

	const HandleComponent = DragHandle ? (
		DragHandle({ listeners })
	) : (
		<div
			{...listeners}
			className={cn(
				'sl-sortable-item-handle relative absolute top-1/2 -translate-y:1/2 z-10 cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600',
				{ 'pointer-events-none opacity-30': isOnlyChild }
			)}
			style={{ touchAction: 'none', ...handleStyle }}
		>
			<GripVertical size={handleSize} />
		</div>
	);

	return (
		<div
			ref={setNodeRef}
			style={style}
			className={cn('relative', className, {
				'flex items-center px-3 py-2 bg-white border border-gray-200 rounded-md shadow-sm mb-2 transform hover:shadow-md':
					!className,
			})}
			{...attributes}
		>
			{HandleComponent}
			<div className="sl-sortable-item flex-grow">{children}</div>
		</div>
	);
};

// ----------------------------------------------------------------------------------------------------------------------

/**
 * A reusable component for creating sortable lists.
 * It encapsulates all DND context, state management, and drag logic.
 *
 * @param {Object}        props                    - Component props.
 * @param {Array<Object>} props.initialItems       - The initial array of items to sort. Each item must have an 'id' property.
 * @param {Function}      props.renderItem         - Function to render the content of each item: (item) => JSX.
 * @param {string}        [props.itemClassName]    - Optional custom CSS class for the sortable item wrapper.
 * @param {Function}      [props.renderDragHandle] - Optional function that receives {listeners} and returns JSX for the drag handle.
 * @param {Function}      [props.onChange]         - Callback function fired when the sort order changes: (newItems) => void.
 * @param                 props.containerClassName
 * @param                 props.handleStyle
 * @param                 props.handleSize
 * @return {JSX.Element} The sortable list container.
 */
const _SortableList = ({
	initialItems = [],
	renderItem,
	containerClassName,
	itemClassName,
	renderDragHandle,
	onChange,
	handleStyle = {},
	handleSize = 24,
}) => {
	const [items, setItems] = useState(initialItems);
	const itemIds = useMemo(() => items?.map((item) => item.id), [items]);

	useEffect(() => {
		setItems(initialItems);
	}, [initialItems]);

	const getItemPos = (id) => items.findIndex((item) => item.id === id);

	const handleDragEnd = (event) => {
		const { active, over } = event;

		if (!over || active.id === over.id) {
			return;
		}

		setItems((currentItems) => {
			const originalPos = getItemPos(active.id);
			const newPos = getItemPos(over.id);

			const newItems = arrayMove(currentItems, originalPos, newPos);

			if (onChange) {
				onChange(newItems, originalPos, newPos);
			}

			return newItems;
		});
	};

	const ItemComponent = renderItem;
	return (
		<DndContext
			onDragEnd={handleDragEnd}
			collisionDetection={closestCorners}
		>
			<SortableContext
				items={itemIds}
				strategy={verticalListSortingStrategy}
			>
				<div className={cn('flex flex-col gap-2', containerClassName)}>
					{items.map((item) => (
						<SortableItem
							key={item.id}
							id={item.id}
							className={itemClassName}
							DragHandle={renderDragHandle}
							handleStyle={handleStyle}
							handleSize={handleSize}
							isOnlyChild={items.length === 1}
						>
							{renderItem && typeof renderItem === 'function' ? (
								renderItem(item)
							) : (
								<ItemComponent {...item} />
							)}
						</SortableItem>
					))}
				</div>
			</SortableContext>
		</DndContext>
	);
};

const SortableList = withErrorBoundary(_SortableList);

export { SortableList, SortableListExample };
