import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { useDataHelper } from '@siteleads/core';
import { Label } from '@siteleads/shadcn-ui/components/ui/label.jsx';
import { Input } from '@siteleads/shadcn-ui/components/ui/input.jsx';
import { cn } from '@siteleads/shadcn-ui/lib/utils';

export default withErrorBoundary(
	({ label, name, path, placeholder, orientation = 'vertical' }) => {
		const { dataHelper } = useDataHelper();

		return (
			<div
				className={cn('flex justify-between w-full gap-1.5', {
					'flex-col': orientation === 'vertical',
					'items-center': orientation !== 'vertical',
				})}
			>
				<Label
					htmlFor={name + path}
					className={'!text-sm !font-semibold'}
				>
					{label}
				</Label>
				<Input
					id={name + path}
					placeholder={placeholder}
					value={dataHelper.getProp(`channels.${name}.${path}`)}
					onChange={(e) =>
						dataHelper.setProp(
							`channels.${name}.${path}`,
							e.target.value
						)
					}
				/>
			</div>
		);
	}
);
