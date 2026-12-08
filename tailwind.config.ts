import daisyui from 'daisyui'

export default {
  plugins: [daisyui],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ff4a00',
          hover: '#e64200',
          light: 'rgba(255, 74, 0, 0.15)',
        },
        secondary: {
          DEFAULT: '#151586',
          hover: '#1f1ca8',
          light: 'rgba(21, 21, 134, 0.15)',
        },
        neutral: {
          DEFAULT: '#140f2d',
          light: '#1a1538',
          lighter: '#221c48',
        },
        accent: {
          DEFAULT: '#ff6b2e',
        },
      },
      fontFamily: {
        sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      transitionDuration: {
        DEFAULT: '200ms',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
    },
  },
  daisyui: {
    themes: [
      {
        light: {
          'primary': '#140f2d',
          'primary-content': '#FFFFFF',
          'secondary': '#151586',
          'secondary-content': '#FFFFFF',
          'accent': '#ff4a00',
          'accent-content': '#FFFFFF',
          'neutral': '#140f2d',
          'neutral-content': '#FFFFFF',
          'base-100': '#FFFFFF',
          'base-200': '#f8f7ff',
          'base-300': '#e8e7f8',
          'base-content': '#140f2d',
          'info': '#151586',
          'info-content': '#FFFFFF',
          'success': '#22C55E',
          'success-content': '#FFFFFF',
          'warning': '#ff4a00',
          'warning-content': '#FFFFFF',
          'error': '#EF4444',
          'error-content': '#FFFFFF',
        },
      },
      {
        dark: {
          'primary': '#ff4a00',
          'primary-content': '#FFFFFF',
          'secondary': '#151586',
          'secondary-content': '#FFFFFF',
          'accent': '#ff4a00',
          'accent-content': '#FFFFFF',
          'neutral': '#140f2d',
          'neutral-content': '#f8f7ff',
          'base-100': '#140f2d',
          'base-200': '#1a1538',
          'base-300': '#221c48',
          'base-content': '#f8f7ff',
          'info': '#151586',
          'info-content': '#FFFFFF',
          'success': '#22C55E',
          'success-content': '#FFFFFF',
          'warning': '#ff4a00',
          'warning-content': '#FFFFFF',
          'error': '#EF4444',
          'error-content': '#FFFFFF',
        },
      },
    ],
    darkTheme: 'dark',
  },
}
