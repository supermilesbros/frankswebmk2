<template>
  <div class="space-y-6">
    <!-- Form Header -->
    <div>
      <h3 class="text-xl font-semibold text-gray-900 mb-2">
        {{ title }}
      </h3>
      <p class="text-gray-600">
        {{ description }}
      </p>
    </div>

    <!-- Form -->
    <UForm
      :schema="inquirySchema"
      :state="formData"
      class="space-y-6"
      @submit="handleSubmit"
    >
      <!-- Personal Information -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UFormGroup
          label="Full Name"
          name="name"
          required
        >
          <UInput
            v-model="formData.name"
            placeholder="Enter your full name"
            size="lg"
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
            size="lg"
          />
        </UFormGroup>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UFormGroup
          label="Phone Number"
          name="phone"
        >
          <UInput
            v-model="formData.phone"
            type="tel"
            placeholder="(555) 123-4567"
            size="lg"
          />
          <template #help>
            Optional - for faster response
          </template>
        </UFormGroup>

        <UFormGroup
          label="Inquiry Type"
          name="subject"
          required
        >
          <USelect
            v-model="formData.subject"
            :options="subjectOptions"
            placeholder="Select inquiry type..."
            size="lg"
          />
        </UFormGroup>
      </div>

      <!-- Rental-Specific Fields -->
      <div
        v-if="isRentalInquiry"
        class="space-y-4 p-4 bg-blue-50 border border-blue-200 rounded-lg"
      >
        <h4 class="font-medium text-blue-900">
          Rental Information
        </h4>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <UFormGroup
            label="Preferred Date"
            name="preferredDate"
          >
            <UInput
              v-model="formData.preferredDate"
              type="date"
              :min="minDate"
              size="lg"
            />
          </UFormGroup>

          <UFormGroup
            label="Group Size"
            name="groupSize"
          >
            <UInput
              v-model.number="formData.groupSize"
              type="number"
              min="1"
              max="20"
              placeholder="Number of people"
              size="lg"
            />
          </UFormGroup>

          <UFormGroup
            label="Equipment Type"
            name="equipmentType"
          >
            <USelect
              v-model="formData.equipmentType"
              :options="equipmentOptions"
              placeholder="Select equipment..."
              size="lg"
            />
          </UFormGroup>
        </div>
      </div>

      <!-- Group Booking Fields -->
      <div
        v-if="isGroupInquiry"
        class="space-y-4 p-4 bg-green-50 border border-green-200 rounded-lg"
      >
        <h4 class="font-medium text-green-900">
          Group Booking Details
        </h4>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <UFormGroup
            label="Organization/Company"
            name="organization"
          >
            <UInput
              v-model="formData.organization"
              placeholder="Company or organization name"
              size="lg"
            />
          </UFormGroup>

          <UFormGroup
            label="Event Type"
            name="eventType"
          >
            <USelect
              v-model="formData.eventType"
              :options="eventTypeOptions"
              placeholder="Select event type..."
              size="lg"
            />
          </UFormGroup>
        </div>
      </div>

      <!-- Message -->
      <UFormGroup
        label="Message"
        name="message"
        required
      >
        <UTextarea
          v-model="formData.message"
          :placeholder="messagePlaceholder"
          :rows="5"
        />
        <template #help>
          Please provide as much detail as possible to help us assist you better
        </template>
      </UFormGroup>

      <!-- Preferred Contact Method -->
      <UFormGroup
        label="Preferred Contact Method"
        name="preferredContact"
      >
        <div class="flex flex-wrap gap-3">
          <URadio
            v-for="method in contactMethods"
            :key="method.value"
            v-model="formData.preferredContact"
            :value="method.value"
            :label="method.label"
          />
        </div>
      </UFormGroup>

      <!-- Newsletter Signup -->
      <div class="flex items-start gap-3">
        <UCheckbox
          v-model="formData.newsletter"
          name="newsletter"
        />
        <div class="text-sm">
          <label
            for="newsletter"
            class="font-medium text-gray-900 cursor-pointer"
          >
            Subscribe to our newsletter
          </label>
          <p class="text-gray-600 mt-1">
            Get updates on new equipment, seasonal offers, and water conditions
          </p>
        </div>
      </div>

      <!-- Submit Button -->
      <div class="flex flex-col sm:flex-row gap-3 pt-4 border-t">
        <UButton
          type="submit"
          color="primary"
          size="lg"
          class="flex-1 touch-target"
          :loading="loading"
        >
          <UIcon
            name="i-lucide-send"
            class="w-4 h-4 mr-2"
          />
          {{ loading ? 'Sending...' : 'Send Inquiry' }}
        </UButton>
        
        <UButton
          v-if="showReset"
          color="neutral"
          variant="outline"
          size="lg"
          class="touch-target"
          @click="resetForm"
        >
          Reset Form
        </UButton>
      </div>
    </UForm>

    <!-- Success Message -->
    <div
      v-if="showSuccess"
      class="p-4 bg-green-50 border border-green-200 rounded-lg"
    >
      <div class="flex items-start gap-3">
        <UIcon
          name="i-lucide-check-circle"
          class="w-5 h-5 text-green-600 mt-0.5"
        />
        <div class="flex-1">
          <h4 class="font-medium text-green-900 mb-1">
            Message Sent Successfully!
          </h4>
          <p class="text-sm text-green-800">
            Thank you for your inquiry. We'll get back to you within 24 hours via your preferred contact method.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { z } from 'zod'

