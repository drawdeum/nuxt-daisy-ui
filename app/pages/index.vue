<script setup lang="ts">
const { data: content } = await useAsyncData('index', () => 
  queryCollection('content').path('/').first()
)

const meta = computed(() => content.value?.meta || {})

useSeoMeta({
  title: () => content.value?.title || 'Home | Verton',
  description: () => content.value?.description || 'Create stunning AI-powered websites with Verton.',
  ogTitle: () => meta.value?.ogTitle || 'Verton',
  ogDescription: () => meta.value?.ogDescription || 'Automate your computer with AI.',
  ogImage: () => meta.value?.ogImage || '/og-default.png',
})

const hero = computed(() => meta.value?.hero)
const quickSetup = computed(() => meta.value?.quickSetup)
const features = computed(() => meta.value?.features?.items || [])
const cta = computed(() => meta.value?.cta)
const testimonials = computed(() => meta.value?.testimonials?.items || [])
const stats = computed(() => meta.value?.stats || [])
</script>

<template>
  <div>
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden section-gradient">
      <div class="absolute inset-0 z-0 opacity-20">
        <div class="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-[128px]"></div>
        <div class="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-[128px]"></div>
      </div>

      <div class="relative z-10 container mx-auto px-4 pt-32 pb-20 text-center">
        <div class="max-w-4xl mx-auto">
          <div v-if="hero?.badgeIcon" class="badge-lg bg-primary text-white border-none px-6 py-3 mb-8">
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

          <div class="flex flex-wrap justify-center gap-4">
            <a href="#" class="btn btn-lg bg-primary hover:bg-primary-hover border-none text-white gap-3 px-8 cursor-pointer">
              <Icon name="heroicons:arrow-down-tray" class="w-6 h-6" />
              {{ hero?.ctaMacText }}
            </a>
            <a href="#" class="btn btn-lg bg-secondary hover:bg-secondary-hover border-none text-white gap-3 px-8 cursor-pointer">
              <Icon name="heroicons:arrow-down-tray" class="w-6 h-6" />
              {{ hero?.ctaWindowsText }}
            </a>
          </div>
        </div>
      </div>

      <div class="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-base-100 to-transparent"></div>
    </section>

    <section class="section-padding relative overflow-hidden">
      <div class="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-[128px]"></div>

      <div class="container mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div v-if="quickSetup?.badgeIcon" class="badge-lg bg-secondary text-white border-none px-4 py-2 mb-6 inline-flex items-center gap-2">
              <Icon :name="quickSetup?.badgeIcon" class="w-5 h-5" />
              <span>{{ quickSetup?.badgeText }}</span>
            </div>

            <h2 class="text-4xl md:text-5xl font-bold text-base-content mb-6 leading-tight tracking-tight">
              {{ quickSetup?.title }}
              <span class="text-primary">{{ quickSetup?.titleHighlight }}</span>
            </h2>

            <p class="text-lg text-base-content/70 mb-8 leading-relaxed">
              {{ quickSetup?.description }}
            </p>

            <div class="flex flex-wrap gap-4 mb-12">
              <a href="#" class="btn bg-primary hover:bg-primary-hover border-none text-white gap-2 cursor-pointer">
                <Icon name="heroicons:device-phone-mobile" class="w-5 h-5" />
                {{ quickSetup?.ctaMacText }}
              </a>
              <a href="#" class="btn bg-secondary hover:bg-secondary-hover border-none text-white gap-2 cursor-pointer">
                <Icon name="heroicons:window" class="w-5 h-5" />
                {{ quickSetup?.ctaWindowsText }}
              </a>
            </div>

            <div class="grid grid-cols-2 gap-6">
              <div v-for="stat in stats" :key="stat.label" class="text-center p-4 rounded-2xl bg-base-200/50">
                <div class="stat-value text-primary mb-2">{{ stat.value }}</div>
                <div class="stat-label text-base-content/60">{{ stat.label }}</div>
              </div>
            </div>
          </div>

          <div class="relative">
            <div class="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-3xl blur-lg opacity-20"></div>
            <div class="relative bg-base-200 rounded-2xl p-6 border border-secondary/20 shadow-xl">
              <div class="flex items-center gap-2 mb-4">
                <div class="w-3 h-3 rounded-full bg-primary"></div>
                <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div class="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div class="font-mono text-sm space-y-3">
                <p class="text-secondary">$ npm install -g verton</p>
                <p class="text-green-500">✓ Installed successfully</p>
                <p class="text-white/80">$ verton init my-project</p>
                <p class="text-primary">→ Setting up AI agent...</p>
                <p class="text-green-500">✓ Ready to automate!</p>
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
          <div v-if="content?.features?.badgeIcon" class="badge-lg bg-primary text-white border-none px-4 py-2 mb-6 inline-flex items-center gap-2">
            <Icon :name="content?.features?.badgeIcon" class="w-5 h-5" />
            <span>{{ content?.features?.badgeText }}</span>
          </div>

          <h2 class="text-4xl md:text-5xl font-bold text-base-content mb-4 tracking-tight">
            {{ content?.features?.title }}
            <span class="text-gradient">{{ content?.features?.titleHighlight }}</span>
          </h2>

          <p class="text-lg text-base-content/70 max-w-2xl mx-auto">
            {{ content?.features?.description }}
          </p>
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          <div
            v-for="feature in features"
            :key="feature.title"
            class="card bg-base-100 shadow-lg cursor-pointer group"
          >
            <div class="card-body">
              <div class="flex items-start gap-6">
                <div v-if="feature.icon" :class="[feature.color, 'w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300']">
                  <Icon :name="feature.icon" class="w-9 h-9 text-white" />
                </div>
                <div>
                  <h3 class="card-title text-xl mb-2">{{ feature.title }}</h3>
                  <p class="text-base-content/70">{{ feature.description }}</p>
                </div>
              </div>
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

      <div class="container mx-auto px-4 relative z-10">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight tracking-tight">
              {{ cta?.title }}
              <span class="text-primary">{{ cta?.titleHighlight }}</span>
            </h2>

            <p class="text-xl text-white/70 mb-8 leading-relaxed">
              {{ cta?.description }}
            </p>

            <div class="flex flex-wrap gap-4">
              <a href="#" class="btn bg-white text-neutral hover:bg-white/90 border-none gap-2 px-8 cursor-pointer">
                <Icon name="heroicons:arrow-down-tray" class="w-5 h-5" />
                {{ cta?.ctaPrimaryText }}
              </a>
              <a href="#" class="btn bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 gap-2 px-8 cursor-pointer">
                <Icon name="heroicons:play" class="w-5 h-5" />
                {{ cta?.ctaSecondaryText }}
              </a>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-6">
            <div
              v-for="stat in stats"
              :key="stat.label"
              class="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10 cursor-pointer hover:bg-white/15 transition-colors duration-300"
            >
              <div class="stat-value text-primary mb-2">{{ stat.value }}</div>
              <div class="stat-label text-white/80">{{ stat.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding bg-base-200">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <div v-if="content?.testimonials?.badgeIcon" class="badge-lg bg-secondary text-white border-none px-4 py-2 mb-6 inline-flex items-center gap-2">
            <Icon :name="content?.testimonials?.badgeIcon" class="w-5 h-5" />
            <span>{{ content?.testimonials?.badgeText }}</span>
          </div>

          <h2 class="text-4xl md:text-5xl font-bold text-base-content mb-4 tracking-tight">
            {{ content?.testimonials?.title }}
            <span class="text-gradient">{{ content?.testimonials?.titleHighlight }}</span>
          </h2>

          <p class="text-lg text-base-content/70 max-w-2xl mx-auto">
            {{ content?.testimonials?.description }}
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="testimonial in testimonials"
            :key="testimonial.name"
            class="card bg-base-100 shadow-lg cursor-pointer"
          >
            <div class="card-body">
              <div class="flex items-center gap-3 mb-4">
                <div class="avatar">
                  <div class="w-12 rounded-xl">
                    <NuxtImg :src="testimonial.avatar" :alt="testimonial.name" />
                  </div>
                </div>
                <div>
                  <p class="font-semibold text-sm">{{ testimonial.name }}</p>
                  <p class="text-xs text-primary font-medium">{{ testimonial.handle }}</p>
                </div>
              </div>
              <p class="text-sm text-base-content/70 mb-4">{{ testimonial.quote }}</p>
              <div class="flex gap-1">
                <Icon v-for="i in 5" :key="i" name="heroicons:star-solid" class="w-5 h-5 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
