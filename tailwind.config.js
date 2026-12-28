module.exports = {
	content: [
		'./pages/**/*.{js,ts,jsx,tsx}',
		'./components/**/*.{js,ts,jsx,tsx}',
	],
	theme: {
		extend: {
			colors: {
				// The user is blue, the agent is light blue, and access they share is mint.
				// AccessMap draws it; use these colours for the same meaning elsewhere.
				blue: {
					50: '#edf2ff',
					500: '#4a72ff',
					600: '#1f4dff',
					700: '#163bd1',
					800: '#1130a6',
				},
				agent: '#c2d3ff',
				shared: '#3fdcb4',
				// Neutral ink, instead of the default blue-grey.
				slate: {
					50: '#f6f6f7',
					100: '#ececee',
					200: '#dcdde0',
					300: '#c0c2c7',
					400: '#8d9097',
					500: '#62656d',
					600: '#484b52',
					700: '#313439',
					800: '#1e2024',
					900: '#0d0e11',
				},
			},
			borderRadius: {
				md: '3px',
				lg: '4px',
				xl: '4px',
				'2xl': '6px',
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
