export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        label: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        midnight: '#080F20',
        royal: '#101F46',
        sapphire: '#243F75',
        silver: '#AEBBCB',
        champagne: '#C6A15B',
        mist: '#526985',
      },
    },
  },
  plugins: [],
};
