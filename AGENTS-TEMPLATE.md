# AGENTS-TEMPLATE.md

Instructions for creating a new Nuxt website based on this codebase.

---

## Step 1: Clone Repository

```bash
git clone <repository-url>
cd nuxt-daisy-ui
npm install
```

## Step 2: Read BRAND.md

Read `BRAND.md` to understand the brand identity:
- Primary, secondary, accent colors
- Typography (font families, sizes)
- Component styles
- Dark/light theme specifications

**Important:** Replace the brand values with your own brand identity before proceeding.

## Step 3: Browse Assets

Review the existing assets to understand the structure:

```
public/
├── logo.svg                    # Site logo
├── images/                    # Images directory
```

Replace `logo.svg` with your brand logo.

## Step 4: Update Brand Identity

### A. Update Colors in BRAND.md

Edit `BRAND.md` with your brand colors:
- Primary color
- Secondary color  
- Accent color
- Neutral palette

### B. Update CSS Variables

Edit `app/assets/css/main.css` - update the `:root` CSS variables to match your brand colors from BRAND.md.

### C. Update Site Name

Edit `nuxt.config.ts`:
```typescript
seo: {
  siteName: 'Your Brand',
  siteUrl: 'https://yourdomain.com',
},
```

### D. Update Google Fonts

Edit `nuxt.config.ts` with your chosen fonts:
```typescript
googleFonts: {
  families: {
    'Your Font': [400, 500, 600, 700],
  },
},
```

### E. Update Logo

Replace `public/logo.svg` with your brand logo file.

## Step 5: Configure Nuxt (Optional)

For complete customization, edit `nuxt.config.ts`:

```typescript
export default defineNuxtConfig({
  compatibilityDate: '2026-03-01',
  devtools: { enabled: true },

  future: {
    compatibilityVersion: 4,
  },

  modules: [
    '@nuxtjs/color-mode',
    '@nuxtjs/seo',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxtjs/google-fonts',
    '@nuxt/content',
  ],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  colorMode: {
    preference: 'system',
    fallback: 'light',
    dataValue: 'theme',
    classSuffix: '',
    storageKey: 'nuxt-color-mode',
  },

  seo: {
    siteName: 'Your Brand',
    siteUrl: 'https://yourdomain.com',
  },

  googleFonts: {
    families: {
      'Space Grotesk': [400, 500, 600, 700],
    },
    display: 'swap',
    preload: true,
  },
})
```

## Step 6: Run Development Server

```bash
npm run dev
```

Opens at `http://localhost:3000`.

## Project Structure

```
nuxt-daisy-ui/
├── app/
│   ├── app.vue                    # Root component
│   ├── assets/css/main.css         # Global styles & CSS variables
│   ├── components/
│   │   ├── Header.vue          # Navigation header
│   │   ├── Footer.vue         # Site footer
│   │   ├── ThemeToggle.vue    # Dark/light mode toggle
│   │   ├── BackToTop.vue    # Back to top button
│   │   └── ui/
│   ├── layouts/default.vue     # Main layout
│   ├── pages/              # Page components
│   └── plugins/
│       └── color-mode-fix.client.ts  # Color mode sync
├── content/                   # Markdown content
├── public/                  # Static assets
├── nuxt.config.ts           # Nuxt configuration
├── package.json            # Dependencies
└── tailwind.config.ts     # Tailwind configuration
```

## Build Commands

```bash
npm run dev          # Development server
npm run build       # Build for production
npm run generate    # Static site generation (SSG)
npm run preview     # Preview production build
```

## Key Features Implemented

- **Nuxt 4** with Vue 3 + TypeScript
- **Tailwind CSS 4** + **DaisyUI 5**
- **Dark/light mode** with system detection
- **File-based CMS** via @nuxt/content
- **SEO** automation with @nuxtjs/seo
- **Icons** via @nuxt/icon (Heroicons)
- **Google Fonts** integration
- **Responsive** header with mobile drawer
- **Back to top** button with smooth scroll
- **Playwright** testing setup