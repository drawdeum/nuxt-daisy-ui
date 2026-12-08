# AGENTS.md

## Project Overview

This is a Nuxt 4 application with Vue 3, TypeScript, Tailwind CSS 4, and DaisyUI 5.

**For styling guidelines, see [BRAND.md](./BRAND.md).**

---

## Design Process

When building or modifying pages, follow this workflow:

### 1. Content Source (content.md)

- **ALL website content** (header, footer, all pages) starts in a single source file: `content.md`
- This is the master source - not the files Nuxt Content reads directly

### 2. Copy Content to Page Files

- During design, copy relevant sections from `content.md` to the appropriate page file:
  - `content/index.md` - Home page content
  - `content/about.md` - About page content
  - `content/services.md` - Services page content
  - `content/solutions.md` - Solutions page content
- These page files are what Nuxt Content module uses at runtime

### 3. Design Each Section (design.md)

- Consult `design.md` for guidance on how each section should be designed
- `design.md` defines layouts, component structures, and visual patterns for hero sections, features, CTA, testimonials, etc.

### 4. Apply Styling (BRAND.md)

- Use BRAND.md for colors, typography, and visual styling
- Reference: [BRAND.md](./BRAND.md)

### 5. Assets

- When images are needed, first look through `public/` directory
- For new images, search online for similar images and use them
- Place new images in `public/` directory

---

## Quick Start

### 1. Initialize Project

```bash
# Initialize with the latest Nuxt 4 (use --force to avoid cached versions)
npx nuxi@latest init nuxt-daisy-ui --force
cd nuxt-daisy-ui
```

**Note:** This project uses Nuxt 4 with `future: { compatibilityVersion: 4 }`. Ensure you install `nuxt@latest` (v4.x) not nuxt@3.

### 2. Install Dependencies

```bash
# Tailwind CSS 4 and DaisyUI
npm install -D tailwindcss@4 @tailwindcss/vite daisyui@5

# Nuxt modules
npm install @nuxtjs/color-mode @nuxtjs/seo @nuxt/icon @nuxt/image @nuxtjs/google-fonts @nuxt/content

# Testing
npm install -D @playwright/test

# Icons
npm install -D @iconify-json/heroicons
```

### 3. Configure Nuxt

File: `nuxt.config.ts`

```typescript
import tailwindcss from '@tailwindcss/vite'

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
    siteName: 'Verton',
    siteUrl: 'https://vertonit.com',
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

### 4. Configure Tailwind & DaisyUI

File: `tailwind.config.ts` - See [BRAND.md](./BRAND.md#tailwind-configuration)

File: `app/assets/css/main.css` - See [BRAND.md](./BRAND.md#global-css-variables)

**Important:** Add custom container styles for Tailwind CSS 4 (the default container doesn't center properly):

```css
.container {
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1rem;
  padding-right: 1rem;
}

@media (min-width: 640px) {
  .container { max-width: 640px; }
}

@media (min-width: 768px) {
  .container { max-width: 768px; }
}

@media (min-width: 1024px) {
  .container { max-width: 1024px; }
}

@media (min-width: 1280px) {
  .container { max-width: 1280px; }
}
```

### 5. Create App Root

File: `app/app.vue`

```vue
<script setup lang="ts">
useHead({
    titleTemplate: (titleChunk) => {
        return titleChunk
            ? `${titleChunk} | Your Brand`
            : "Your Brand - Tagline";
    },
    link: [
        {
            rel: "preconnect",
            href: "https://fonts.gstatic.com",
            crossorigin: "",
        },
    ],
    script: [
        {
            innerHTML: `
(function () {
  try {
    var stored = localStorage.getItem('nuxt-color-mode') || 'system';
    var theme = stored === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : stored;
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
      `.trim(),
            type: "text/javascript",
        },
    ],
});
</script>

<template>
    <div>
        <NuxtRouteAnnouncer />
        <NuxtLayout>
            <NuxtPage />
        </NuxtLayout>
    </div>
