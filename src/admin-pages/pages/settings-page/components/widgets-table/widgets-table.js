import { __ } from '@wordpress/i18n';
import { usePluginData } from '@site-leads/core';
import { ToggleControl } from '@site-leads/controls';
import { channelsLabelBySlug } from '@site-leads/admin-pages/pages/settings-page/config';
import { Eye } from '@site-leads/icons';
import { Icon, Button } from '@wordpress/components';
import classnames from 'classnames';

const Row = ({ children, className, ...props }) => {
	return (
		<div
			className={classnames(
				'siteleads-widgets-custom-table__row',
				{
					'--is-open': isOpen,
					'--is-close': !isOpen,
				},
				className
			)}
			{...props}
		>
			{children}
		</div>
	);
};

const Column = ({ children, className, ...props }) => {
	return (
		<div
			className={classnames(
				'siteleads-widgets-custom-table__column',
				className
			)}
			{...props}
		>
			{children}
		</div>
	);
};

const WidgetRow = ({
	id,
	onToggle,
	onEdit,
	onDelete,
	className,
	...rowProps
}) => {
	const { pluginData } = usePluginData();

	const { props, style } = pluginData?.[id];

	const activeChannelsFiltered = props?.activeChannels || [];

	if (!props) {
		return null;
	}

	return (
		<>
			<div
				className={classnames(
					'siteleads-widgets-custom-table__row',

					className
				)}
				{...rowProps}
			>
				<Column
					className={'siteleads-column__widget-name'}
					style={{
						borderLeft: `4px solid ${
							style?.descendants.icon.color || '#000'
						}`,
					}}
				>
					{props.name}
				</Column>
				<Column className={'siteleads-column__status'}>
					<ToggleControl
						value={props.isEnabled}
						onChange={(newValue) => onToggle(id, newValue)}
						showStateLabel={false}
					/>
				</Column>
				<Column className={'siteleads-column__active-channels'}>
					<span>
						{activeChannelsFiltered.length > 0 &&
							activeChannelsFiltered
								.map(
									(channelSlug) =>
										channelsLabelBySlug[channelSlug]
								)
								.join(', ')}
						{!activeChannelsFiltered.length && '-'}
					</span>
				</Column>
				<Column className={'siteleads-column__widget-color'}>
					<span
						className={'widget-color-wrapper'}
						style={{
							backgroundColor:
								style?.descendants.icon.color || '#000',
						}}
					></span>
				</Column>
				<Column className={'siteleads-column__actions'}>
					<Button
						className={'siteleads-delete-widget'}
						onClick={() => onEdit(id)}
					>
						Edit
					</Button>
					<Button
						className={'siteleads-delete-widget'}
						onClick={() => onDelete(id)}
					>
						Delete
					</Button>
					<a
						href={window.siteLeadsUtils.base_url}
						target="_blank"
						rel="noreferrer"
					>
						<Icon icon={Eye} size={22} />
					</a>
				</Column>
			</div>
		</>
	);
};

function WidgetsTable({ ids, ...rest }) {
	return (
		<div className={'siteleads-widgets-custom-table'}>
			<div className={'siteleads-widgets-custom-table__header'}>
				<div
					className={
						'siteleads-widgets-custom-table__column-header siteleads-column-header__widget-name'
					}
				>
					{__('Widget Name', 'siteleads')}
				</div>
				<div
					className={
						'siteleads-widgets-custom-table__column-header siteleads-column-header__status'
					}
				>
					{__('Status', 'siteleads')}
				</div>
				<div
					className={
						'siteleads-widgets-custom-table__column-header siteleads-column-header__active-channels'
					}
				>
					{__('Active Channels', 'siteleads')}
				</div>
				<div
					className={
						'siteleads-widgets-custom-table__column-header siteleads-column-header__widget-color'
					}
				>
					{__('Widget Color', 'siteleads')}
				</div>
				<div
					className={
						'siteleads-widgets-custom-table__column-header siteleads-column-header__actions'
					}
				>
					{__('Actions', 'siteleads')}
				</div>
			</div>

			<div className={'siteleads-widgets-custom-table__body'}>
				{ids.map((id) => (
					<WidgetRow key={id} id={id} {...rest} />
				))}
			</div>
		</div>
	);
}

WidgetsTable.Row = Row;

export default WidgetsTable;
