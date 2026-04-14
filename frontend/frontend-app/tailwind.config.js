export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FFB694',
          container: '#FF6A00',
          fixed: '#FFB694' // assuming same as primary
        },
        surface: {
          DEFAULT: '#131313',
          variant: '#353534',
        },
        'surface-container': {
          lowest: '#0E0E0E',
          low: '#1C1B1B',
          high: '#2A2A2A',
          highest: '#353534'
        },
        secondary: '#C8C6C5',
        'logic-blue': '#9CCAFF',
        'on-surface': '#E5E2E1',
        'on-primary-fixed': '#351000',
        outline: {
          DEFAULT: '#A98A7D',
          variant: '#5A4136'
        }
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        ambient: '0px 24px 48px rgba(0, 0, 0, 0.4)',
        glass: '0 4px 30px rgba(0, 0, 0, 0.1)',
      },
      backgroundImage: {
        'primary-gradient': 'linear-gradient(135deg, #FFB694 0%, #FF6A00 100%)',
      }
    },
  },
  plugins: [],
}
