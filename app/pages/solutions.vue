<script setup lang="ts">
const { data: content } = await useAsyncData('solutions', () => queryCollection('content').path('/solutions').first())

const meta = computed(() => content.value?.meta || {})

useSeoMeta({
  title: () => content.value?.title || 'Solutions | Verton',
  description: () => content.value?.description || 'Explore Verton\'s AI solutions.',
})

const hero = computed(() => meta.value?.hero)
const solutions = computed(() => meta.value?.solutions?.items || [])
const whyChoose = computed(() => meta.value?.whyChoose)
const benefits = computed(() => meta.value?.whyChoose?.items || [])
const cta = computed(() => meta.value?.cta)
</script>

<template>
  <div>
    <section class="relative min-h-[70vh] flex items-center justify-center overflow-hidden section-gradient">
      <div class="absolute inset-0 z-0 opacity-20">
        <div class="absolute top-20 right-10 w-72 h-72 bg-secondary rounded-full blur-[128px]"></div>
        <div class="absolute bottom-20 left-10 w-96 h-96 bg-primary rounded-full blur-[128px]"></div>
      </div>

      <div class="relative z-10 container mx-auto px-4 pt-32 pb-20 text-center">
        <div class="max-w-4xl mx-auto">
          <div class="badge-lg bg-secondary text-white border-none px-6 py-3 mb-8">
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
        <div class="grid lg:grid-cols-3 gap-8">
          <div
            v-for="solution in solutions"
            :key="solution.title"
            class="card bg-base-200 shadow-xl cursor-pointer group"
          >
            <div class="card-body">
              <div :class="[solution.color, 'w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300']">
                <Icon :name="solution.icon" class="w-9 h-9 text-white" />
              </div>
              <h3 class="card-title text-2xl mb-4">{{ solution.title }}</h3>
              <p class="text-base-content/70 mb-6">{{ solution.description }}</p>
              
              <div class="grid grid-cols-2 gap-4 mb-6">
                <div v-for="stat in solution.stats" :key="stat.label" class="bg-base-100 rounded-xl p-4 text-center">
                  <div class="text-2xl font-bold text-primary mb-1">{{ stat.value }}</div>
                  <div class="text-xs text-base-content/60">{{ stat.label }}</div>
                </div>
              </div>

              <ul class="space-y-3 mb-6">
                <li v-for="feature in solution.features" :key="feature" class="flex items-center gap-3 text-sm">
                  <Icon name="heroicons:check-circle" class="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{{ feature }}</span>
                </li>
              </ul>
              <div class="card-actions justify-end">
                <a href="#" class="btn bg-primary hover:bg-primary-hover border-none text-white cursor-pointer">
                  {{ solution.ctaText }}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding bg-base-200 relative overflow-hidden">
      <div class="absolute top-1/2 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-[128px] -translate-y-1/2"></div>

      <div class="container mx-auto px-4 relative z-10">
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            {{ whyChoose?.title }}
            <span class="text-gradient">{{ whyChoose?.titleHighlight }}</span>
          </h2>
          <p class="text-lg text-base-content/70 max-w-2xl mx-auto">
            {{ whyChoose?.description }}
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="benefit in benefits" :key="benefit.title" class="text-center p-6 rounded-2xl bg-base-100 shadow-lg cursor-pointer group hover:shadow-xl transition-all duration-300">
            <div class="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Icon :name="benefit.icon" class="w-9 h-9 text-white" />
            </div>
            <h3 class="text-xl font-bold mb-2">{{ benefit.title }}</h3>
            <p class="text-base-content/70 text-sm">{{ benefit.description }}</p>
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
          <a href="#" class="btn bg-primary hover:bg-primary-hover border-none text-white gap-2 px-8 cursor-pointer">
            <Icon name="heroicons:rocket-launch" class="w-6 h-6" />
            {{ cta?.ctaPrimaryText }}
          </a>
          <a href="#" class="btn bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 gap-2 px-8 cursor-pointer">
            <Icon name="heroicons:chat-bubble-left-right" class="w-6 h-6" />
            {{ cta?.ctaSecondaryText }}
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
