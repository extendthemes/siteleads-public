/**** Tailwind config for siteleads admin pages ****/
/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		'./src/shadcn-ui/**/*.{js,jsx,ts,tsx}',
		'./src/admin-pages/**/*.{js,jsx,ts,tsx}',
	],
	darkMode: ['class'],
	theme: {
		extend: {
			colors: {
				contrast: {
					light: 'var(--contrast, "#2363EB")',
					DEFAULT: 'var(--contrast, "#2363EB")',
					dark: 'var(--contrast, "#2363EB")',
				},
				'sl-primary': '#2363EB',
				'sl-secondary': '#7C3AED',
			},
			borderWidth: {
				1: '1px',
				3: '3px',
			},
			keyframes: {
				fadeIn: {
					'0%': { opacity: 0 },
					'100%': { opacity: 1 },
				},
				slideInUp: {
					'0%': { opacity: 0, transform: 'translateY(20px)' },
					'100%': { opacity: 1, transform: 'translateY(0)' },
				},
			},
			animation: {
				fadeIn: 'fadeIn 1s ease-out forwards',
				slideInUp: 'slideInUp 1.5s ease-out forwards',
			},
		},
	},
	plugins: [],
};
