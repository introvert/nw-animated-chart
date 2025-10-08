import type { Config } from "tailwindcss";

// all in fixtures is set to tailwind v3 as interims solutions

const config: Config = {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
		"*.{js,ts,jsx,tsx,mdx}"
	],
	theme: {
		extend: {
			colors: {
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				chart: {
					'1': 'hsl(var(--chart-1))',
					'2': 'hsl(var(--chart-2))',
					'3': 'hsl(var(--chart-3))',
					'4': 'hsl(var(--chart-4))',
					'5': 'hsl(var(--chart-5))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				// Only animations used in AI Query Flow
				'flowingShimmer': {
					'0%': { backgroundPosition: '-200% 0' },
					'100%': { backgroundPosition: '200% 0' }
				},
				'fadeInLeft': {
					'0%': { opacity: '0', transform: 'translateX(-15px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' }
				},
				'connectionFlow': {
					'0%': { strokeDasharray: '20 80', strokeDashoffset: '100' },
					'100%': { strokeDasharray: '20 80', strokeDashoffset: '0' }
				},
				'progressBar': {
					'0%': { width: '0%' },
					'100%': { width: '100%' }
				},
				'typingCursor': {
					'0%, 50%': { opacity: '1' },
					'51%, 100%': { opacity: '0' }
				},
				'fadeIn': {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' }
				},
				'gradientSweepOnce': {
					'0%': { backgroundPosition: '-100% 50%' },
					'70%': { backgroundPosition: '100% 50%' },
					'100%': {
						backgroundPosition: '200% 50%',
						backgroundImage: 'linear-gradient(90deg, transparent 0%, transparent 20%, #ffffff 40%, #ffffff 60%, transparent 80%, transparent 100%)'
					}
				},
				'borderGlow': {
					'0%': {
						borderColor: 'rgb(113 113 122)', // zinc-500
						boxShadow: '0 0 0 0 rgba(255, 255, 255, 0)'
					},
					'100%': {
						borderColor: 'rgb(255 255 255)', // white
						boxShadow: '0 0 20px 2px rgba(255, 255, 255, 0.3)'
					}
				},
				'nodeActive': {
					'0%': {
						borderColor: 'rgb(255 255 255)',
						boxShadow: '0 0 25px 3px rgba(255, 255, 255, 0.4)',
						filter: 'blur(0px)'
					},
					'100%': {
						borderColor: 'rgb(255 255 255)',
						boxShadow: '0 0 25px 3px rgba(255, 255, 255, 0.4)',
						filter: 'blur(0px)'
					}
				},
				'nodeFadeOut': {
					'0%': {
						borderColor: 'rgb(255 255 255)',
						boxShadow: '0 0 25px 3px rgba(255, 255, 255, 0.4)',
						filter: 'blur(0px)'
					},
					'100%': {
						borderColor: 'rgb(113 113 122)',
						boxShadow: '0 0 0 0 rgba(255, 255, 255, 0)',
						filter: 'blur(1px)'
					}
				},
				'tooltipSlideIn': {
					'0%': {
						opacity: '0',
						filter: 'blur(2px)'
					},
					'100%': {
						opacity: '1',
						filter: 'blur(0px)'
					}
				},
				'badgeSlideUp': {
					'0%': {
						opacity: '0',
						transform: 'translateY(8px) scale(0.8)',
						filter: 'blur(3px)'
					},
					'100%': {
						opacity: '1',
						transform: 'translateY(0px) scale(1)',
						filter: 'blur(0px)'
					}
				}
			},
			animation: {
				// Only animations used in AI Query Flow
				'flowingShimmer': 'flowingShimmer 1.8s ease-in-out infinite',
				'fadeInLeft': 'fadeInLeft 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
				'connectionFlow': 'connectionFlow 4s linear infinite',
				'progressBar': 'progressBar 2s ease-out forwards',
				'typingCursor': 'typingCursor 0.6s ease-in-out infinite',
				'fadeIn': 'fadeIn 0.1s ease-out',
				'gradientSweepOnce': 'gradientSweepOnce 2s ease-out forwards',
				'borderGlow': 'borderGlow 0.3s ease-out forwards',
				'nodeActive': 'nodeActive 0.3s ease-out forwards',
				'nodeFadeOut': 'nodeFadeOut 1s ease-out forwards',
				'tooltipSlideIn': 'tooltipSlideIn 0.4s ease-out forwards',
				'badgeSlideUp': 'badgeSlideUp 0.3s ease-out forwards'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
};
export default config;