</template>
```

### 6. Create Color Mode Plugin

File: `app/plugins/color-mode-fix.client.ts`

```typescript
export default defineNuxtPlugin(() => {
  const colorMode = useColorMode()

  watch(
    () => colorMode.value,
    (val) => {
      const theme = val === 'dark' ? 'dark' : 'light'
      document.documentElement.setAttribute('data-theme', theme)
    },
    { immediate: true }
  )
})
```

---

## File Organization

```
app/
├── app.vue                     # Root component with head config
├── assets/
│   ├── css/
│   │   ├── main.css           # Global styles (see BRAND.md)
│   │   └── themes/
│   │       ├── dark-theme.css # Dark theme styles (optional)
│   │       └── light-theme.css # Light theme styles (optional)
├── components/
│   ├── Header.vue             # Sticky header with nav, dropdowns, theme toggle
│   ├── Footer.vue             # Footer with links, social, CTA
│   ├── ThemeToggle.vue        # Dark/light mode toggle
│   ├── Nav.vue                # Navigation component (optional)
│   └── ui/
│       └── NavDropdown.vue    # Reusable dropdown component
├── composables/
│   └── useNavigation.ts       # Navigation data composable
├── layouts/
│   └── default.vue            # Main layout wrapper with navigation fetch
├── pages/
│   ├── index.vue             # Home page
│   ├── about.vue             # About page
│   ├── contact.vue           # Contact form page
│   ├── get-quote.vue         # Quote request page
│   ├── services.vue          # Services page
│   └── solutions.vue         # Solutions page
├── plugins/
│   └── color-mode-fix.client.ts  # Color mode sync plugin
└── public/
    └── images/
        ├── logo.svg          # Site logo
        ├── logo.png          # Site logo (PNG)
        ├── avatar-*.png     # Testimonial avatars
        └── bg-*.jpg         # Background images
server/                        # Nitro server API routes
├── api/
│   ├── contact.post.ts        # Contact form email via Resend
│   └── quote.post.ts          # Quote form email via Resend
└── utils/
    └── spam.ts                # Honeypot + rate limiting
content/                       # Markdown content files
├── content.md                  # Master content source (all website content)
├── index.md                   # Home page content (populated from content.md)
├── about.md                   # About page content (populated from content.md)
├── navigation.md              # Navigation data (in frontmatter meta)
├── navigation.json            # Navigation data (JSON fallback)
├── services.md                # Services page content (populated from content.md)
└── solutions.md               # Solutions page content (populated from content.md)
```

---

## Core Components

### Header.vue

Sticky header with logo, navigation links, dropdown menus (Services, Solutions), theme toggle, and download button. Includes mobile responsive drawer.

```vue
<script setup lang="ts">
defineProps<{
  navigation: any
}>()

const route = useRoute()
const isDrawerOpen = ref(false)

function closeAllDropdowns(except?: HTMLDetailsElement) {
  const allDetails = document.querySelectorAll('header details')
  allDetails.forEach((details) => {
    if (details !== except && details.hasAttribute('open')) {
      details.removeAttribute('open')
    }
  })
}

function handleDropdownToggle(event: Event) {
  const details = event.currentTarget as HTMLDetailsElement
  if (details.hasAttribute('open')) {
    closeAllDropdowns(details)
  }
}

onMounted(() => {
  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement
    const isInsideDetails = target.closest('details')
    if (!isInsideDetails) {
      closeAllDropdowns()
    }
  })
})

watch(() => route.path, () => {
  isDrawerOpen.value = false
  closeAllDropdowns()
})
</script>

