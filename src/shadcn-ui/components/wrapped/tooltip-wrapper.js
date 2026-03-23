import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from '@siteleads/shadcn-ui/components/ui/tooltip';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { Info } from 'lucide-react';
import {
	forwardRef,
	useCallback,
	useEffect,
	useRef,
	useState,
} from '@wordpress/element';
import { useMergeRefs } from '@wordpress/compose';

const TooltipWrapper = withErrorBoundary(
	forwardRef(
		(
			{
				children,
				tooltip,
				side = 'top',
				className = '',
				maxWidth = 'max-w-[350px]',
				disableTooltip = false,
				keepOpenOnClick = false,
				delayDuration = null,
				...props
			},
			ref
		) => {
			const localRef = useRef(null);
			const [isOpen, setIsOpen] = useState(false);
			const hoveredEl = useRef(null);

			const handleMouseMove = useCallback((event) => {
				hoveredEl.current = event.target;

				if (
					localRef.current.contains(event.target) ||
					localRef.current === event.target
				) {
					return;
				}

				setIsOpen(false);
			}, []);

			useEffect(() => {
				if (!keepOpenOnClick) {
					return;
				}

				document.addEventListener('mousemove', handleMouseMove, true);

				return () => {
					document.removeEventListener(
						'mousemove',
						handleMouseMove,
						true
					);
				};
			}, [handleMouseMove, keepOpenOnClick]);

			const onOpenChange = useCallback(
				(open) => {
					if (!keepOpenOnClick) {
						setIsOpen(open);
						return;
					}

					const isRefHovered =
						hoveredEl.current &&
						(localRef.current.contains(hoveredEl.current) ||
							localRef.current === hoveredEl.current);

					let nextValue = open;

					if (isRefHovered) {
						nextValue = true;
					}

					setIsOpen(nextValue);
				},
				[keepOpenOnClick]
			);

			const mergedRefs = useMergeRefs([ref, localRef]);

			if (!tooltip || disableTooltip) {
				return children;
			}

			let tooltipProps = {
				open: isOpen,
				onOpenChange,
				defaultOpen: isOpen,
			};

			if (delayDuration !== null) {
				tooltipProps = {
					...tooltipProps,
					delayDuration,
				};
			}

			return (
				<Tooltip {...tooltipProps}>
					<TooltipTrigger asChild={true} ref={mergedRefs}>
						{children}
					</TooltipTrigger>
					<TooltipContent
						side={side}
						align="center"
						className={cn(maxWidth, className)}
						{...props}
					>
						{tooltip}
					</TooltipContent>
				</Tooltip>
			);
		}
	)
);

TooltipWrapper.displayName = 'TooltipWrapper';

export const TooltipInfoIcon = forwardRef(
	({ tooltip, className = '', iconSize = 16, iconClassName }, ref) => {
		return (
			<TooltipWrapper
				tooltip={tooltip}
				className={className}
				keepOpenOnClick={true}
				delayDuration={300}
				ref={ref}
			>
				<Info
					size={iconSize}
					className={cn('text-muted-foreground', iconClassName)}
				/>
			</TooltipWrapper>
		);
	}
);

export default TooltipWrapper;
