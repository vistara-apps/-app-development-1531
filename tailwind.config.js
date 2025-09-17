/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(0 0% 98.0%)',
        accent: 'hsl(262 73.0% 62.0%)',
        primary: 'hsl(220 89.0% 58.0%)',
        surface: 'hsl(0 0% 100%)',
        text: {
          primary: 'hsl(220 13.0% 15.0%)',
          secondary: 'hsl(220 13.0% 45.0%)'
        },
        dark: {
          bg: 'hsl(220 27% 8%)',
          surface: 'hsl(220 20% 12%)',
          card: 'hsl(220 15% 16%)',
          border: 'hsl(220 13% 20%)',
          text: {
            primary: 'hsl(210 40% 90%)',
            secondary: 'hsl(210 40% 65%)'
          }
        }
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px'
      },
      spacing: {
        'xl': '24px',
        'lg': '16px',
        'md': '8px',
        'sm': '4px'
      },
      boxShadow: {
        card: '0 4px 12px hsla(0, 0%, 0%, 0.08)'
      },
      animation: {
        'fade-in': 'fadeIn 0.2s cubic-bezier(0.215, 0.610, 0.355, 1.000)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.215, 0.610, 0.355, 1.000)'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        }
      }
    },
  },
  plugins: [],
}