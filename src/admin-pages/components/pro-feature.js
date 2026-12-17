import { forwardRef, Fragment } from '@wordpress/element';
import { ProFeatureWrapper } from './pro-features/wrapper';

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
	}
);
