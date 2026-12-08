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
        <BackToTop />
    </div>
</template>
