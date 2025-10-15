const FeatureContentPanel = (props) => {
	const { title, children } = props;

	return (
		<>
			{/*<header className="siteleads-feature-content-header">
				<h2>{title}</h2>
				<SaveButton />
			</header>*/}

			<div className="kubio-feature-content">{children}</div>
		</>
	);
};

export { FeatureContentPanel };
