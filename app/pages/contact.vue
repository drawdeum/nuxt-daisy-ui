<script setup lang="ts">
useSeoMeta({
  title: 'Contact Us | Verton',
  description: 'Get in touch with Verton for your next AI project.',
  ogTitle: 'Contact Us | Verton',
  ogDescription: 'Get in touch with Verton for your next AI project.',
})

const form = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  fax: '',
})

const isSubmitting = ref(false)
const isSubmitted = ref(false)
const errorMessage = ref('')

const subjectOptions = [
  { value: '', label: 'Select a subject…' },
  { value: 'general', label: 'General Enquiry' },
  { value: 'quote', label: 'Request a Quote' },
  { value: 'support', label: 'Technical Support' },
  { value: 'partnership', label: 'Partnership or Collaboration' },
  { value: 'other', label: 'Something Else' },
]

async function handleSubmit() {
  isSubmitting.value = true
  errorMessage.value = ''
  try {
    await $fetch('/api/contact', { method: 'POST', body: form.value })
    isSubmitted.value = true
    form.value = { name: '', email: '', phone: '', subject: '', message: '', fax: '' }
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
          Get in <span class="text-secondary">Touch</span>
        </h1>
        <p class="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
          Have a project in mind? We'd love to hear from you. Send us a message and we'll respond within 24 hours.
        </p>
      </div>
    </section>

    <!-- Contact Form -->
    <section class="section-padding bg-base-100">
      <div class="container mx-auto px-4 max-w-4xl">
        <div class="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-12 md:gap-20 items-start">
          <!-- Form -->
          <div>
            <h2 class="text-2xl md:text-3xl font-bold text-base-content mb-8">
              Send Us a Message
            </h2>

            <form v-if="!isSubmitted" @submit.prevent="handleSubmit" class="space-y-6">
              <div class="form-control">
                <label class="label">
                  <span class="label-text font-semibold">Full Name <span class="text-error">*</span></span>
                </label>
                <input v-model="form.name" type="text" placeholder="e.g. David Ochieng" class="input input-bordered w-full" required />
              </div>

              <div class="form-control">
                <label class="label">
                  <span class="label-text font-semibold">Email Address <span class="text-error">*</span></span>
                </label>
                <input v-model="form.email" type="email" placeholder="e.g. david@organisation.org" class="input input-bordered w-full" required />
              </div>

              <div class="form-control">
                <label class="label">
                  <span class="label-text font-semibold">Phone Number <span class="text-base-content/50">(optional)</span></span>
                </label>
                <input v-model="form.phone" type="tel" placeholder="e.g. +256 700 965 287" class="input input-bordered w-full" />
              </div>

              <div class="form-control">
                <label class="label">
                  <span class="label-text font-semibold">Subject <span class="text-error">*</span></span>
                </label>
                <select v-model="form.subject" class="select select-bordered w-full" required>
                  <option v-for="opt in subjectOptions" :key="opt.value" :value="opt.value">
                    {{ opt.label }}
                  </option>
                </select>
              </div>

              <div class="form-control">
                <label class="label">
                  <span class="label-text font-semibold">Message <span class="text-error">*</span></span>
                </label>
                <textarea v-model="form.message" placeholder="Tell us about your project or question" class="textarea textarea-bordered w-full min-h-[128px]" required></textarea>
              </div>

              <div aria-hidden="true" class="absolute left-[-9999px] opacity-0 h-0 overflow-hidden">
                <label for="fax">Fax</label>
                <input v-model="form.fax" type="text" name="fax" id="fax" autocomplete="off" tabindex="-1" />
              </div>

              <p v-if="errorMessage" role="alert" class="text-error text-sm font-medium">
                {{ errorMessage }}
              </p>

              <button type="submit" :disabled="isSubmitting" class="btn btn-primary px-8">
                <template v-if="!isSubmitting">Send Message</template>
                <template v-else><span class="loading loading-spinner"></span> Sending...</template>
              </button>
            </form>

            <!-- Success State -->
            <div v-else class="text-center py-16">
              <div class="w-24 h-24 bg-secondary text-white rounded-full flex items-center justify-center mx-auto mb-8">
                <Icon name="heroicons:check" class="w-10 h-10" />
              </div>
              <h3 class="text-3xl font-bold text-base-content mb-4">Message Sent!</h3>
              <p class="text-base-content/70 text-lg mb-8 max-w-md mx-auto">
                Thank you for reaching out. A team member will get back to you within 24 hours.
              </p>
              <button @click="isSubmitted = false" class="btn btn-primary px-8">
                Send Another Message
              </button>
            </div>
          </div>

          <!-- Contact Info -->
          <div class="pt-8 md:pt-14">
            <h3 class="text-xl font-bold text-base-content mb-7">
              Or Reach Us Directly
            </h3>

            <div class="space-y-6">
              <div class="flex items-start gap-4">
                <div class="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Icon name="heroicons:envelope" class="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <div class="text-sm font-medium text-base-content/50">Email</div>
                  <a href="mailto:halo@vertonit.com" class="text-base-content hover:text-secondary transition-colors">halo@vertonit.com</a>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Icon name="heroicons:phone" class="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <div class="text-sm font-medium text-base-content/50">Phone</div>
                  <a href="tel:+256700965287" class="text-base-content hover:text-secondary transition-colors">+256 700 965 287</a>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Icon name="heroicons:map-pin" class="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <div class="text-sm font-medium text-base-content/50">Address</div>
                  <div class="text-base-content">Kampala, Uganda</div>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Icon name="heroicons:clock" class="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <div class="text-sm font-medium text-base-content/50">Working Hours</div>
                  <div class="text-base-content">Mon – Fri, 8:00 AM – 5:30 PM EAT</div>
                </div>
              </div>
            </div>

            <div class="bg-base-200 border-l-4 border-secondary rounded-lg p-4 mt-8">
              <p class="text-sm font-medium text-base-content">
                We respond to all enquiries within one business day. For urgent matters, please call directly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