// Props
interface Props {
  title?: string
  description?: string
  showReset?: boolean
  preselectedSubject?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Send Us a Message',
  description: 'Have a question or special request? Fill out the form below and we\'ll get back to you soon.',
  showReset: true,
  preselectedSubject: ''
})

// Emits
const emit = defineEmits<{
  submit: [data: any]
  success: []
}>()

// Composables
const toast = useToast()

// Form schema
const inquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  subject: z.string().min(1, 'Please select an inquiry type'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  preferredDate: z.string().optional(),
  groupSize: z.number().optional(),
  equipmentType: z.string().optional(),
  organization: z.string().optional(),
  eventType: z.string().optional(),
  preferredContact: z.string().optional(),
  newsletter: z.boolean().optional()
})

// Reactive data
const loading = ref(false)
const showSuccess = ref(false)

const formData = ref({
  name: '',
  email: '',
  phone: '',
  subject: props.preselectedSubject,
  message: '',
  preferredDate: '',
  groupSize: undefined as number | undefined,
  equipmentType: '',
  organization: '',
  eventType: '',
  preferredContact: 'email',
  newsletter: false
})

// Options
const subjectOptions = [
  { label: 'General Inquiry', value: 'general' },
  { label: 'Reservation Request', value: 'reservation' },
  { label: 'Equipment Question', value: 'equipment' },
  { label: 'Group Booking', value: 'group' },
  { label: 'Pricing Information', value: 'pricing' },
  { label: 'Guided Tour Inquiry', value: 'tour' },
  { label: 'Equipment Purchase', value: 'purchase' },
  { label: 'Feedback/Complaint', value: 'feedback' },
  { label: 'Weather/Conditions', value: 'weather' },
  { label: 'Accessibility Needs', value: 'accessibility' },
  { label: 'Other', value: 'other' }
]

const equipmentOptions = [
  { label: 'Kayaks', value: 'kayak' },
  { label: 'Canoes', value: 'canoe' },
  { label: 'Paddleboards', value: 'paddleboard' },
  { label: 'Boats', value: 'boat' },
  { label: 'Mixed Equipment', value: 'mixed' },
  { label: 'Not Sure', value: 'unsure' }
]

const eventTypeOptions = [
  { label: 'Corporate Team Building', value: 'corporate' },
  { label: 'Birthday Party', value: 'birthday' },
  { label: 'School/Educational Group', value: 'educational' },
  { label: 'Family Reunion', value: 'family' },
  { label: 'Scout Group', value: 'scouts' },
  { label: 'Summer Camp', value: 'camp' },
  { label: 'Wedding Party', value: 'wedding' },
  { label: 'Other Celebration', value: 'other' }
]

const contactMethods = [
  { label: 'Email', value: 'email' },
  { label: 'Phone Call', value: 'phone' },
  { label: 'Text Message', value: 'text' }
]

// Computed
const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

const isRentalInquiry = computed(() => {
  return ['reservation', 'equipment', 'pricing', 'tour'].includes(formData.value.subject)
})

const isGroupInquiry = computed(() => {
  return formData.value.subject === 'group'
})

const messagePlaceholder = computed(() => {
  const placeholders: Record<string, string> = {
    reservation: 'Please tell us about your preferred dates, group size, equipment needs, and any special requirements...',
    equipment: 'What equipment are you interested in? Do you have questions about specifications, suitability, or features?',
    group: 'Tell us about your group event - number of participants, preferred dates, type of event, and any special needs...',
    pricing: 'What equipment or services are you interested in pricing for? Include dates and group size if applicable...',
    tour: 'Are you interested in a guided tour? Tell us about your group size, experience level, and preferred dates...',
    feedback: 'We value your feedback! Please share your experience or suggestions for improvement...',
    weather: 'Ask about current water conditions, weather forecasts, or seasonal availability...',
    accessibility: 'Tell us about any accessibility needs or accommodations we can provide...'
  }
  
  return placeholders[formData.value.subject] || 'Please provide details about your inquiry...'
})

// Methods
const handleSubmit = async () => {
  loading.value = true
  showSuccess.value = false

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Emit the form data to parent component
    emit('submit', formData.value)

    // Show success message
    showSuccess.value = true
    emit('success')

    // Show toast notification
    toast.add({
      title: 'Message Sent!',
      description: 'We\'ll get back to you within 24 hours.',
      color: 'green',
      timeout: 5000
    })

    // Reset form after a delay
    setTimeout(() => {
      resetForm()
      showSuccess.value = false
    }, 3000)

  } catch (error) {
    toast.add({
      title: 'Send Failed',
      description: 'There was an error sending your message. Please try again or call us directly.',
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
    phone: '',
    subject: props.preselectedSubject,
    message: '',
    preferredDate: '',
    groupSize: undefined,
    equipmentType: '',
    organization: '',
    eventType: '',
    preferredContact: 'email',
    newsletter: false
  }
  showSuccess.value = false
}

// Auto-format phone number
watch(() => formData.value.phone, (newPhone) => {
  if (newPhone) {
    const digitsOnly = newPhone.replace(/\D/g, '')
    if (digitsOnly.length >= 6) {
      formData.value.phone = `(${digitsOnly.slice(0, 3)}) ${digitsOnly.slice(3, 6)}-${digitsOnly.slice(6, 10)}`
    } else if (digitsOnly.length >= 3) {
      formData.value.phone = `(${digitsOnly.slice(0, 3)}) ${digitsOnly.slice(3)}`
    }
  }
})
</script>

<style scoped>
.touch-target {
  min-height: 44px;
}
</style>