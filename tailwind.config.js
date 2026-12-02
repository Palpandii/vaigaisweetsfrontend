import { colors, fonts, shadows, radii, durations, screens, fontSizes, spacing } from './src/constants/theme.js';

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens,
    extend: {
      colors, fontSize: fontSizes, spacing, boxShadow: shadows, borderRadius: radii, transitionDuration: durations,
      fontFamily: { display: fonts.display, body: fonts.body },
    },
  },
  plugins: [],
};
