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
            <img src="/logo.svg" alt="Verton" class="h-8 w-auto" />
          </NuxtLink>
          <p class="text-sm text-white/70 max-w-xs mb-6 leading-relaxed">
            Automate your workflow with intelligent AI. The next-generation tool for developers.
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
          Copyright &copy; {{ currentYear }} Verton. All rights reserved.
        </p>
        <p class="text-sm text-white/50">
          Built with Nuxt & DaisyUI
        </p>
      </div>
    </div>
  </footer>
</template>
