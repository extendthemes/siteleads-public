import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { useMergeRefs } from '@wordpress/compose';
import {
	forwardRef,
	Fragment,
	useCallback,
	useEffect,
	useRef,
} from '@wordpress/element';
import { openProModal } from './pro-modal';

const eventPreventer = (e) => {
	e.preventDefault();
	e.stopPropagation();
};

const eventsToPrevent = [
	'click',
	'mousedown',
	'mouseup',
	'keydown',
	'keyup',
	'focus',
	'blur',
	'touchstart',
	'touchend',
];

const disableEvents = (element) => {
	element.inert = true;
	element.setAttribute('aria-disabled', 'true');
	element.setAttribute('tabindex', '-1');
	element.setAttribute('inert', 'true');

	eventsToPrevent.forEach((eventName) => {
		element.addEventListener(eventName, eventPreventer);
	});
};

export const ProFeatureWrapper = forwardRef(
	(
		{
			children,
			skipProFeatureCheck = false,
			component: Component = Fragment,
			componentProps,
			modalProps = {},
			feature = '#',
		},
		ref
	) => {
		const innerRef = useRef(null);

		const mergedRefs = useMergeRefs(
			[innerRef, componentProps?.ref, ref].filter(Boolean)
		);

		useEffect(() => {
			if (innerRef.current) {
				const observer = new MutationObserver((mutationsList) => {
					for (const mutation of mutationsList) {
						if (mutation.type === 'childList') {
							mutation.addedNodes.forEach((node) => {
								disableEvents(node);
							});
						}
					}
				});

				const elements = innerRef.current.querySelectorAll('*');
				elements.forEach((child) => {
					disableEvents(child);
				});

				observer.observe(innerRef.current, {
					childList: true,
					subtree: true,
				});

				return () => {
					observer.disconnect();
				};
			}
		}, []);

		const onAction = useCallback(
			(event) => {
				event.preventDefault();
				event.stopPropagation();
				// trigger custom event on window to open pro feature modal
				openProModal({ ...modalProps, feature });
			},
			[modalProps, feature]
		);

		if (skipProFeatureCheck) {
			return <Component {...componentProps}>{children}</Component>;
		}

		return (
			<Component
				{...componentProps}
				ref={mergedRefs}
				className={cn(
					'siteleads-pro-feature',
					componentProps?.className
				)}
				onClick={onAction}
				onChange={onAction}
				onKeyDown={onAction}
				onKeyUp={onAction}
				onInput={onAction}
			>
				{children}
			</Component>
		);
	}
);
