<script setup lang="ts">
const { data: content } = await useAsyncData('about', () => queryCollection('content').path('/about').first())

const meta = computed(() => content.value?.meta || {})

useSeoMeta({
  title: () => content.value?.title || 'About | Verton',
  description: () => content.value?.description || 'Learn about Verton.',
  ogTitle: () => meta.value?.ogTitle || 'About Verton',
  ogDescription: () => meta.value?.ogDescription || 'Our story and mission.',
  ogImage: () => meta.value?.ogImage || '/og-default.png',
})

const hero = computed(() => meta.value?.hero)
const mission = computed(() => meta.value?.mission)
const stats = computed(() => meta.value?.stats || [])
const values = computed(() => meta.value?.values?.items || [])
const team = computed(() => meta.value?.team?.items || [])
const cta = computed(() => meta.value?.cta)
</script>

<template>
  <div>
    <section class="section-padding bg-neutral text-white relative overflow-hidden">
      <div class="absolute inset-0 z-0 opacity-20">
        <div class="absolute top-20 right-20 w-72 h-72 bg-primary rounded-full blur-[128px]"></div>
        <div class="absolute bottom-20 left-20 w-96 h-96 bg-secondary rounded-full blur-[128px]"></div>
      </div>

      <div class="container mx-auto px-4 text-center relative z-10">
        <div class="badge-lg bg-primary text-white border-none px-6 py-3 mb-6 inline-flex items-center gap-2">
          <Icon :name="hero?.badgeIcon" class="w-6 h-6 mr-2" />
          <span>{{ hero?.badgeText }}</span>
        </div>

        <h1 class="text-4xl md:text-6xl font-bold text-white mb-6 max-w-4xl mx-auto leading-tight tracking-tight">
          {{ hero?.title }}
          <span class="text-gradient">{{ hero?.titleHighlight }}</span>
          {{ hero?.titleSuffix }}
        </h1>

        <p class="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
          {{ hero?.description }}
        </p>
      </div>
    </section>

    <section class="section-padding bg-base-100">
      <div class="container mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl md:text-4xl font-bold text-base-content mb-6 tracking-tight">
              {{ mission?.title }}
              <span class="text-primary">{{ mission?.titleHighlight }}</span>
            </h2>
            <p v-for="(paragraph, index) in mission?.content" :key="index" class="text-lg text-base-content/80 mb-4 leading-relaxed">
              {{ paragraph }}
            </p>
          </div>

          <div class="bg-base-200 rounded-3xl p-8 border border-base-300">
            <div class="grid grid-cols-2 gap-6">
              <div v-for="stat in stats" :key="stat.label" class="text-center p-4">
                <div class="stat-value text-primary mb-2">{{ stat.value }}</div>
                <div class="stat-label">{{ stat.label }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding bg-base-200 relative overflow-hidden">
      <div class="absolute top-1/2 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[128px] -translate-y-1/2"></div>

      <div class="container mx-auto px-4 relative z-10">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-base-content mb-4 tracking-tight">
            {{ values?.title }}
            <span class="text-gradient">{{ values?.titleHighlight }}</span>
          </h2>
          <p class="text-lg text-base-content/70 max-w-2xl mx-auto">
            {{ values?.description }}
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="value in values" :key="value.title" class="card bg-base-100 shadow-lg cursor-pointer group">
            <div class="card-body items-center text-center">
              <div :class="[value.color, 'w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300']">
                <Icon :name="value.icon" class="w-7 h-7 text-white" />
              </div>
              <h3 class="card-title text-xl">{{ value.title }}</h3>
              <p class="text-base-content/70 text-sm">{{ value.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding bg-base-100">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-base-content mb-4 tracking-tight">
            {{ team?.title }}
            <span class="text-primary">{{ team?.titleHighlight }}</span>
          </h2>
          <p class="text-lg text-base-content/70 max-w-2xl mx-auto">
            {{ team?.description }}
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="member in team" :key="member.name" class="card bg-base-200 shadow-xl cursor-pointer group">
            <div class="card-body items-center text-center">
              <div class="avatar mb-4 group-hover:scale-105 transition-transform duration-300">
                <div class="w-32 rounded-xl ring-4 ring-primary/20">
                  <NuxtImg :src="member.avatar" :alt="member.name" />
                </div>
              </div>
              <h3 class="card-title text-lg">{{ member.name }}</h3>
              <p class="text-sm text-primary font-medium">{{ member.role }}</p>
              <p class="text-sm text-base-content/70 mt-2">{{ member.bio }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding bg-neutral text-white relative overflow-hidden">
      <div class="absolute inset-0 z-0 opacity-20">
        <div class="absolute top-20 left-1/4 w-64 h-64 bg-primary rounded-full blur-[100px]"></div>
        <div class="absolute bottom-20 right-1/4 w-64 h-64 bg-secondary rounded-full blur-[100px]"></div>
      </div>

      <div class="container mx-auto px-4 text-center relative z-10">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">
          {{ cta?.title }}
          <span class="text-primary">{{ cta?.titleHighlight }}</span>
        </h2>
        <p class="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
          {{ cta?.description }}
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <a href="#" class="btn bg-primary hover:bg-primary-hover border-none text-white btn-lg gap-2 px-8 cursor-pointer">
            <Icon name="heroicons:arrow-down-tray" class="w-6 h-6" />
            {{ cta?.ctaPrimaryText }}
          </a>
          <a href="#" class="btn bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 btn-lg gap-2 px-8 cursor-pointer">
            <Icon name="heroicons:question-mark-circle" class="w-6 h-6" />
            {{ cta?.ctaSecondaryText }}
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