<template>
  <header v-if="navigation?.navLinks" class="sticky top-0 z-50 bg-neutral/95 backdrop-blur-lg border-b border-white/10">
    <div class="container mx-auto px-4">
      <div class="navbar">
        <div class="navbar-start">
          <section id="branding" class="flex items-center gap-3">
            <NuxtLink to="/" class="flex items-center gap-3 cursor-pointer">
              <img src="/logo.svg" alt="YourBrand" class="h-8 md:h-10 w-auto" />
            </NuxtLink>
            <h1 class="text-xl md:text-2xl font-bold text-white tracking-tight">YourBrand</h1>
          </section>
        </div>

        <div class="navbar-center hidden lg:flex">
          <ul class="menu menu-horizontal px-1 gap-1">
            <li v-for="link in navigation.navLinks" :key="link.href">
              <NuxtLink :to="link.href" active-class="active" exact-active-class="active" class="cursor-pointer">
                {{ link.label }}
              </NuxtLink>
            </li>
            <li>
              <details @toggle="handleDropdownToggle" class="cursor-pointer">
                <summary class="cursor-pointer">Services</summary>
                <ul class="p-2 bg-neutral-light rounded-box w-52 border border-white/10 z-50">
                  <li v-for="item in navigation.servicesDropdown" :key="item.href">
                    <NuxtLink :to="item.href" class="cursor-pointer">{{ item.label }}</NuxtLink>
                  </li>
                </ul>
              </details>
            </li>
            <li>
              <details @toggle="handleDropdownToggle" class="cursor-pointer">
                <summary class="cursor-pointer">Solutions</summary>
                <ul class="p-2 bg-neutral-light rounded-box w-52 border border-white/10 z-50">
                  <li v-for="item in navigation.solutionsDropdown" :key="item.href">
                    <NuxtLink :to="item.href" class="cursor-pointer">{{ item.label }}</NuxtLink>
                  </li>
                </ul>
              </details>
            </li>
          </ul>
        </div>

        <div class="navbar-end gap-2">
          <ThemeToggle />
          <a href="#" class="btn bg-primary hover:bg-primary-hover border-none text-white hidden md:flex gap-2 cursor-pointer">
            <Icon name="heroicons:arrow-down-tray" class="w-5 h-5" />
            Download
          </a>
          <div class="dropdown dropdown-end lg:hidden">
            <div tabindex="0" role="button" class="btn btn-ghost text-white cursor-pointer">
              <Icon name="heroicons:bars-3" class="w-6 h-6" />
            </div>
            <ul tabindex="-1" class="menu menu-sm dropdown-content bg-neutral-light rounded-box mt-3 w-52 p-2 shadow-xl border border-white/10 z-50">
              <li v-for="link in navigation.navLinks" :key="link.href">
                <NuxtLink :to="link.href" active-class="active" exact-active-class="active" class="cursor-pointer">
                  {{ link.label }}
                </NuxtLink>
              </li>
              <li>
                <details @toggle="handleDropdownToggle" class="cursor-pointer">
                  <summary class="cursor-pointer">Services</summary>
                  <ul class="p-2 bg-neutral rounded-box w-48">
                    <li v-for="item in navigation.servicesDropdown" :key="item.href">
                      <NuxtLink :to="item.href" class="cursor-pointer">{{ item.label }}</NuxtLink>
                    </li>
                  </ul>
                </details>
              </li>
              <li>
                <details @toggle="handleDropdownToggle" class="cursor-pointer">
                  <summary class="cursor-pointer">Solutions</summary>
                  <ul class="p-2 bg-neutral rounded-box w-48">
                    <li v-for="item in navigation.solutionsDropdown" :key="item.href">
                      <NuxtLink :to="item.href" class="cursor-pointer">{{ item.label }}</NuxtLink>
                    </li>
                  </ul>
                </details>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
```

### ThemeToggle.vue

Dark/light mode toggle button.

```vue
<script setup lang="ts">
const colorMode = useColorMode()

const isDark = computed(() => colorMode.value === 'dark')

