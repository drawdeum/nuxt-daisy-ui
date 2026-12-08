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
