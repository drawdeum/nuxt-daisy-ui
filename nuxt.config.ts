import tailwindcss from '@tailwindcss/vite'

const siteName = 'Verton'

export default defineNuxtConfig({
  compatibilityDate: '2026-03-01',
  devtools: { enabled: true },

  app: {
    baseURL: '/',
  },

  future: {
    compatibilityVersion: 4,
  },

  features: {
    inlineStyles: true,
  },

  modules: [
    '@nuxtjs/color-mode',
    '@nuxtjs/seo',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxtjs/google-fonts',
    '@nuxt/content',
    '@nuxtjs/fontaine',
    'nuxt-svgo',
    'nuxt-swiper',
    'nuxt-gtag',
    'nuxt-llms',
  ],

  runtimeConfig: {
    ogImageSecret: process.env.NUXT_OG_IMAGE_SECRET,
    resendApiKey: '',
    contactEmailTo: 'halo@vertonit.com',
    contactEmailFrom: 'noreply@vertonit.com',
    public: {
      siteName,
    },
  },

  site: {
    url: 'https://vertonit.com',
  },

  gtag: {
    id: 'G-27ZV4N8L5Q',
  },

  svgo: {
    dts: true,
    svgoConfig: {},
  },

  image: {
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
    },
    domains: ['images.unsplash.com'],
  },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: ['vue-countup-v3', '@vue/devtools-core', '@vue/devtools-kit'],
    },
  },

  colorMode: {
    preference: 'system',
    fallback: 'dark',
    dataValue: 'theme',
    classSuffix: '',
    storageKey: 'nuxt-color-mode',
    themes: ['light', 'dark'],
  },

  seo: {
    siteName,
    siteUrl: 'https://vertonit.com',
  },

  googleFonts: {
    families: {
      'Space Grotesk': [400, 500, 600, 700],
    },
    display: 'swap',
    preload: true,
  },

  fontMetrics: {
    fallbacks: ['Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans'],
  },

  llms: {
    domain: 'https://vertonit.com',
    title: 'Verton',
    description: 'Technology Solutions Built for Africa — We build websites, apps, and data systems for East African organizations.',
    sections: [
      {
        title: 'Company',
        description: 'Learn more about Verton.',
        links: [
          { title: 'About Us', description: 'Our story, mission, and values.', href: '/about' },
          { title: 'Contact', description: 'Get in touch with our team.', href: '/contact' },
        ],
      },
      {
        title: 'Services',
        description: 'IT services we offer.',
        links: [
          { title: 'Website Design', description: 'Professional website design and development.', href: '/services' },
          { title: 'Web & Mobile Apps', description: 'Custom application development.', href: '/services' },
        ],
      },
    ],
  },

  icon: {
    serverBundle: 'local',
    fetchTimeout: 5000,
  },

  routeRules: {
    '/services/**': { prerender: false },
  },

  robots: {
    disallow: ['/dev/', '/api/'],
  },

  sitemap: {
    urls: [
      { loc: '/', priority: 1.0, changefreq: 'weekly' },
      { loc: '/about', priority: 0.8, changefreq: 'monthly' },
      { loc: '/contact', priority: 0.7, changefreq: 'monthly' },
    ],
  },
})
