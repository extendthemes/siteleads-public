import * as React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { Check } from 'lucide-react';
import { cva } from 'class-variance-authority';

import { cn } from '@siteleads/shadcn-ui/lib/utils';

const checkIconSizes = {
	default: 'h-4 w-4',
	sm: 'h-3 w-3',
	lg: 'h-5 w-5',
	icon: 'h-6 w-6',
};

const checkboxVariants = cva(
	'grid place-content-center peer shrink-0 rounded-[4px] border border-input shadow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground hover:cursor-pointer',
	{
		variants: {
			variant: {
				default: '',
				destructive:
					'border-destructive data-[state=checked]:bg-destructive data-[state=checked]:text-destructive-foreground focus-visible:ring-destructive',
				outline:
					'border-2 border-primary data-[state=checked]:bg-transparent data-[state=checked]:text-primary',
				contrast:
					'data-[state=checked]:bg-[var(--contrast)] data-[state=checked]:text-white',
			},
			size: checkIconSizes,
		},
		defaultVariants: {
			variant: 'default',
			size: 'default',
		},
	}
);

const Checkbox = React.forwardRef(
	({ className, variant, size, ...props }, ref) => (
		<CheckboxPrimitive.Root
			ref={ref}
			className={cn(checkboxVariants({ variant, size, className }))}
			{...props}
		>
			<CheckboxPrimitive.Indicator
				className={cn('grid place-content-center text-current')}
			>
				<Check className={cn(checkIconSizes[size || 'default'])} />
			</CheckboxPrimitive.Indicator>
		</CheckboxPrimitive.Root>
	)
);
Checkbox.displayName = CheckboxPrimitive.Root.displayName;

export { Checkbox, checkboxVariants };
