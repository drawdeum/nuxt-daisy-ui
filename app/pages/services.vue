<script setup lang="ts">
const { data: content } = await useAsyncData('services', () => queryCollection('content').path('/services').first())

const meta = computed(() => content.value?.meta || {})

useSeoMeta({
  title: () => content.value?.title || 'Services | Verton',
  description: () => content.value?.description || 'Discover Verton\'s AI-powered services.',
})

const hero = computed(() => meta.value?.hero)
const offer = computed(() => meta.value?.offer)
const services = computed(() => meta.value?.offer?.items || [])
const process = computed(() => meta.value?.process?.steps || [])
const cta = computed(() => meta.value?.cta)
</script>

<template>
  <div>
    <section class="relative min-h-[70vh] flex items-center justify-center overflow-hidden section-gradient">
      <div class="absolute inset-0 z-0 opacity-20">
        <div class="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-[128px]"></div>
        <div class="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-[128px]"></div>
      </div>

      <div class="relative z-10 container mx-auto px-4 pt-32 pb-20 text-center">
        <div class="max-w-4xl mx-auto">
          <div class="badge-lg bg-primary text-white border-none px-6 py-3 mb-8">
            <Icon :name="hero?.badgeIcon" class="w-6 h-6 mr-2" />
            <span class="font-semibold">{{ hero?.badgeText }}</span>
          </div>

          <h1 class="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            {{ hero?.title }}
            <span class="text-gradient">{{ hero?.titleHighlight }}</span>
            {{ hero?.titleSuffix }}
          </h1>

          <p class="text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
            {{ hero?.description }}
          </p>
        </div>
      </div>
    </section>

    <section class="section-padding">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            {{ offer?.title }}
            <span class="text-gradient">{{ offer?.titleHighlight }}</span>
          </h2>
          <p class="text-lg text-base-content/70 max-w-2xl mx-auto">
            {{ offer?.description }}
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <div
            v-for="service in services"
            :key="service.title"
            class="card bg-base-200 shadow-xl cursor-pointer group"
          >
            <div class="card-body">
              <div :class="[service.color, 'w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300']">
                <Icon :name="service.icon" class="w-9 h-9 text-white" />
              </div>
              <h3 class="card-title text-2xl mb-4">{{ service.title }}</h3>
              <p class="text-base-content/70 mb-6">{{ service.description }}</p>
              <ul class="space-y-3 mb-6">
                <li v-for="feature in service.features" :key="feature" class="flex items-center gap-3 text-sm">
                  <Icon name="heroicons:check-circle" class="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{{ feature }}</span>
                </li>
              </ul>
              <div class="card-actions justify-end mt-6">
                <a href="#" class="btn bg-primary hover:bg-primary-hover border-none text-white cursor-pointer">
                  {{ service.ctaText }}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding bg-base-200 relative overflow-hidden">
      <div class="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[128px] -translate-y-1/2"></div>

      <div class="container mx-auto px-4 relative z-10">
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            {{ content?.process?.title }}
            <span class="text-gradient">{{ content?.process?.titleHighlight }}</span>
          </h2>
          <p class="text-lg text-base-content/70 max-w-2xl mx-auto">
            {{ content?.process?.description }}
          </p>
        </div>

        <div class="grid md:grid-cols-4 gap-8">
          <div v-for="(item, index) in process" :key="item.step" class="relative text-center md:text-left">
            <div class="text-7xl font-bold text-secondary/20 mb-4 tracking-tight">{{ item.step }}</div>
            <h3 class="text-xl font-bold mb-2">{{ item.title }}</h3>
            <p class="text-base-content/70 text-sm mb-4">{{ item.description }}</p>
            <div v-if="index < process.length - 1" class="hidden md:block absolute top-12 right-0 translate-x-1/2 -translate-y-1/2">
              <Icon name="heroicons:arrow-long-right" class="w-8 h-8 text-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding relative overflow-hidden">
      <div class="absolute inset-0 section-gradient"></div>
      <div class="absolute inset-0 z-0 opacity-30">
        <div class="absolute top-20 left-1/4 w-64 h-64 bg-primary rounded-full blur-[100px]"></div>
        <div class="absolute bottom-20 right-1/4 w-64 h-64 bg-secondary rounded-full blur-[100px]"></div>
      </div>

      <div class="container mx-auto px-4 relative z-10 text-center">
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
          {{ cta?.title }}
        </h2>
        <p class="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
          {{ cta?.description }}
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <a href="#" class="btn bg-white text-neutral hover:bg-white/90 border-none gap-2 px-8 cursor-pointer">
            <Icon name="heroicons:calendar" class="w-6 h-6" />
            {{ cta?.ctaPrimaryText }}
          </a>
          <a href="#" class="btn bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 gap-2 px-8 cursor-pointer">
            <Icon name="heroicons:envelope" class="w-6 h-6" />
            {{ cta?.ctaSecondaryText }}
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
