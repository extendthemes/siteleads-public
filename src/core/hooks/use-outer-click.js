import { useEffect, useRef } from '@wordpress/element';
import _ from 'lodash';

const useOuterClick = (callback, excludeSelectors = []) => {
	const callbackRef = useRef(null);
	const innerRef = useRef(null);

	useEffect(() => {
		callbackRef.current = callback;
	}, []);

	const excludeElem = (elem) => {
		const exclude = _.filter(excludeSelectors, function (selector) {
			return elem.classList.contains(selector);
		});

		return !_.isEmpty(exclude) ? true : false;
	};

	useEffect(() => {
		setTimeout(() => {
			document.addEventListener('click', handleClick);
			return () => document.removeEventListener('click', handleClick);
			function handleClick(event) {
				if (
					innerRef.current &&
					callbackRef.current &&
					!innerRef.current.contains(event.target) &&
					!excludeElem(event.target)
				) {
					callbackRef.current(event);
				}
			}
		}, 100);
	}, []);

	return innerRef;
};

export { useOuterClick };
