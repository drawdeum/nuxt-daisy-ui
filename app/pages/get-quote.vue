<script setup lang="ts">
useSeoMeta({
  title: 'Get a Quote | Verton',
  description: 'Request a quote for your project. Get a detailed proposal within 24 hours.',
  ogTitle: 'Get a Quote | Verton',
  ogDescription: 'Request a quote for your project. Get a detailed proposal within 24 hours.',
})

const { data: servicesData } = await useAsyncData('services-list', () =>
  queryCollection('content').path('/services').first()
)

const form = ref({
  name: '',
  email: '',
  company: '',
  service: '',
  budget: '',
  timeline: '',
  message: '',
  fax: '',
})

const isSubmitting = ref(false)
const isSubmitted = ref(false)
const errorMessage = ref('')

const serviceOptions = computed(() => {
  if (!servicesData.value) return [
    'AI Integration',
    'Workflow Automation',
    'Custom Development',
    'IT Consultancy',
    'Not Sure / Multiple Services',
  ]
  const sd = servicesData.value as any
  return sd?.meta?.offer?.items?.map((s: any) => s.title) || []
})

const budgetOptions = [
  'Under UGX 5,000,000',
  'UGX 5,000,000 - UGX 15,000,000',
  'UGX 15,000,000 - UGX 50,000,000',
  'UGX 50,000,000+',
  'Prefer to discuss',
]

const timelineOptions = [
  'ASAP (Urgent)',
  'Within 1 month',
  'Within 3 months',
  'Within 6 months',
  'Just researching',
]

async function handleSubmit() {
  isSubmitting.value = true
  errorMessage.value = ''
  try {
    await $fetch('/api/quote', { method: 'POST', body: form.value })
    isSubmitted.value = true
    form.value = { name: '', email: '', company: '', service: '', budget: '', timeline: '', message: '', fax: '' }
  } catch (e: any) {
    errorMessage.value = e.data?.statusMessage || e.message || 'Something went wrong. Please try again.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="section-padding bg-neutral text-white relative overflow-hidden">
      <div class="absolute inset-0 z-0 opacity-20">
        <div class="absolute top-20 right-20 w-72 h-72 bg-primary rounded-full blur-[128px]"></div>
        <div class="absolute bottom-20 left-20 w-96 h-96 bg-secondary rounded-full blur-[128px]"></div>
      </div>

      <div class="container mx-auto px-4 text-center relative z-10">
        <h1 class="text-4xl md:text-6xl font-bold text-white mb-6 max-w-4xl mx-auto leading-tight tracking-tight">
          Tell Us About Your <span class="text-secondary italic">Project</span>
        </h1>
        <p class="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
          Fill out the form below and we'll get back to you within 24 hours with a detailed quote and proposal.
        </p>
      </div>
    </section>

    <!-- Quote Form -->
    <section class="section-padding bg-base-100">
      <div class="container mx-auto px-4 max-w-4xl">
        <div class="bg-base-200 border border-base-300 rounded-2xl shadow-xl p-8 md:p-12">
          <div v-if="!isSubmitted">
            <form @submit.prevent="handleSubmit" class="space-y-8">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="form-control">
                  <label class="label">
                    <span class="label-text font-semibold">Full Name <span class="text-error">*</span></span>
                  </label>
                  <input v-model="form.name" type="text" placeholder="John Doe" class="input input-bordered w-full" required />
                </div>
                <div class="form-control">
                  <label class="label">
                    <span class="label-text font-semibold">Email Address <span class="text-error">*</span></span>
                  </label>
                  <input v-model="form.email" type="email" placeholder="john@company.com" class="input input-bordered w-full" required />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="form-control">
                  <label class="label">
                    <span class="label-text font-semibold">Company / Organisation</span>
                  </label>
                  <input v-model="form.company" type="text" placeholder="Acme Ltd" class="input input-bordered w-full" />
                </div>
                <div class="form-control">
                  <label class="label">
                    <span class="label-text font-semibold">Service Interested In <span class="text-error">*</span></span>
                  </label>
                  <select v-model="form.service" class="select select-bordered w-full" required>
                    <option value="" disabled>Select a service</option>
                    <option v-for="s in serviceOptions" :key="s" :value="s">{{ s }}</option>
                  </select>
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="form-control">
                  <label class="label">
                    <span class="label-text font-semibold">Estimated Budget</span>
                  </label>
                  <select v-model="form.budget" class="select select-bordered w-full">
                    <option value="" disabled>Select budget range</option>
                    <option v-for="b in budgetOptions" :key="b" :value="b">{{ b }}</option>
                  </select>
                </div>
                <div class="form-control">
                  <label class="label">
                    <span class="label-text font-semibold">Project Timeline</span>
                  </label>
                  <select v-model="form.timeline" class="select select-bordered w-full">
                    <option value="" disabled>Select timeline</option>
                    <option v-for="t in timelineOptions" :key="t" :value="t">{{ t }}</option>
                  </select>
                </div>
              </div>

              <div class="form-control">
                <label class="label">
                  <span class="label-text font-semibold">Project Details <span class="text-error">*</span></span>
                </label>
                <textarea v-model="form.message" placeholder="Tell us about your project, goals, and any specific requirements..." class="textarea textarea-bordered w-full min-h-[180px]" required></textarea>
              </div>

              <div aria-hidden="true" class="absolute left-[-9999px] opacity-0 h-0 overflow-hidden">
                <label for="fax">Fax</label>
                <input v-model="form.fax" type="text" name="fax" id="fax" autocomplete="off" tabindex="-1" />
              </div>

              <p v-if="errorMessage" role="alert" class="text-error text-sm font-medium text-center">
                {{ errorMessage }}
              </p>

              <button type="submit" :disabled="isSubmitting" class="btn btn-secondary btn-block px-12 text-white">
                <template v-if="!isSubmitting">Request Quote</template>
                <template v-else><span class="loading loading-spinner"></span> Processing...</template>
              </button>

              <p class="text-center text-sm text-base-content/50">
                By submitting this form, you agree to our privacy policy. We'll never share your information.
              </p>
            </form>
          </div>

          <!-- Success State -->
          <div v-else class="text-center py-16">
            <div class="w-24 h-24 bg-secondary text-white rounded-full flex items-center justify-center mx-auto mb-8">
              <Icon name="heroicons:check" class="w-10 h-10" />
            </div>
            <h3 class="text-3xl font-bold text-base-content mb-4">Quote Requested!</h3>
            <p class="text-base-content/70 text-lg mb-8 max-w-md mx-auto">
              Thank you for your interest. Our team will review your project details and get back to you within 24 hours with a tailored quote.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <NuxtLink to="/" class="btn btn-outline btn-secondary px-8">Back to Home</NuxtLink>
              <button @click="isSubmitted = false" class="btn btn-primary px-8">Request Another</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
