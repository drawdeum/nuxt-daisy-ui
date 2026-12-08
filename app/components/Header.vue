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
              <img src="/logo.svg" alt="Verton" class="h-8 md:h-10 w-auto" />
            </NuxtLink>
            <h1 class="text-xl md:text-2xl font-bold text-white tracking-tight">Verton</h1>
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
