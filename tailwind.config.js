module.exports = {
	content: [
		'./pages/**/*.{js,ts,jsx,tsx}',
		'./components/**/*.{js,ts,jsx,tsx}',
	],
	theme: {
		extend: {
			colors: {
				tint: '#f0f6ff',
			},
			boxShadow: {
				panel: '0 1px 2px rgb(15 23 42 / 0.04), 0 12px 32px -12px rgb(30 64 175 / 0.14)',
			},
			fontFamily: {
				sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
				mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
				wordmark: ['var(--font-wordmark)', 'monospace'],
			},
		},
	},
	plugins: [],
};
