# BRAND.md

This document contains all styling guidelines for the Verton project, including Tailwind CSS configuration, CSS variables, and DaisyUI theme customization.

**For component patterns and Vue conventions, see `AGENTS.md`.**

---

## Color Palette

### Primary Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-primary` | `#ff4a00` | Main brand color (orange) |
| `--color-primary-hover` | `#e64200` | Hover state |
| `--color-primary-light` | `rgba(255, 74, 0, 0.15)` | Light background variant |

### Secondary Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-secondary` | `#151586` | Dark blue (light theme) / `#6366F1` (dark theme) |
| `--color-secondary-hover` | `#1f1ca8` / `#4F46E5` | Hover state |
| `--color-secondary-light` | `rgba(21, 21, 134, 0.15)` | Light background variant |

### Neutral Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-neutral` | `#140f2d` | Dark purple-black |
| `--color-neutral-light` | `#1a1538` | Lighter variant |
| `--color-neutral-lighter` | `#221c48` | Even lighter variant |

### Base Colors (Light Theme)

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-base-100` | `#FFFFFF` | Background |
| `--color-base-200` | `#f8f7ff` | Secondary background |
| `--color-base-300` | `#eeeef5` | Tertiary background |
| `--color-base-content` | `#140f2d` | Text color |

---

## Typography

### Font Family

**Font:** Space Grotesk (Google Fonts)

Fonts are configured via `@nuxtjs/google-fonts` module in `nuxt.config.ts`:

```typescript
googleFonts: {
  families: {
    'Space Grotesk': [400, 500, 600, 700],
  },
  display: 'swap',
  preload: true,
},
```

Tailwind configuration (`tailwind.config.ts`):
```typescript
theme: {
  extend: {
    fontFamily: {
      sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
    },
  },
},
```

---

## Tailwind Configuration

File: `tailwind.config.ts`

```typescript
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
```

---

## Global CSS Variables

File: `app/assets/css/main.css`

### CSS Imports

```css
@import "tailwindcss";
@plugin "daisyui";
```

**Note:** Fonts are loaded via `@nuxtjs/google-fonts` module in `nuxt.config.ts`, not via CSS imports.

### Light Theme Variables

```css
:root {
  --color-primary: #ff4a00;
  --color-primary-hover: #e64200;
  --color-primary-light: rgba(255, 74, 0, 0.15);
  --color-secondary: #151586;
  --color-secondary-hover: #1f1ca8;
  --color-secondary-light: rgba(21, 21, 134, 0.15);
  --color-accent: #ff6b2e;
  --color-accent-hover: #ff5722;
  --color-neutral: #140f2d;
  --color-neutral-light: #1a1538;
  --color-neutral-lighter: #221c48;
  --color-base-100: #FFFFFF;
  --color-base-200: #f8f7ff;
  --color-base-300: #eeeef5;
  --color-base-content: #140f2d;
  --gradient-hero: linear-gradient(135deg, #140f2d 0%, #1a1538 50%, #221c48 100%);
  --gradient-accent: linear-gradient(135deg, #ff4a00 0%, #ff6b2e 50%, #ff8a4d 100%);
  --gradient-secondary: linear-gradient(135deg, #151586 0%, #1f1ca8 50%, #2828c4 100%);
  --shadow-glow-primary: 0 0 30px rgba(255, 74, 0, 0.4);
  --shadow-glow-secondary: 0 0 30px rgba(21, 21, 134, 0.3);
  --shadow-card: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.03);
  --shadow-card-hover: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05);
}
```

### Dark Theme Override

```css
[data-theme="dark"] {
  --color-primary: #ff4a00;
  --color-primary-hover: #e64200;
  --color-primary-light: rgba(255, 74, 0, 0.15);
  --color-secondary: #6366F1;
  --color-secondary-hover: #4F46E5;
  --color-secondary-light: rgba(99, 102, 241, 0.15);
  --color-accent: #ff6b2e;
  --color-accent-hover: #ff5722;
  --color-neutral: #140f2d;
  --color-neutral-light: #1a1538;
  --color-neutral-lighter: #221c48;
  --color-base-100: #140f2d;
  --color-base-200: #1a1538;
  --color-base-300: #221c48;
  --color-base-content: #f8f7ff;
  --gradient-hero: linear-gradient(135deg, #140f2d 0%, #1a1538 50%, #221c48 100%);
  --shadow-card: 0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -2px rgba(0, 0, 0, 0.2);
  --shadow-card-hover: 0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.4);
}
```

---

## Custom CSS Classes

### Gradient Classes

```css
.section-gradient {
  background: var(--gradient-hero);
}

.accent-gradient {
  background: var(--gradient-accent);
}

.text-gradient {
  background: var(--gradient-accent);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.text-gradient-secondary {
  background: var(--gradient-secondary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.border-gradient {
  border-image: linear-gradient(135deg, #ff4a00, #151586) 1;
}
```

