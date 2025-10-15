import { Tooltip } from '@wordpress/components';
import { helpFilled, Icon } from '@wordpress/icons';

const TooltipWrapper = (props) => {
	const { icon, text, children, leftPosition, topPosition } = props;
	const tooltipIcon = icon ? icon : helpFilled;

	return (
		<div
			className={'siteleads-tooltip-wrapper'}
			style={{ position: 'relative' }}
		>
			{children}
			<div
				style={{
					position: 'absolute',
					left: leftPosition,
					top: topPosition || '-3px',
				}}
			>
				<Tooltip text={text} delay={100}>
					<span>
						<Icon size={16} icon={tooltipIcon} />
					</span>
				</Tooltip>
			</div>
		</div>
	);
};

export { TooltipWrapper };
