<script setup lang="ts">
const route = useRoute()

useHead({
    titleTemplate: (titleChunk) => {
        if (!titleChunk) return "Verton | Technology Solutions Built for Africa"
        if (titleChunk.includes("Verton")) return titleChunk
        return `${titleChunk} | Verton`
    },
    link: [
        { rel: "canonical", href: `https://vertonit.com${route.path}` },
        {
            rel: "icon",
            type: "image/x-icon",
            href: "/favicon.ico",
        },
        {
            rel: "preconnect",
            href: "https://fonts.googleapis.com",
        },
        {
            rel: "preconnect",
            href: "https://fonts.gstatic.com",
            crossorigin: "",
        },
        {
            rel: "alternate",
            href: "https://vertonit.com",
            hreflang: "en",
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
        {
            type: "application/ld+json",
            innerHTML: JSON.stringify({
                "@context": "https://schema.org",
                "@type": ["Organization", "LocalBusiness"],
                name: "Verton",
                url: "https://vertonit.com",
                logo: "https://vertonit.com/logo.svg",
                description: "Technology Solutions Built for Africa",
            }),
        },
    ],
})
</script>

<template>
    <div>
        <NuxtRouteAnnouncer />
        <NuxtLayout>
            <NuxtPage />
        </NuxtLayout>
    </div>
</template>
