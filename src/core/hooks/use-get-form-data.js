import { useCallback } from '@wordpress/element';
import _ from 'lodash';

const useFormData = ({ data, setInternalData = _.noop, onChange = _.noop }) => {
	const getFormData = useCallback(
		(path, defaultValue) => {
			return {
				value: _.get(data, path, defaultValue),
				onChange: (newValue) => {
					const dataClone = _.cloneDeep(data);
					_.set(dataClone, path, newValue);
					setInternalData(dataClone);
					onChange(dataClone);
				},
			};
		},
		[data, setInternalData, onChange]
	);

	return { getFormData };
};

export { useFormData };
