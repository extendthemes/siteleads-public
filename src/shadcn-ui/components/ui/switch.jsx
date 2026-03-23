import * as React from "react"
import * as SwitchPrimitives from "@radix-ui/react-switch"
import { cn } from "@siteleads/shadcn-ui/lib/utils"
import { cva } from "class-variance-authority" // 👈 Import cva

const switchRootVariants = cva(
	"peer inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
	{
		variants: {
			// Variant 1: Size
			size: {
				default: "h-5 w-9", // Standard size
				sm: "h-4 w-7",     // Smaller size
				lg: "h-6 w-11",    // Larger size
			},
			color: {
				primary: "data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
				contrast: "data-[state=checked]:bg-[var(--contrast)] data-[state=unchecked]:bg-input",
				success: "data-[state=checked]:bg-green-600 data-[state=unchecked]:bg-input",
				danger: "data-[state=checked]:bg-red-600 data-[state=unchecked]:bg-input",
			},
		},
		defaultVariants: {
			size: "default",
			color: "primary",
		},
	}
)

const switchThumbVariants = cva(
	"pointer-events-none block rounded-full bg-background shadow-lg ring-0 transition-transform",
	{
		variants: {
			// Size variant controls the thumb's size and translation distance
			size: {
				default: "h-4 w-4 data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0",
				sm: "h-3 w-3 data-[state=checked]:translate-x-[0.875rem] data-[state=unchecked]:translate-x-0", // 14px for 18px track
				lg: "h-5 w-5 data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0",
			},
		},
		defaultVariants: {
			size: "default",
		},
	}
)


const Switch = React.forwardRef(({ className, size, color, ...props }, ref) => (
	<SwitchPrimitives.Root
		className={cn(
			// Apply the CVA variants here
			switchRootVariants({ size, color, className })
		)}
		{...props}
		ref={ref}
	>
		<SwitchPrimitives.Thumb
			className={cn(
				// Apply the CVA variants here
				switchThumbVariants({ size })
			)}
		/>
	</SwitchPrimitives.Root>
))
Switch.displayName = SwitchPrimitives.Root.displayName

export { Switch }
