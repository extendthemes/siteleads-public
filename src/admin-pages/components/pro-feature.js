import { forwardRef, Fragment } from '@wordpress/element';
// #if FREE
import { ProFeatureWrapper } from './pro-features/wrapper';
// #endif

export const ProFeature = forwardRef(
	(
		{
			children,
			skipProFeatureCheck = false,
			component: Component = Fragment,
			modalProps = {},
			feature = '#',
			...rest
		},
		ref
	) => {
		// #if PRO
		return (
			<Component {...rest} ref={ref}>
				{children}
			</Component>
		);
		// #endif

		// #if FREE
		// eslint-disable-next-line react/jsx-no-undef, no-unreachable
		return (
			<ProFeatureWrapper
				skipProFeatureCheck={skipProFeatureCheck}
				component={Component}
				componentProps={rest}
				modalProps={modalProps}
				feature={modalProps.feature || feature}
				ref={ref}
			>
				{children}
			</ProFeatureWrapper>
		);
		// #endif
	}
);
