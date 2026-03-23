import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { InputTextWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/input-text-with-path';

const Component = ({
	index = 0,
	label,
	name,
	path,
	placeholder,
	tooltipText = null,
	Control = InputTextWithPath,
}) => {
	return (
		<Control
			label={label}
			name={name}
			path={
				Array.isArray(path)
					? path.map((p) => `channels.${name}.children.${index}.${p}`)
					: `channels.${name}.children.${index}.${path}`
			}
			placeholder={placeholder}
			orientation={'horizontal'}
			type={'props'}
			className={'w-[240px]'}
			containerClassName={
				'sl-single-contact__channel-settings gap-4.5 flex-initial w-max [&>:nth-child(1)]:w-[75px] [&_.sl-input-container]:min-w-auto [&_.sl-input-container]:flex-0'
			}
			labelClassName="min-w-[75px] text-right"
			tooltipText={tooltipText}
		/>
	);
};

export default withErrorBoundary(Component);
