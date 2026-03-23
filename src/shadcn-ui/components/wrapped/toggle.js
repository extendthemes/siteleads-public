import { Label } from '@siteleads/shadcn-ui/components/ui/label';
import {
	ToggleGroup,
	ToggleGroupItem,
} from '@siteleads/shadcn-ui/components/ui/toggle-group';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { useInstanceId } from '@wordpress/compose';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import TooltipWrapper, {
	TooltipInfoIcon,
} from '@siteleads/shadcn-ui/components/wrapped/tooltip-wrapper';

const _Toggle = ({
	label,
	options,
	value,
	onChange,
	className,
	showLabel = true,
	showIcon = true,
	orientation = 'horizontal',
	isSingleValue = false,
	description = '',
	disabledValues = [],
	disabled = false,
	valueRequired = false,
	tooltip = null,
}) => {
	const instanceId = useInstanceId(_Toggle);

	const handleValueChange = (val) => {
		if (valueRequired && !val) {
			return;
		}
		onChange?.(val);
	};
	return (
		<div
			className={cn(
				'flex gap-1.5',
				{
					'flex-col': orientation === 'vertical',
					'items-center': orientation === 'horizontal',
				},
				className
			)}
		>
			<div className={'flex items-center gap-1.5'}>
				<Label
					htmlFor={'showOn'}
					className={
						'whitespace-nowrap font-medium !text-foreground-alt'
					}
				>
					{label}
				</Label>
				{description && <TooltipInfoIcon tooltip={description} />}
			</div>

			<TooltipWrapper tooltip={tooltip}>
				<ToggleGroup
					type={isSingleValue ? 'single' : 'multiple'}
					id={instanceId}
					className={'border-1 rounded-lg gap-0 overflow-hidden'}
					value={value}
					onValueChange={handleValueChange}
				>
					{options.map((option) => (
						<ToggleGroupItem
							value={option.value}
							className={
								'gap-1 rounded-none border-r-[1px] last:border-none [&[data-state="on"]]:text-[var(--contrast)] [&[data-state="on"]]:bg-[var(--contrast)]/5  !text-sm !font-medium'
							}
							disabled={
								disabledValues.includes(option.value) ||
								disabled
							}
						>
							{showIcon && option?.icon && option.icon}
							{showLabel && option?.label && option.label}
						</ToggleGroupItem>
					))}
				</ToggleGroup>
			</TooltipWrapper>
		</div>
	);
};

export default withErrorBoundary(_Toggle);
