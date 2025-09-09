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
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			},
  			'flowingShimmer': {
  				'0%': { backgroundPosition: '-200% 0' },
  				'100%': { backgroundPosition: '200% 0' }
  			},
  			'nodeShimmer': {
  				'0%': { boxShadow: '0 0 0 0 rgba(255, 255, 255, 0.1)' },
  				'50%': { boxShadow: '0 0 20px 5px rgba(255, 255, 255, 0.2)' },
  				'100%': { boxShadow: '0 0 0 0 rgba(255, 255, 255, 0.1)' }
  			},
  			'nodeGlow': {
  				'0%': { boxShadow: '0 0 5px rgba(255, 255, 255, 0.3)' },
  				'100%': { boxShadow: '0 0 20px rgba(255, 255, 255, 0.6)' }
  			},
  			'fadeInLeft': {
  				'0%': { opacity: '0', transform: 'translateX(-20px)' },
  				'100%': { opacity: '1', transform: 'translateX(0)' }
  			},
  			'connectionFlow': {
  				'0%': { strokeDasharray: '5 10', strokeDashoffset: '0' },
  				'100%': { strokeDasharray: '5 10', strokeDashoffset: '15' }
  			},
  			'aiFlash': {
  				'0%, 100%': { borderColor: 'rgb(250 204 21)', boxShadow: '0 0 10px rgba(250, 204, 21, 0.5)' },
  				'50%': { borderColor: 'rgb(250 204 21)', boxShadow: '0 0 20px rgba(250, 204, 21, 0.8)' }
  			},
  			'badgeFlash': {
  				'0%, 100%': { borderColor: 'rgb(250 204 21)' },
  				'50%': { borderColor: 'rgb(250 204 21)', boxShadow: '0 0 5px rgba(250, 204, 21, 0.5)' }
  			},
  			'badgeShimmer': {
  				'0%': { borderColor: 'rgb(113 113 122)' },
  				'50%': { borderColor: 'rgb(161 161 170)' },
  				'100%': { borderColor: 'rgb(113 113 122)' }
  			},
  			'activeIndicator': {
  				'0%': { transform: 'scale(1)', opacity: '1' },
  				'50%': { transform: 'scale(1.2)', opacity: '0.8' },
  				'100%': { transform: 'scale(1)', opacity: '1' }
  			},
  			'slideInRight': {
  				'0%': { opacity: '0', transform: 'translateX(20px)' },
  				'100%': { opacity: '1', transform: 'translateX(0)' }
  			},
  			'progressBar': {
  				'0%': { width: '0%' },
  				'100%': { width: '100%' }
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			'flowingShimmer': 'flowingShimmer 3s ease-in-out infinite',
  			'nodeShimmer': 'nodeShimmer 2s ease-in-out infinite',
  			'nodeGlow': 'nodeGlow 0.3s ease-out',
  			'fadeInLeft': 'fadeInLeft 0.6s ease-out',
  			'connectionFlow': 'connectionFlow 2s linear infinite',
  			'aiFlash': 'aiFlash 1s ease-in-out infinite',
  			'badgeFlash': 'badgeFlash 1s ease-in-out infinite',
  			'badgeShimmer': 'badgeShimmer 2s ease-in-out infinite',
  			'activeIndicator': 'activeIndicator 1.5s ease-in-out infinite',
  			'slideInRight': 'slideInRight 0.4s ease-out',
  			'progressBar': 'progressBar 2s ease-out'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