### Glow Effects

```css
.glow-orange {
  box-shadow: var(--shadow-glow-primary);
}

.glow-blue {
  box-shadow: var(--shadow-glow-secondary);
}
```

### Animation Keyframes

```css
@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes pulse-glow {
  0%, 100% {
    box-shadow: 0 0 20px rgba(255, 74, 0, 0.4);
  }
  50% {
    box-shadow: 0 0 40px rgba(255, 74, 0, 0.6);
  }
}

@keyframes gradient-shift {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}
```

### Animation Classes

```css
.animate-float {
  animation: float 3s ease-in-out infinite;
}

.animate-pulse-glow {
  animation: pulse-glow 2s ease-in-out infinite;
}

.animate-gradient {
  background-size: 200% 200%;
  animation: gradient-shift 8s ease infinite;
}
```

### Utility Classes

```css
/* Badge */
.badge-lg {
  padding: 0.75rem 1.25rem;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.025em;
}

/* Interactive Card */
.interactive-card {
  cursor: pointer;
  transition: all 300ms ease-out;
}

.interactive-card:hover {
  transform: translateY(-4px);
}

/* Stats */
.stat-value {
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.stat-label {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

/* Section Padding */
.section-padding {
  padding-top: 4rem;
  padding-bottom: 4rem;
}

@media (min-width: 768px) {
  .section-padding {
    padding-top: 6rem;
    padding-bottom: 6rem;
  }
}

@media (min-width: 1024px) {
  .section-padding {
    padding-top: 8rem;
    padding-bottom: 8rem;
  }
}

.section-padding-tight {
  padding-top: 3rem;
  padding-bottom: 3rem;
}

@media (min-width: 768px) {
  .section-padding-tight {
    padding-top: 4rem;
    padding-bottom: 4rem;
  }
}
```

### Navigation Styling

```css
.menu li a.active {
  background-color: var(--color-primary);
  color: white;
}

.menu li a.active:hover {
  background-color: var(--color-primary-hover);
}

details[open] > summary {
  background-color: var(--color-primary-light);
  color: var(--color-base-content);
}

details[open] > summary::marker {
  color: var(--color-primary);
}
```

### Focus States

```css
:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

input:focus,
textarea:focus,
select:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(255, 74, 0, 0.15);
}

[data-theme="dark"] input:focus,
[data-theme="dark"] textarea:focus,
[data-theme="dark"] select:focus {
  box-shadow: 0 0 0 3px rgba(255, 74, 0, 0.25);
}
```

### Card Styling

```css
.card {
  background: var(--gradient-card);
  border: 1px solid rgba(21, 21, 134, 0.08);
  box-shadow: var(--shadow-card);
  transition: all 300ms ease-out;
}

.card:hover {
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-4px);
}

[data-theme="dark"] .card {
  border: 1px solid rgba(255, 74, 0, 0.15);
}
```

---

## Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  .animate-float,
  .animate-pulse-glow,
  .animate-gradient,
  .animate-float-glow {
    animation: none;
  }
  
  * {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
```

---

## DaisyUI Theme Reference

For complete DaisyUI documentation, see: https://daisyui.com/docs/themes/

### Theme Colors Map

| DaisyUI Token | Tailwind Color | Light Theme | Dark Theme |
|---------------|----------------|-------------|------------|
| `primary` | Primary action | `#140f2d` | `#ff4a00` |
| `secondary` | Secondary action | `#151586` | `#151586` |
| `accent` | Highlights | `#ff4a00` | `#ff4a00` |
| `neutral` | Dark backgrounds | `#140f2d` | `#140f2d` |
| `base-100` | Main background | `#FFFFFF` | `#140f2d` |
| `base-200` | Secondary background | `#f8f7ff` | `#1a1538` |
| `base-300` | Tertiary background | `#e8e7f8` | `#221c48` |
| `info` | Information | `#151586` | `#151586` |
| `success` | Success states | `#22C55E` | `#22C55E` |
| `warning` | Warning states | `#ff4a00` | `#ff4a00` |
| `error` | Error states | `#EF4444` | `#EF4444` |

---

## Tailwind CSS 4 Reference

This project uses Tailwind CSS 4. For documentation, see: https://tailwindcss.com/docs/upgrade-guide

Key differences from Tailwind CSS 3:
- No `tailwind.config.js` needed for basic configuration
- Use `@import "tailwindcss"` instead of `@tailwind base/components/utilities`
- Use `@plugin` for plugins instead of plugins array in config
- Use `@theme` block for custom theme values in CSS

Example `@theme` block:
```css
@theme {
  --font-family-sans: 'Space Grotesk', system-ui, sans-serif;
}
```
