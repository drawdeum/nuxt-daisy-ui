# Nuxt DaisyUI

A Nuxt 4 application with Vue 3, TypeScript, Tailwind CSS 4, and DaisyUI 5.

## Setup from Clone

```bash
git clone <repository-url>
cd nuxt-daisy-ui
npm install
```

## Development

```bash
npm run dev
```

Starts the development server at `http://localhost:3000`.

## Build Commands

```bash
npm run build      # Build for production
npm run generate   # Generate static site (SSG)
npm run preview    # Preview production build
```

## Nuxt Plugins

This project uses the following Nuxt plugins:

| Plugin | Purpose |
|--------|---------|
| `@nuxtjs/color-mode` | Dark/light mode preference with system detection |
| `@nuxtjs/seo` | Automatic SEO meta tags and Open Graph data |
| `@nuxt/icon` | Icon component using Iconify (heroicons included) |
| `@nuxt/image` | Optimized image handling and rendering |
| `@nuxtjs/google-fonts` | Google Fonts integration with preloading |
| `@nuxt/content` | File-based CMS for markdown content |

### Custom Client Plugin

**`app/plugins/color-mode-fix.client.ts`**

Syncs the color mode preference from `@nuxtjs/color-mode` to the `data-theme` attribute on the `<html>` element. This ensures DaisyUI themes apply correctly.

## Project Structure

```
app/
├── app.vue              # Root component
├── assets/css/main.css   # Global styles and CSS variables
├── components/          # Vue components
├── layouts/default.vue   # Main layout
├── pages/               # Page components
└── plugins/             # Nuxt plugins
content/
├── index.md             # Home page content
├── navigation.md        # Navigation data
└── *.md                # Additional page content
public/
└── images/             # Static assets
nuxt.config.ts         # Nuxt configuration
tailwind.config.ts      # Tailwind configuration
```

## Content Management

All website content is defined in markdown files under `content/`. The navigation data lives in `content/navigation.md` frontmatter.

Update navigation by editing `content/navigation.md`:

```yaml
---
navLinks:
  - { label: Home, href: / }
  - { label: About, href: /about }
footerLinks:
  product:
    - { label: Features, href: "#" }
---
```

## Exporting for Production

### Static Site Generation (SSG)

```bash
npm run generate
```

Generates a fully static site in `.output/public/`. Upload this directory to any static host (Netlify, Vercel, GitHub Pages, etc.).

### Server-Side Rendering (SSR)

```bash
npm run build
npm run preview
```

Builds and runs the app as a Node.js production server.

## Styling

This project uses Tailwind CSS 4 with DaisyUI 5. Theme colors are defined in `tailwind.config.ts` and CSS variables in `app/assets/css/main.css`. See `BRAND.md` for the full design system.

## BRAND.md

The `BRAND.md` file defines the complete brand identity:

- **Colors**: Primary, secondary, accent, and neutral palette
- **Typography**: Font families, sizes, and weights
- **Spacing**: Layout and spacing scale
- **Component styles**: Buttons, cards, badges, and more
- **Dark/light theme specifications**

All styling values reference `BRAND.md`. When updating colors or typography, update the values in both `BRAND.md` and the CSS variables in `app/assets/css/main.css`.

## Testing with Playwright

This project uses Playwright for end-to-end testing.

```bash
npm install
npx playwright install chromium
```

Run tests:

```bash
npx playwright test        # Run all tests
npx playwright test --headed  # Run with browser visible
```

**Playwright is a required plugin** - all new features must include tests. Run tests before committing:

```bash
npx playwright test && git add .
```

## AGENTS.md

The `AGENTS.md` file in the project root contains project-specific instructions for AI assistants. It defines:

- **Design process**: Content workflow from `content.md` to page files
- **Conventions**: Code style, naming, and best practices
- **Build commands**: Dev, build, generate, preview
- **Component patterns**: Header, Footer, layouts

When working on this project, AI assistants load `AGENTS.md` to understand team conventions and workflows.