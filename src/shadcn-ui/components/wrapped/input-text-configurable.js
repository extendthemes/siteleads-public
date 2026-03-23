import FontSettings from './font-settings';
import InputText from './input-text';

import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';

function InputTextConfigurable({
	label,
	value,
	onChange,
	config,
	onConfigChange,
	className,
	placeholder,
	textAlign = 'left',
	noShadow = true,
	orientation = 'vertical',
	availableSetting = {
		color: true,
		family: true,
		weight: true,
		size: true,
		align: true,
	},
	tooltip = null,
	...restProps
}) {
	const endIcon = (
		<FontSettings
			value={config}
			onChange={onConfigChange}
			availableSetting={availableSetting}
		>
			<button
				type="button"
				className=" underline inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground  transition-all duration-200 border border-transparent cursor-pointer"
			>
				<span>Aa</span>
			</button>
		</FontSettings>
	);

	return (
		<InputText
			label={label}
			value={value}
			onChange={onChange}
			className={className}
			placeholder={placeholder}
			textAlign={textAlign}
			noShadow={noShadow}
			orientation={orientation}
			endIcon={endIcon}
			tooltipText={tooltip}
			{...restProps}
		/>
	);
}
export default withErrorBoundary(InputTextConfigurable);
