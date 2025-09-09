<template>
  <UCard>
    <template #header>
      <div class="flex items-center gap-3">
        <UIcon
          name="i-lucide-message-circle"
          class="w-5 h-5 text-primary-600"
        />
        <h3 class="text-lg font-semibold">
          Quick Contact
        </h3>
      </div>
    </template>

    <div class="space-y-4">
      <p class="text-sm text-gray-600">
        Have a quick question? Send us a message and we'll get back to you soon.
      </p>

      <UForm
        :schema="quickContactSchema"
        :state="formData"
        class="space-y-4"
        @submit="handleSubmit"
      >
        <UFormGroup
          label="Your Name"
          name="name"
          required
        >
          <UInput
            v-model="formData.name"
            placeholder="Enter your name"
            size="sm"
          />
        </UFormGroup>

        <UFormGroup
          label="Email Address"
          name="email"
          required
        >
          <UInput
            v-model="formData.email"
            type="email"
            placeholder="your@email.com"
            size="sm"
          />
        </UFormGroup>

        <UFormGroup
          label="Quick Message"
          name="message"
          required
        >
          <UTextarea
            v-model="formData.message"
            placeholder="What can we help you with?"
            :rows="3"
          />
        </UFormGroup>

        <UButton
          type="submit"
          color="primary"
          size="sm"
          block
          :loading="loading"
        >
          <UIcon
            name="i-lucide-send"
            class="w-4 h-4 mr-2"
          />
          {{ loading ? 'Sending...' : 'Send Message' }}
        </UButton>
      </UForm>

      <!-- Success State -->
      <div
        v-if="showSuccess"
        class="p-3 bg-green-50 border border-green-200 rounded-lg"
      >
        <div class="flex items-center gap-2">
          <UIcon
            name="i-lucide-check-circle"
            class="w-4 h-4 text-green-600"
          />
          <span class="text-sm font-medium text-green-900">
            Message sent! We'll get back to you soon.
          </span>
        </div>
      </div>

      <!-- Contact Info -->
      <div class="pt-4 border-t border-gray-200">
        <div class="space-y-2 text-xs text-gray-600">
          <div class="flex items-center gap-2">
            <UIcon
              name="i-lucide-phone"
              class="w-3 h-3"
            />
            <span>(555) 123-4567</span>
          </div>
          <div class="flex items-center gap-2">
            <UIcon
              name="i-lucide-mail"
              class="w-3 h-3"
            />
            <span>info@frankslivery.com</span>
          </div>
          <div class="flex items-center gap-2">
            <UIcon
              name="i-lucide-clock"
              class="w-3 h-3"
            />
            <span>Daily 8AM - 6PM</span>
          </div>
        </div>
      </div>
    </div>
  </UCard>
</template>

<script setup lang="ts">
import { z } from 'zod'

// Props
interface Props {
  preselectedSubject?: string
}

const props = withDefaults(defineProps<Props>(), {
  preselectedSubject: 'general'
})

// Composables
const { submitInquiry } = useInquiry()
const toast = useToast()

// Form schema
const quickContactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  message: z.string().min(5, 'Message must be at least 5 characters')
})

// Reactive data
const loading = ref(false)
const showSuccess = ref(false)

const formData = ref({
  name: '',
  email: '',
  message: ''
})

// Methods
const handleSubmit = async () => {
  loading.value = true
  showSuccess.value = false

  try {
    // Prepare inquiry data
    const inquiryData = {
      name: formData.value.name,
      email: formData.value.email,
      phone: '',
      subject: props.preselectedSubject,
      message: formData.value.message,
      preferredContact: 'email'
    }

    const response = await submitInquiry(inquiryData)

    if (response.status === 'sent') {
      showSuccess.value = true
      
      // Reset form after delay
      setTimeout(() => {
        resetForm()
        showSuccess.value = false
      }, 3000)

      toast.add({
        title: 'Message Sent!',
        description: 'We\'ll get back to you within 24 hours.',
        color: 'green',
        timeout: 3000
      })
    } else {
      throw new Error(response.message)
    }
  } catch (error) {
    toast.add({
      title: 'Send Failed',
      description: 'Please try again or call us directly.',
      color: 'red',
      timeout: 5000
    })
  } finally {
    loading.value = false
  }
}

const resetForm = () => {
  formData.value = {
    name: '',
    email: '',
    message: ''
  }
}
</script>