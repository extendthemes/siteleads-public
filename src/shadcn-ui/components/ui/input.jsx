import * as React from "react"
// Assuming cn is a utility function like 'clsx' or 'classnames'
import { cn } from "@siteleads/shadcn-ui/lib/utils"

// Define the available variants for type safety (optional but good practice)
// You might need to adjust this depending on how you define component props
// For simplicity, we define a default and a secondary
const Input = React.forwardRef(
	({ className, type, variant = "default", ...props }, ref) => {

		// Define the base styles that apply to all variants
		const baseStyles = "flex h-9 w-full rounded-md px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"

		// Define the styles specific to each variant
		const variantStyles = {
			// The original styles for the 'default' variant
			default: "border border-input bg-white file:bg-white focus-visible:ring-ring",

			// New styles for the 'secondary' variant (Example styles)
			secondary: "border border-gray-300 !bg-secondary !text-secondary-foreground !hover:bg-secondary/80 file:bg-secondary !focus-visible:ring-secondary",
		}

		// Check if the requested variant exists, otherwise fallback to 'default'
		const finalVariantStyle = variantStyles[variant] || variantStyles.default;

		return (
			<input
				type={type}
				className={cn(
					baseStyles,
					finalVariantStyle,
					className // Allows overriding with external classes
				)}
				ref={ref}
				{...props}
			/>
		)
	}
)

Input.displayName = "Input"

export { Input }
