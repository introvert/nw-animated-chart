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
  				'0%': {
  					boxShadow: '0 0 0 0 rgba(255, 255, 255, 0.1)',
  					transform: 'scale(1)'
  				},
  				'50%': {
  					boxShadow: '0 0 15px 3px rgba(255, 255, 255, 0.15)',
  					transform: 'scale(1.02)'
  				},
  				'100%': {
  					boxShadow: '0 0 0 0 rgba(255, 255, 255, 0.1)',
  					transform: 'scale(1)'
  				}
  			},
  			'nodeGlow': {
  				'0%': {
  					boxShadow: '0 0 8px rgba(255, 255, 255, 0.4)',
  					borderColor: 'rgb(255 255 255)'
  				},
  				'100%': {
  					boxShadow: '0 0 20px rgba(255, 255, 255, 0.7)',
  					borderColor: 'rgb(255 255 255)'
  				}
  			},
  			'fadeInUp': {
  				'0%': {
  					opacity: '0',
  					transform: 'translateY(10px) scale(0.95)'
  				},
  				'100%': {
  					opacity: '1',
  					transform: 'translateY(0) scale(1)'
  				}
  			},
  			'fadeInLeft': {
  				'0%': { opacity: '0', transform: 'translateX(-15px)' },
  				'100%': { opacity: '1', transform: 'translateX(0)' }
  			},
  			'connectionFlow': {
  				'0%': { strokeDasharray: '4 8', strokeDashoffset: '0' },
  				'100%': { strokeDasharray: '4 8', strokeDashoffset: '12' }
  			},
  			'connectionPulse': {
  				'0%': { opacity: '0.3', strokeWidth: '1' },
  				'50%': { opacity: '0.8', strokeWidth: '2' },
  				'100%': { opacity: '0.3', strokeWidth: '1' }
  			},
  			'aiFlash': {
  				'0%, 100%': {
  					borderColor: 'rgb(255 255 255)',
  					boxShadow: '0 0 8px rgba(255, 255, 255, 0.4)',
  					transform: 'scale(1)'
  				},
  				'50%': {
  					borderColor: 'rgb(255 255 255)',
  					boxShadow: '0 0 16px rgba(255, 255, 255, 0.7)',
  					transform: 'scale(1.03)'
  				}
  			},
  			'badgeFlash': {
  				'0%, 100%': { borderColor: 'rgb(255 255 255)' },
  				'50%': { borderColor: 'rgb(255 255 255)', boxShadow: '0 0 4px rgba(255, 255, 255, 0.4)' }
  			},
  			'badgeShimmer': {
  				'0%': { borderColor: 'rgb(113 113 122)' },
  				'50%': { borderColor: 'rgb(161 161 170)' },
  				'100%': { borderColor: 'rgb(113 113 122)' }
  			},
  			'activeIndicator': {
  				'0%': { transform: 'scale(1)', opacity: '1' },
  				'50%': { transform: 'scale(1.15)', opacity: '0.85' },
  				'100%': { transform: 'scale(1)', opacity: '1' }
  			},
  			'slideInRight': {
  				'0%': { opacity: '0', transform: 'translateX(15px)' },
  				'100%': { opacity: '1', transform: 'translateX(0)' }
  			},
  			'progressBar': {
  				'0%': { width: '0%' },
  				'100%': { width: '100%' }
  			},
  			'smoothBounce': {
  				'0%': { transform: 'translateY(0)' },
  				'50%': { transform: 'translateY(-3px)' },
  				'100%': { transform: 'translateY(0)' }
  			},
  			'gentleFloat': {
  				'0%, 100%': { transform: 'translateY(0px)' },
  				'50%': { transform: 'translateY(-2px)' }
  			},
  			'typingCursor': {
  				'0%, 50%': { opacity: '1' },
  				'51%, 100%': { opacity: '0' }
  			},
  			'fadeIn': {
  				'0%': { opacity: '0' },
  				'100%': { opacity: '1' }
  			},
  			'gradientText': {
  				'0%': {
  					backgroundPosition: '0% 50%',
  					backgroundImage: 'linear-gradient(90deg, #000000 0%, #ffffff 25%, #ffffff 50%, #000000 75%, #000000 100%)'
  				},
  				'50%': {
  					backgroundPosition: '100% 50%',
  					backgroundImage: 'linear-gradient(90deg, #000000 0%, #ffffff 25%, #ffffff 50%, #000000 75%, #000000 100%)'
  				},
  				'100%': {
  					backgroundPosition: '200% 50%',
  					backgroundImage: 'linear-gradient(90deg, #000000 0%, #ffffff 25%, #ffffff 50%, #000000 75%, #000000 100%)'
  				}
  			},
  			'smoothGradientText': {
  				'0%': { backgroundPosition: '-100% 50%' },
  				'100%': { backgroundPosition: '100% 50%' }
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
  			'borderPulse': {
  				'0%, 100%': {
  					borderColor: 'rgb(255 255 255)',
  					boxShadow: '0 0 20px 2px rgba(255, 255, 255, 0.3)'
  				},
  				'50%': {
  					borderColor: 'rgb(255 255 255)',
  					boxShadow: '0 0 30px 4px rgba(255, 255, 255, 0.5)'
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
  					transform: 'translateX(-10px) scale(0.95)',
  					filter: 'blur(2px)'
  				},
  				'100%': {
  					opacity: '1',
  					transform: 'translateX(0px) scale(1)',
  					filter: 'blur(0px)'
  				}
  			},
  			'tooltipPulse': {
  				'0%, 100%': {
  					transform: 'scale(1)',
  					boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
  				},
  				'50%': {
  					transform: 'scale(1.02)',
  					boxShadow: '0 8px 30px rgba(0, 0, 0, 0.15)'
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
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			'flowingShimmer': 'flowingShimmer 1.8s ease-in-out infinite',
  			'nodeShimmer': 'nodeShimmer 2s ease-in-out infinite',
  			'nodeGlow': 'nodeGlow 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
  			'fadeInUp': 'fadeInUp 0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  			'fadeInLeft': 'fadeInLeft 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  			'connectionFlow': 'connectionFlow 1s linear infinite',
  			'connectionPulse': 'connectionPulse 1.5s ease-in-out infinite',
  			'aiFlash': 'aiFlash 0.6s ease-in-out infinite',
  			'badgeFlash': 'badgeFlash 0.6s ease-in-out infinite',
  			'badgeShimmer': 'badgeShimmer 1.8s ease-in-out infinite',
  			'activeIndicator': 'activeIndicator 0.8s ease-in-out infinite',
  			'slideInRight': 'slideInRight 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  			'progressBar': 'progressBar 1.2s ease-out',
  			'typingCursor': 'typingCursor 0.6s ease-in-out infinite',
  			'fadeIn': 'fadeIn 0.1s ease-out',
  			'gradientText': 'gradientText 3s ease-in-out infinite',
  			'smoothGradientText': 'smoothGradientText 3s ease-in-out infinite',
  			'gradientSweepOnce': 'gradientSweepOnce 2s ease-out forwards',
  			'borderGlow': 'borderGlow 0.3s ease-out forwards',
  			'borderPulse': 'borderPulse 2s ease-in-out infinite',
  			'nodeActive': 'nodeActive 0.3s ease-out forwards',
  			'nodeFadeOut': 'nodeFadeOut 1s ease-out forwards',
  			'tooltipSlideIn': 'tooltipSlideIn 0.4s ease-out forwards',
  			'tooltipPulse': 'tooltipPulse 3s ease-in-out infinite',
  			'badgeSlideUp': 'badgeSlideUp 0.3s ease-out forwards',
  			'gentleFloat': 'gentleFloat 2.5s ease-in-out infinite'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
