module.exports = {
	content: [
		'./pages/**/*.{js,ts,jsx,tsx}',
		'./components/**/*.{js,ts,jsx,tsx}',
	],
	theme: {
		extend: {
			colors: {
				// One blue family. The user is blue, the agent is sky, and the access they
				// share is navy, as if two films overlapped. `band` is the section ground.
				blue: {
					50: '#edf1ff',
					500: '#4467ff',
					600: '#1240ff',
					700: '#0d31cc',
					800: '#0a2699',
				},
				agent: '#8fe0ff',
				shared: '#071f7a',
				band: '#dcf4ff',
				// Neutrals and ink lean towards the same navy.
				slate: {
					50: '#f5f6fa',
					100: '#eaecf3',
					200: '#dadde8',
					300: '#bcc1d1',
					400: '#888ea3',
					500: '#5c6279',
					600: '#454b63',
					700: '#2c3353',
					800: '#17214a',
					900: '#06113d',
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
