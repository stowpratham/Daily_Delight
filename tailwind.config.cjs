module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: '#7A1F24',
        'dusty-pink': '#D8A0A5',
        'warm-cream': '#F9F4F0',
        'rose-accent': '#F1D1D4',
        'light-blue': '#DFF6FF',
        'light-green': '#D8F3DC',
        'warm-yellow': '#FFF3B0',
        'soft-grey': '#F8F9FA'
      },
      boxShadow: {
        soft: '0 24px 80px rgba(122, 31, 36, 0.12)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      }
    }
  },
  plugins: []
}
