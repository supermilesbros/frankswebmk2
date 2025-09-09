<template>
  <div class="space-y-6">
    <div>
      <h4 class="text-lg font-medium mb-4">
        Your Contact Information
      </h4>
      <p class="text-gray-600 mb-6">
        We'll use this information to confirm your booking and provide pickup instructions.
      </p>
    </div>

    <!-- Customer Information Form -->
    <div class="space-y-6">
      <!-- Name and Email -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UFormGroup
          label="Full Name"
          name="customerName"
          required
        >
          <UInput
            :model-value="name"
            placeholder="Enter your full name"
            size="lg"
            @update:model-value="updateName"
          />
        </UFormGroup>

        <UFormGroup
          label="Email Address"
          name="customerEmail"
          required
        >
          <UInput
            :model-value="email"
            type="email"
            placeholder="your@email.com"
            size="lg"
            @update:model-value="updateEmail"
          />
          <template #help>
            We'll send your booking confirmation to this email
          </template>
        </UFormGroup>
      </div>

      <!-- Phone Number -->
      <UFormGroup
        label="Phone Number"
        name="customerPhone"
        required
      >
        <UInput
          :model-value="phone"
          type="tel"
          placeholder="(555) 123-4567"
          size="lg"
          @update:model-value="updatePhone"
        />
        <template #help>
          We may call to confirm details or provide updates about your rental
        </template>
      </UFormGroup>

      <!-- Special Requests -->
      <UFormGroup
        label="Special Requests or Notes"
        name="specialRequests"
      >
        <UTextarea
          :model-value="specialRequests"
          placeholder="Any special requests, accessibility needs, or additional information..."
          :rows="4"
          @update:model-value="updateSpecialRequests"
        />
        <template #help>
          Optional: Let us know about any special requirements or questions
        </template>
      </UFormGroup>
    </div>

    <!-- Contact Preferences -->
    <div class="p-4 bg-blue-50 border border-blue-200 rounded-lg">
      <div class="flex items-start gap-3">
        <UIcon
          name="i-lucide-info"
          class="w-5 h-5 text-blue-600 mt-0.5"
        />
        <div class="flex-1">
          <h5 class="font-medium text-blue-900 mb-2">
            How we'll contact you
          </h5>
          <ul class="text-sm text-blue-800 space-y-1">
            <li>• Booking confirmation will be sent via email</li>
            <li>• We may call 24-48 hours before your rental for final confirmation</li>
            <li>• Weather updates and important notices will be sent by text/email</li>
            <li>• Emergency contact information will be provided with your confirmation</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Privacy Notice -->
    <div class="text-xs text-gray-500 p-4 bg-gray-50 rounded-lg">
      <p class="mb-2">
        <strong>Privacy Notice:</strong> Your personal information is used solely for booking management and customer service. We do not share your information with third parties except as necessary to provide our services.
      </p>
      <p>
        By providing your contact information, you agree to receive booking-related communications from Frank's Livery.
      </p>
    </div>

    <!-- Form Validation Summary -->
    <div
      v-if="showValidationSummary"
      class="p-4 bg-amber-50 border border-amber-200 rounded-lg"
    >
      <div class="flex items-start gap-3">
        <UIcon
          name="i-lucide-alert-triangle"
          class="w-5 h-5 text-amber-600 mt-0.5"
        />
        <div class="flex-1">
          <h5 class="font-medium text-amber-900 mb-2">
            Please complete all required fields
          </h5>
          <ul class="text-sm text-amber-800 space-y-1">
            <li
              v-if="!name"
              class="flex items-center gap-2"
            >
              <UIcon
                name="i-lucide-x"
                class="w-3 h-3"
              />
              Full name is required
            </li>
            <li
              v-if="!email || !isValidEmail"
              class="flex items-center gap-2"
            >
              <UIcon
                name="i-lucide-x"
                class="w-3 h-3"
              />
              Valid email address is required
            </li>
            <li
              v-if="!phone || !isValidPhone"
              class="flex items-center gap-2"
            >
              <UIcon
                name="i-lucide-x"
                class="w-3 h-3"
              />
              Valid phone number is required
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Props
interface Props {
  name: string
  email: string
  phone: string
  specialRequests?: string
}

const props = withDefaults(defineProps<Props>(), {
  specialRequests: ''
})

// Emits
const emit = defineEmits<{
  'update:name': [value: string]
  'update:email': [value: string]
  'update:phone': [value: string]
  'update:specialRequests': [value: string]
}>()

// Reactive data
const showValidationSummary = ref(false)

// Computed
const isValidEmail = computed(() => {
  if (!props.email) return false
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(props.email)
})

const isValidPhone = computed(() => {
  if (!props.phone) return false
  // Remove all non-digit characters and check if we have at least 10 digits
  const digitsOnly = props.phone.replace(/\D/g, '')
  return digitsOnly.length >= 10
})

const isFormValid = computed(() => {
  return !!(props.name && isValidEmail.value && isValidPhone.value)
})

// Methods
const updateName = (value: string) => {
  emit('update:name', value)
  updateValidationSummary()
}

const updateEmail = (value: string) => {
  emit('update:email', value)
  updateValidationSummary()
}

const updatePhone = (value: string) => {
  // Auto-format phone number as user types
  const digitsOnly = value.replace(/\D/g, '')
  let formatted = digitsOnly

  if (digitsOnly.length >= 6) {
    formatted = `(${digitsOnly.slice(0, 3)}) ${digitsOnly.slice(3, 6)}-${digitsOnly.slice(6, 10)}`
  } else if (digitsOnly.length >= 3) {
    formatted = `(${digitsOnly.slice(0, 3)}) ${digitsOnly.slice(3)}`
  }

  emit('update:phone', formatted)
  updateValidationSummary()
}

const updateSpecialRequests = (value: string) => {
  emit('update:specialRequests', value)
}

const updateValidationSummary = () => {
  // Show validation summary if user has started filling out the form but it's incomplete
  const hasStartedForm = !!(props.name || props.email || props.phone)
  showValidationSummary.value = hasStartedForm && !isFormValid.value
}

// Watch for changes to show/hide validation summary
watch([() => props.name, () => props.email, () => props.phone], () => {
  updateValidationSummary()
})
</script>