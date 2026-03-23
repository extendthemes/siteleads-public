class ErrorBoundary extends React.Component {
	state = { hasError: false };

	static getDerivedStateFromError() {
		return { hasError: true };
	}

	render() {
		if (this.state.hasError) {
			return (
				<div
					className={
						'w-full h-full bg-red-50 grid place-items-center border-2 border-red-200 text-red-400 text-lg'
					}
				>
					Oops! Something went wrong.
				</div>
			);
		}
		return this.props.children;
	}
}

export const withErrorBoundary = (Component) => {
	const WrappedComponent = React.forwardRef((props, ref) => (
		<ErrorBoundary>
			<Component {...props} ref={ref} />
		</ErrorBoundary>
	));
	WrappedComponent.displayName = `WithErrorBoundary(${
		Component.displayName || Component.name || 'Component'
	})`;
	return WrappedComponent;
};

export default ErrorBoundary;