function toggleTheme() {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
</script>

<template>
  <ClientOnly>
    <button
      class="btn btn-ghost btn-circle text-white/80 hover:text-white"
      :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
      @click="toggleTheme"
    >
      <Icon v-if="isDark" name="heroicons:sun" class="w-5 h-5" />
      <Icon v-else name="heroicons:moon" class="w-5 h-5" />
    </button>
    <template #fallback>
      <button class="btn btn-ghost btn-circle" aria-hidden="true">
        <Icon name="heroicons:swatch" class="w-5 h-5 opacity-0" />
      </button>
    </template>
  </ClientOnly>
</template>
```

### Nav.vue

Optional navigation component for simpler nav implementations.

```vue
<script setup lang="ts">
defineProps<{
  links: Array<{ label: string; href: string }>
}>()
</script>

<template>
  <nav>
    <ul class="menu menu-horizontal">
      <li v-for="link in links" :key="link.href">
        <NuxtLink :to="link.href">{{ link.label }}</NuxtLink>
      </li>
    </ul>
  </nav>
</template>
```

### NavDropdown.vue

Reusable dropdown component for navigation menus.

```vue
<script setup lang="ts">
defineProps<{
  label: string
  items: Array<{ label: string; href: string }>
}>()
</script>

<template>
  <li class="dropdown dropdown-hover">
    <summary tabindex="0" class="btn btn-ghost">{{ label }}</summary>
    <ul class="dropdown-content menu bg-base-100 rounded-box z-50 w-52 shadow">
      <li v-for="item in items" :key="item.href">
        <a :href="item.href">{{ item.label }}</a>
      </li>
    </ul>
  </li>
</template>
```

### Footer.vue

Site footer with branding, navigation columns, social links, and download CTA.

```vue
<script setup lang="ts">
const props = defineProps<{
  navigation: any
}>()

const currentYear = new Date().getFullYear()
const socialLinks = computed(() => props.navigation?.socialLinks?.filter((s: any) => s.icon) || [])
</script>

<template>
  <footer v-if="navigation?.footerLinks" class="bg-neutral text-white">
    <div class="container mx-auto px-4 py-16">
      <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
        <div class="col-span-2 lg:col-span-1">
          <NuxtLink to="/" class="flex items-center gap-3 mb-4 cursor-pointer">
            <img src="/logo.svg" alt="YourBrand" class="h-8 w-auto" />
          </NuxtLink>
          <p class="text-sm text-white/70 max-w-xs mb-6 leading-relaxed">
            Your brand description here.
          </p>
          <div class="flex gap-4">
            <a
              v-for="social in socialLinks"
              :key="social.href"
              :href="social.href"
              :aria-label="social.label"
              class="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary transition-colors duration-300 cursor-pointer"
            >
              <Icon :name="social.icon" class="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 class="font-semibold mb-4 text-white">Product</h4>
          <ul class="space-y-3">
            <li v-for="link in navigation.footerLinks.product" :key="link.href">
              <NuxtLink :to="link.href" class="text-sm text-white/70 hover:text-primary transition-colors duration-200 cursor-pointer">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="font-semibold mb-4 text-white">Company</h4>
          <ul class="space-y-3">
            <li v-for="link in navigation.footerLinks.company" :key="link.href">
              <NuxtLink :to="link.href" class="text-sm text-white/70 hover:text-primary transition-colors duration-200 cursor-pointer">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="font-semibold mb-4 text-white">Legal</h4>
          <ul class="space-y-3">
            <li v-for="link in navigation.footerLinks.legal" :key="link.href">
              <NuxtLink :to="link.href" class="text-sm text-white/70 hover:text-primary transition-colors duration-200 cursor-pointer">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="col-span-2 md:col-span-4 lg:col-span-1">
          <h4 class="font-semibold mb-4 text-white">Get Started</h4>
          <a href="#" class="btn bg-primary hover:bg-primary-hover border-none text-white gap-2 w-full justify-center cursor-pointer">
            <Icon name="heroicons:arrow-down-tray" class="w-5 h-5" />
            Download Now
          </a>
        </div>
      </div>

      <div class="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="text-sm text-white/50">
          Copyright &copy; {{ currentYear }} YourBrand. All rights reserved.
        </p>
        <p class="text-sm text-white/50">
          Built with Nuxt & DaisyUI
        </p>
      </div>
    </div>
  </footer>
</template>
```

### default.vue Layout

```vue
<script setup lang="ts">
const { data: navigation } = await useAsyncData('navigation', async () => {
  const result = await queryCollection('content').path('/navigation').first()
  return result?.meta
})
</script>

<template>
    <div class="min-h-screen flex flex-col bg-base-100">
        <a
            href="#main-content"
            class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:btn focus:btn-primary"
        >
            Skip to content
        </a>
        <Header v-if="navigation?.navLinks" :navigation="navigation" />
        <main id="main-content" class="flex-1"><slot /></main>
        <Footer v-if="navigation?.navLinks" :navigation="navigation" />
    </div>
</template>
```

---

## Navigation Data (Optional Composable)

You can create a composable to share navigation fetching logic:

File: `app/composables/useNavigation.ts`

```typescript
export const useNavigation = () => {
  return useAsyncData('navigation', () => 
    queryCollection('content').path('/navigation').first()
  )
}
```

However, the recommended approach is to fetch directly in the layout and pass as props (see section above).

Navigation data is stored in `content/navigation.md` and fetched in the layout:

File: `app/layouts/default.vue`

```vue
<script setup lang="ts">
const { data: navigation } = await useAsyncData('navigation', async () => {
  const result = await queryCollection('content').path('/navigation').first()
  return result?.meta
})
</script>

<template>
    <div class="min-h-screen flex flex-col bg-base-100">
        <Header v-if="navigation?.navLinks" :navigation="navigation" />
        <main id="main-content" class="flex-1"><slot /></main>
        <Footer v-if="navigation?.navLinks" :navigation="navigation" />
    </div>
</template>
```

**Important:** In Nuxt Content v3, content frontmatter is stored under the `meta` property. Always extract `result?.meta` when fetching content.

Components receive navigation as a prop:

File: `app/components/Header.vue`

```vue
<script setup lang="ts">
defineProps<{
  navigation: any
}>()
</script>

<template>
  <header v-if="navigation?.navLinks" class="sticky top-0 z-50 bg-neutral/95 backdrop-blur-lg border-b border-white/10">
    <!-- navigation.navLinks, navigation.servicesDropdown, etc. -->
  </header>
</template>
```

File: `app/components/Footer.vue`

```vue
<script setup lang="ts">
const props = defineProps<{
  navigation: any
}>()

const currentYear = new Date().getFullYear()
const socialLinks = computed(() => props.navigation?.socialLinks?.filter((s: any) => s.icon) || [])
</script>

<template>
  <footer v-if="navigation?.footerLinks" class="bg-neutral text-white">
    <!-- navigation.footerLinks.product, navigation.footerLinks.company, etc. -->
  </footer>
</template>
```

**Note:** The copyright year is automatically updated using `new Date().getFullYear()`.

---

## Page Example (index.vue)

File: `app/pages/index.vue`

**Important:** In Nuxt Content v3, page frontmatter is stored under `meta`. Always access it via `content?.meta`:

```vue
<script setup lang="ts">
const { data: content } = await useAsyncData('index', () => 
  queryCollection('content').path('/').first()
)

const meta = computed(() => content.value?.meta || {})

useSeoMeta({
  title: () => content.value?.title || 'Home | Your Brand',
  description: () => content.value?.description || 'Your page description.',
  ogTitle: () => meta.value?.ogTitle || 'Your Brand',
  ogDescription: () => meta.value?.ogDescription || 'Your OG description.',
  ogImage: () => meta.value?.ogImage || '/og-default.png',
})

const hero = computed(() => meta.value?.hero)
const features = computed(() => meta.value?.features?.items || [])
const stats = computed(() => meta.value?.stats || [])
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden section-gradient">
      <div class="absolute inset-0 z-0 opacity-20">
        <div class="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-[128px]"></div>
        <div class="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-[128px]"></div>
      </div>

      <div class="relative z-10 container mx-auto px-4 pt-32 pb-20 text-center">
        <div class="max-w-4xl mx-auto">
          <div class="badge-lg bg-primary text-white border-none px-6 py-3 mb-8">
            <Icon name="heroicons:sparkles" class="w-6 h-6 mr-2" />
            <span class="font-semibold">Now Available</span>
          </div>

          <h1 class="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            Your Headline,
            <span class="text-gradient">Supercharged</span>
            by AI
          </h1>

          <p class="text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
            Your subheadline description here.
          </p>

          <div class="flex flex-wrap justify-center gap-4">
            <a href="#" class="btn btn-lg bg-primary hover:bg-primary-hover border-none text-white gap-3 px-8 cursor-pointer">
              <Icon name="heroicons:arrow-down-tray" class="w-6 h-6" />
              Download for Mac
            </a>
            <a href="#" class="btn btn-lg bg-secondary hover:bg-secondary-hover border-none text-white gap-3 px-8 cursor-pointer">
              <Icon name="heroicons:arrow-down-tray" class="w-6 h-6" />
              Download for Windows
            </a>
          </div>
        </div>
      </div>

      <div class="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-base-100 to-transparent"></div>
    </section>

    <!-- Features Section -->
    <section class="section-padding bg-base-200">
      <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-6">
          <div
            v-for="feature in homeStore.features"
            :key="feature.title"
            class="card bg-base-100 shadow-lg cursor-pointer group"
          >
            <div class="card-body">
              <div class="flex items-start gap-6">
                <div :class="[feature.color, 'w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300']">
                  <Icon :name="feature.icon" class="w-9 h-9 text-white" />
                </div>
                <div>
                  <h3 class="card-title text-xl mb-2">{{ feature.title }}</h3>
                  <p class="text-base-content/70">{{ feature.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="section-padding relative overflow-hidden">
      <div class="absolute inset-0 section-gradient"></div>
      <div class="container mx-auto px-4 relative z-10">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight tracking-tight">
              Ready to transform?
            </h2>
          </div>
          <div class="grid grid-cols-2 gap-6">
            <div
              v-for="stat in homeStore.stats"
              :key="stat.label"
              class="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10 cursor-pointer hover:bg-white/15 transition-colors duration-300"
            >
              <div class="stat-value text-primary mb-2">{{ stat.value }}</div>
              <div class="stat-label text-white/80">{{ stat.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
```

---

## Content Files

Content files are stored in the `content/` directory and managed by `@nuxt/content` v3. Each page has a corresponding markdown file with frontmatter for SEO and page-specific data.

**Important:** These page files are working copies populated from the master source `content.md` during the design process.

### Content Structure

```
content/
├── index.md         # Home page content (populated from content.md)
├── about.md         # About page content (populated from content.md)
├── services.md      # Services page content (populated from content.md)
├── solutions.md    # Solutions page content (populated from content.md)
├── navigation.md   # Navigation data (frontmatter meta)
└── navigation.json # Navigation data (JSON fallback)
```

### Content Frontmatter

In Nuxt Content v3, frontmatter is stored under the `meta` property. Example from `content/index.md`:

```markdown
---
title: Home | Verton
description: Create stunning AI-powered websites with Verton.
ogTitle: Verton
ogDescription: Automate your computer with AI.
ogImage: /og-default.png
hero:
  badgeIcon: heroicons:sparkles
  badgeText: Now Available
  title: Your Computer
  titleHighlight: Supercharged
  description: Automate repetitive tasks...
features:
  items:
    - title: System Control
      description: Full control over your system...
      icon: heroicons:cog-6-tooth
      color: bg-secondary
---
```

### Navigation Content

File: `content/navigation.md`

Navigation data is stored in frontmatter and accessed via `meta`:

```markdown
---
navLinks:
  - { label: Home, href: / }
  - { label: About, href: /about }
servicesDropdown:
  - { label: AI Integration, href: # }
solutionsDropdown:
  - { label: For Enterprises, href: # }
socialLinks:
  - { label: Twitter, href: "#", icon: heroicons:hashtag }
footerLinks:
  product:
    - { label: Features, href: "#" }
  company:
    - { label: About, href: /about }
  legal:
    - { label: Privacy, href: "#" }
---
```

Alternatively, use `content/navigation.json` as a fallback for static navigation data.

---

## Form Submission (Resend + Spam Protection)

Forms use **Resend** (`resend.com`) to send transactional emails server-side via Nitro API routes. Two layers of spam protection are included.

### Architecture

```
Form (client) → $fetch → Nitro API (server/api/*.post.ts) → Resend SDK → Email to halo@vertonit.com
                                          │
                                          ├─ Honeypot check (hidden `fax` field)
                                          └─ Rate limit check (3/hr per IP)
```

### Configuration

1. **Create a Resend account** at https://resend.com and verify a sender domain
2. **Set your API key** in `.env`:
   ```
   NUXT_RESEND_API_KEY=re_<your_key>
   NUXT_CONTACT_EMAIL_TO=halo@vertonit.com
   NUXT_CONTACT_EMAIL_FROM=noreply@vertonit.com
   ```
3. **`runtimeConfig`** is already configured in `nuxt.config.ts`

### Creating a New Form

1. **Create the API endpoint** in `server/api/<name>.post.ts`:
   ```ts
   import { Resend } from 'resend'

   export default defineEventHandler(async (event) => {
     const config = useRuntimeConfig()
     const body = await readBody(event)

     if (isSpam(event, body)) {
       return { success: true }
     }

     // validate, then send via Resend
     const resend = new Resend(config.resendApiKey)
     const { data, error } = await resend.emails.send({
       from: config.contactEmailFrom,
       to: config.contactEmailTo,
       subject: `[My Form] ...`,
       text: `...`,
     })

     if (error) throw createError({ statusCode: 500, statusMessage: error.message })
     return { success: true }
   })
   ```

2. **Create the page** with a form that calls the API:
   ```ts
   async function handleSubmit() {
     isSubmitting.value = true
     errorMessage.value = ''
     try {
       await $fetch('/api/<name>', { method: 'POST', body: form.value })
       // show success
     } catch (e: any) {
       errorMessage.value = e.data?.statusMessage || 'Something went wrong.'
     } finally {
       isSubmitting.value = false
     }
   }
   ```

3. **Include the honeypot field** in the form template (near the submit button):
   ```html
   <div aria-hidden="true" class="absolute left-[-9999px] opacity-0 h-0 overflow-hidden">
     <label for="fax">Fax</label>
     <input v-model="form.fax" type="text" name="fax" id="fax" autocomplete="off" tabindex="-1" />
   </div>
   ```

4. **Include `fax: ''`** in the form's reactive object and reset it on success.

### Spam Protection Details

#### Honeypot
- An invisible `fax` input field — hidden via CSS (`absolute left-[-9999px] opacity-0 h-0 overflow-hidden`)
- Bots auto-fill it, humans never see it
- Server silently returns `{ success: true }` without sending the email

#### Rate Limiting
- In-memory `Map<string, number[]>` tracking submission timestamps per IP
- Max **3 submissions per IP per rolling 60-minute window**
- On the 4th hit, server silently returns `{ success: true }` without sending
- Resets on server restart — sufficient for basic protection
- Defined in `server/utils/spam.ts` (auto-imported by Nitro)

### Existing Forms

| Page | API Route | Fields |
|------|-----------|--------|
| `/contact` | `POST /api/contact` | name, email, phone, subject, message |
| `/get-quote` | `POST /api/quote` | name, email, company, service, budget, timeline, message |

---

## Build Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run generate     # Generate static site
npm run preview      # Preview production build
```

---

## Testing

Tests use Playwright. Run all tests:

```bash
npx playwright test
```

Run a single test file:

```bash
npx playwright test tests/navbar.spec.ts
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

---

## Code Style

### TypeScript

- Always use explicit types for function parameters and return values
- Define interfaces for complex data structures (e.g., `NavLink`)
- Prefer `const` over `let`, avoid `var`

### Vue Components

- Use `<script setup lang="ts">` for all components
- Use PascalCase for component names in templates (e.g., `<Header />`)
- Use kebab-case for file names (e.g., `app-header.vue`)
- Use `defineProps` with typed interfaces for component props
- Prefer `ref` and `computed` over reactive objects for primitives

### Naming Conventions

- Components: `PascalCase.vue`
- Types/Interfaces: `PascalCase`
- CSS classes: kebab-case

### Icons and Images

- Use `<Icon name="heroicons:..." />` from @nuxt/icon for icons
- Use `<NuxtImg />` from @nuxt/image for optimized images
- Use full paths: `heroicons:cog-6-tooth` not just `cog`

### SEO

- Use `useSeoMeta()` in each page's `<script setup>`
- Include: title, description, ogTitle, ogDescription, ogImage
- Use `/og-default.png` as the default OG image

---

## External References

- **Nuxt 4 Docs**: https://nuxt.com/docs/getting-started/introduction
- **Tailwind CSS 4**: https://tailwindcss.com/docs/upgrade-guide
- **DaisyUI 5**: https://daisyui.com/docs/install/
- **@nuxt/icon**: https://iconify.nuxt.com/
- **@nuxt/image**: https://image.nuxt.com/
- **@nuxt/content**: https://content.nuxt.com/

---

## Development Notes

- The app uses a `future: { compatibilityVersion: 4 }` configuration
- Color mode is handled client-side with `@nuxtjs/color-mode`
- Theme colors are stored in localStorage under `nuxt-color-mode`
- The layout `default.vue` wraps all pages with `<Header />` and `<Footer />`
- Styling guidelines are defined in [BRAND.md](./BRAND.md)

### Important Implementation Details

1. **Nuxt Content v3 Data Structure**: All content frontmatter is stored under the `meta` property. Access it via `content?.meta` not directly on the content object.

2. **Icon Guards**: Always add `v-if` guards for icons that may be undefined:
   ```vue
   <div v-if="hero?.badgeIcon">
     <Icon :name="hero?.badgeIcon" class="w-6 h-6" />
   </div>
   ```

3. **v-for/v-if**: Never use `v-if` inside `v-for`. Use a computed property to filter instead:
   ```vue
   <!-- Wrong -->
   <a v-for="social in socials" v-if="social.icon">
   
   <!-- Correct -->
   <a v-for="social in filteredSocials">
   ```
   Where `filteredSocials` is a computed property that filters the array.
