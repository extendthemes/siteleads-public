import { useMergeRefs } from '@wordpress/compose';
import {
	forwardRef,
	useEffect,
	useMemo,
	useRef,
	useState,
} from '@wordpress/element';
import { LoaderCircle } from 'lucide-react';
import { EVENT_TYPE } from '../hooks/use-chatbot-integration';
import { addQueryArgs } from '@wordpress/url';
import { cn } from '@siteleads/shadcn-ui/lib/utils';

const Loader = ({ className, label = 'Loading...' }) => {
	return (
		<div
			className={cn(
				'flex flex-col items-center justify-center gap-3',
				className
			)}
		>
			<LoaderCircle className={'animate-spin'} />
			<p>{label}</p>
		</div>
	);
};

export const IFRAME_ALLOW = 'clipboard-read; clipboard-write';
export const IFRAME_SANDBOX =
	'allow-downloads allow-popups allow-modals allow-same-origin allow-scripts allow-forms allow-popups-to-escape-sandbox allow-top-navigation allow-top-navigation-by-user-activation';

const UnforwardedIframe = (
	{
		src,
		style = {},
		allow = IFRAME_ALLOW,
		sandbox = IFRAME_SANDBOX,
		loader = <Loader />,
		autoHeight = false,
		className = 'w-full',
	} = {},
	ref
) => {
	const iframeRef = useRef(null);
	const mergeredRef = useMergeRefs([ref, iframeRef]);
	const [loaded, setLoaded] = useState(false);
	const [iframeHeight, setIframeHeight] = useState(0);

	const iframeIdRef = useRef(
		// eslint-disable-next-line no-restricted-syntax
		`if-${Math.random().toString(36).substring(2, 15)}`
	);

	const loadTimeoutRef = useRef(null);

	const computedStyle = useMemo(() => {
		return {
			...(loaded
				? {}
				: {
						position: 'fixed',
						width: '0',
						height: '0',
						visibility: 'hidden',
						opacity: '0',
						zIndex: '-1',
				  }),
			...(autoHeight ? { height: iframeHeight } : {}),
			...style,
		};
	}, [loaded, autoHeight, iframeHeight, style]);

	const computedSrc = useMemo(() => {
		return addQueryArgs(src, { iframeId: iframeIdRef.current });
	}, [src]);

	useEffect(() => {
		const iframeCurrent = iframeRef.current;
		if (iframeCurrent) {
			const handleLoad = () => {
				loadTimeoutRef.current = setTimeout(() => {
					setLoaded(true);
				}, 5000);
			};

			const onLoadedPostMessage = (e) => {
				const { type = null, iframeId: eventIframeId = null } =
					e.data || {};

				if (
					type === EVENT_TYPE.IFRAME_LOADED &&
					eventIframeId === iframeIdRef.current
				) {
					setLoaded(true);
					if (loadTimeoutRef.current) {
						clearTimeout(loadTimeoutRef.current);
						iframeCurrent.removeEventListener('load', handleLoad);
					}
				}
			};

			iframeCurrent.addEventListener('load', handleLoad);
			window.addEventListener('message', onLoadedPostMessage);

			return () => {
				iframeCurrent.removeEventListener('load', handleLoad);
				window.removeEventListener('message', onLoadedPostMessage);
			};
		}
	}, []);

	useEffect(() => {
		if (autoHeight) {
			window.addEventListener('message', (e) => {
				const { type = null, iframeId: eventIframeId = null } =
					e.data || {};

				if (
					type === EVENT_TYPE.IFRAME_HEIGHT &&
					eventIframeId === iframeIdRef.current
				) {
					setIframeHeight(parseInt(e.data.height) + 'px');
				}
			});
		}
	}, [autoHeight]);

	return (
		<div className={cn('agent-iframe', 'relative', className)}>
			{!loaded && loader}
			<iframe
				ref={mergeredRef}
				src={computedSrc}
				className={'w-full border-0 h-full'}
				style={computedStyle}
				allow={allow}
				sandbox={sandbox}
				title="Agent Iframe"
			/>
		</div>
	);
};

const AgentIframe = forwardRef(UnforwardedIframe);

AgentIframe.Loader = Loader;

export { AgentIframe };
