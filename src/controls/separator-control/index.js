import classnames from 'classnames';

const SeparatorControl = ({
	extendMargin = 0,
	label,
	isPro = false,
	...props
}) => {
	return (
		<div
			className={classnames('siteleads-separator-control', {
				'--is-pro': isPro,
			})}
		>
			{label && (
				<span
					className="siteleads-separator-control__label"
					style={{
						marginLeft: isPro ? 0 : -extendMargin,
						paddingLeft: isPro ? 5 : extendMargin,
					}}
				>
					{label}
				</span>
			)}
			<div
				className="siteleads-separator-control__inner"
				style={{
					left: -extendMargin,
					width: `calc(100% + ${2 * extendMargin}px)`,
				}}
			></div>
		</div>
	);
};

export { SeparatorControl };
