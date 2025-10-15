import { ToggleControl } from '@site-leads/controls';
import { useDataHelper } from '@site-leads/core';
import classnames from 'classnames';

export default function ToggleableSection({
	path,
	title,
	children,
	className,
}) {
	const { dataHelper } = useDataHelper();

	return (
		<div className={classnames('siteleads-toggle-section', className)}>
			<ToggleControl
				label={title}
				value={dataHelper.getProp(path)}
				onChange={(newValue) => dataHelper.setProp(path, newValue)}
				showStateLabel={false}
				orientation={'horizontal'}
			/>

			<div className="siteleads-toggle-section__content">{children}</div>
		</div>
	);
}
