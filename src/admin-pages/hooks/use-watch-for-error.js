import { useEffect, useRef } from '@wordpress/element';
import { useValidationContext } from '../pages/context';

/**
 * Custom hook to watch for changes in dependencies and set/clear a validation error
 * based on a validation function's return value.
 *
 * @param {string}     pageName    The name of the page/form slice in the error state.
 * @param {string}     fieldName   The name of the field being validated.
 * @param {Function}   validatorFn A function that returns a string (error message)
 *                                 or false/null/undefined (no error).
 * @param {Array<any>} deps        An array of dependencies (e.g., input states) to watch.
 */
const useWatchForError = (pageName, fieldName, validatorFn, deps) => {
	const { setPageErrors, clearPageFieldError } = useValidationContext();
	const isInitial = useRef(true);

	// Keep the latest values in refs to avoid effect re-runs due to identity changes
	const validatorRef = useRef(validatorFn);
	const pageNameRef = useRef(pageName);
	const fieldNameRef = useRef(fieldName);
	const setPageErrorsRef = useRef(setPageErrors);
	const clearPageFieldErrorRef = useRef(clearPageFieldError);

	useEffect(() => {
		validatorRef.current = validatorFn;
	}, [validatorFn]);

	useEffect(() => {
		pageNameRef.current = pageName;
	}, [pageName]);

	useEffect(() => {
		fieldNameRef.current = fieldName;
	}, [fieldName]);

	useEffect(() => {
		setPageErrorsRef.current = setPageErrors;
	}, [setPageErrors]);

	useEffect(() => {
		clearPageFieldErrorRef.current = clearPageFieldError;
	}, [clearPageFieldError]);

	// run validation only when provided deps change
	useEffect(() => {
		if (isInitial.current) {
			isInitial.current = false;
			return;
		}

		const message = validatorRef.current();

		if (message) {
			setPageErrorsRef.current(pageNameRef.current, [
				{
					field: fieldNameRef.current,
					message,
				},
			]);
		} else {
			clearPageFieldErrorRef.current(
				pageNameRef.current,
				fieldNameRef.current
			);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, deps);

	// Clear field error on unmount
	useEffect(() => {
		return () => {
			clearPageFieldErrorRef.current(
				pageNameRef.current,
				fieldNameRef.current
			);
		};
	}, []);
};

export default useWatchForError;
