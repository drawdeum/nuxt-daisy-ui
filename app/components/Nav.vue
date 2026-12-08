<script setup lang="ts">
const route = useRoute()

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Pricing', href: '#' },
]

const pagesDropdown = [
  { label: 'Home V1', href: '/' },
  { label: 'Home V2', href: '#' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '#' },
  { label: 'Contact', href: '#' },
  { label: 'Careers', href: '#' },
  { label: 'Pricing', href: '#' },
]

function isActive(path: string): boolean {
  return route.path === path
}
</script>

<template>
  <ul class="menu menu-horizontal px-1 gap-1">
    <li v-for="link in navLinks" :key="link.href">
      <NuxtLink :to="link.href" :class="{ active: isActive(link.href) }">
        {{ link.label }}
      </NuxtLink>
    </li>
    <UiNavDropdown label="Pages" :items="pagesDropdown" />
  </ul>
</template>

