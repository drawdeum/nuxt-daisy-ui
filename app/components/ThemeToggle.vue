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
