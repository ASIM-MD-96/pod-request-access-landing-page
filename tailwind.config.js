module.exports = {
  content: ['./*.html'],
  theme: {
    screens: {
      sm: '375px',
      md: '768px',
      lg: '1020px',
      xl: '1440px',
    },
    extend: {
      colors: {
        green: '#54E6AF',
        lightGreen: '#B3FFE2',
        slate: '#2C344B',
        darkSlate: '#121725',
        gray: '#5A668A',
        lightGray: '#C2CBE5',
        red: '#FB3E3E',
      },
      fontFamily: {
        'chivo':  ['chivo', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
