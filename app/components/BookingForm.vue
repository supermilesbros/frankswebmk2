<template>
  <div class="space-y-6">
    <!-- Progress Indicator -->
    <div class="mb-8">
      <div class="flex items-center justify-between mb-4">
        <div
          v-for="(step, index) in steps"
          :key="step.id"
          class="flex items-center"
          :class="{ 'flex-1': index < steps.length - 1 }"
        >
          <div
            class="flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-colors"
            :class="getStepClasses(index)"
          >
            <UIcon
              v-if="index < currentStep"
              name="i-lucide-check"
              class="w-4 h-4"
            />
            <span v-else>
              {{ index + 1 }}
            </span>
          </div>
          <div
            v-if="index < steps.length - 1"
            class="flex-1 h-0.5 mx-4 transition-colors"
            :class="index < currentStep ? 'bg-primary-500' : 'bg-gray-200'"
          />
        </div>
      </div>
      <div class="text-center">
        <h3 class="text-lg font-semibold">
          {{ steps[currentStep].title }}
        </h3>
        <p class="text-gray-600 text-sm mt-1">
          {{ steps[currentStep].description }}
        </p>
      </div>
    </div>

    <!-- Form Steps -->
    <UForm
      :schema="currentSchema"
      :state="formData"
      class="space-y-6"
      @submit="handleStepSubmit"
    >
      <!-- Step 1: Service Selection -->
      <div
        v-if="currentStep === 0"
        class="space-y-6"
      >
        <ServiceSelectionStep
          v-model:service-id="formData.serviceId"
          :services="availableServices"
          :loading="servicesLoading"
        />
      </div>

      <!-- Step 2: Date and Duration -->
      <div
        v-if="currentStep === 1"
        class="space-y-6"
      >
        <DateSelectionStep
          v-model:start-date="formData.startDate"
          v-model:end-date="formData.endDate"
          v-model:duration="formData.duration"
          v-model:quantity="formData.quantity"
          :service="selectedService"
          :availability-check="availabilityCheck"
          :checking-availability="checkingAvailability"
          @check-availability="handleAvailabilityCheck"
        />
      </div>

      <!-- Step 3: Customer Information -->
      <div
        v-if="currentStep === 2"
        class="space-y-6"
      >
        <CustomerInfoStep
          v-model:name="formData.customerName"
          v-model:email="formData.customerEmail"
          v-model:phone="formData.customerPhone"
          v-model:special-requests="formData.specialRequests"
        />
      </div>

      <!-- Step 4: Review and Confirm -->
      <div
        v-if="currentStep === 3"
        class="space-y-6"
      >
        <BookingReviewStep
          :form-data="formData"
          :service="selectedService"
          :pricing="calculatedPricing"
        />
      </div>

      <!-- Navigation Buttons -->
      <div class="flex flex-col sm:flex-row gap-3 pt-6 border-t">
        <UButton
          v-if="currentStep > 0"
          color="neutral"
          variant="outline"
          size="lg"
          class="touch-target"
          @click="previousStep"
        >
          <UIcon
            name="i-lucide-arrow-left"
            class="w-4 h-4 mr-2"
          />
          Previous
        </UButton>

        <UButton
          v-if="currentStep < steps.length - 1"
          type="submit"
          color="primary"
          size="lg"
          class="flex-1 touch-target"
          :disabled="!canProceed"
          :loading="loading"
        >
          Next Step
          <UIcon
            name="i-lucide-arrow-right"
            class="w-4 h-4 ml-2"
          />
        </UButton>

        <UButton
          v-if="currentStep === steps.length - 1"
          type="submit"
          color="primary"
          size="lg"
          class="flex-1 touch-target"
          :loading="submitting"
        >
          <UIcon
            name="i-lucide-calendar-check"
            class="w-4 h-4 mr-2"
          />
          {{ submitting ? 'Processing...' : 'Submit Booking' }}
        </UButton>
      </div>
    </UForm>
  </div>
</template>

<script setup lang="ts">
import { z } from 'zod'
import type { Service } from '~/types/service'
import type { BookingFormData, AvailabilityCheck } from '~/types/booking'

// Props
interface Props {
  preselectedServiceId?: string
  services?: Service[]
}

const props = withDefaults(defineProps<Props>(), {
  preselectedServiceId: '',
  services: () => []
})

// Emits
const emit = defineEmits<{
  submit: [formData: BookingFormData]
  cancel: []
}>()

// Composables
const { services: allServices, loading: servicesLoading, getServiceById } = useServices()
const { checkAvailability, calculatePricing, calculateDays } = useBooking()
const toast = useToast()

// Reactive data
const currentStep = ref(0)
const loading = ref(false)
const submitting = ref(false)
const checkingAvailability = ref(false)
const availabilityCheck = ref<AvailabilityCheck | null>(null)

const formData = ref<BookingFormData>({
  serviceId: props.preselectedServiceId,
  startDate: '',
  endDate: '',
  duration: '',
  quantity: 1,
  customerName: '',
  customerEmail: '',
  customerPhone: '',
  specialRequests: ''
})

// Steps configuration
const steps = [
  {
    id: 'service',
    title: 'Select Equipment',
    description: 'Choose your rental equipment'
  },
  {
    id: 'dates',
    title: 'Dates & Duration',
    description: 'Select your rental period'
  },
  {
    id: 'customer',
    title: 'Your Information',
    description: 'Provide contact details'
  },
  {
    id: 'review',
    title: 'Review & Confirm',
    description: 'Review your booking details'
  }
]

// Validation schemas for each step
const serviceSchema = z.object({
  serviceId: z.string().min(1, 'Please select equipment')
})

const dateSchema = z.object({
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  duration: z.string().min(1, 'Duration is required'),
  quantity: z.number().min(1, 'Quantity must be at least 1').max(10, 'Maximum 10 units')
})

const customerSchema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters'),
  customerEmail: z.string().email('Please enter a valid email'),
  customerPhone: z.string().min(10, 'Please enter a valid phone number')
})

const reviewSchema = z.object({})

const schemas = [serviceSchema, dateSchema, customerSchema, reviewSchema]

// Computed
const currentSchema = computed(() => schemas[currentStep.value])

const availableServices = computed(() => {
  return props.services.length > 0 ? props.services : allServices.value
})

const selectedService = computed(() => {
  return formData.value.serviceId ? getServiceById(formData.value.serviceId) : null
})

const calculatedPricing = computed(() => {
  if (!selectedService.value || !formData.value.duration || !formData.value.quantity) {
    return { subtotal: 0, tax: 0, total: 0 }
  }

  const days = formData.value.startDate && formData.value.endDate
    ? calculateDays(formData.value.startDate, formData.value.endDate)
    : 1

  return calculatePricing(
    selectedService.value,
    formData.value.duration,
    formData.value.quantity,
    days
  )
})

const canProceed = computed(() => {
  switch (currentStep.value) {
    case 0:
      return !!formData.value.serviceId
    case 1:
      return !!(
        formData.value.startDate &&
        formData.value.endDate &&
        formData.value.duration &&
        formData.value.quantity &&
        availabilityCheck.value?.available
      )
    case 2:
      return !!(
        formData.value.customerName &&
        formData.value.customerEmail &&
        formData.value.customerPhone
      )
    case 3:
      return true
    default:
      return false
  }
})

// Methods
const getStepClasses = (index: number) => {
  if (index < currentStep.value) {
    return 'bg-primary-500 text-white'
  } else if (index === currentStep.value) {
    return 'bg-primary-100 text-primary-700 border-2 border-primary-500'
  } else {
    return 'bg-gray-200 text-gray-500'
  }
}

const nextStep = () => {
  if (currentStep.value < steps.length - 1) {
    currentStep.value++
  }
}

const previousStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

const handleAvailabilityCheck = async () => {
  if (!formData.value.serviceId || !formData.value.startDate || !formData.value.endDate) {
    return
  }

  checkingAvailability.value = true
  try {
    availabilityCheck.value = await checkAvailability(
      formData.value.serviceId,
      formData.value.startDate,
      formData.value.endDate
    )

    if (!availabilityCheck.value.available) {
      toast.add({
        title: 'Unavailable',
        description: 'Selected dates are not available. Please choose different dates.',
        color: 'orange',
        timeout: 5000
      })
    }
  } catch (error) {
    toast.add({
      title: 'Error',
      description: 'Failed to check availability. Please try again.',
      color: 'red',
      timeout: 5000
    })
  } finally {
    checkingAvailability.value = false
  }
}

const handleStepSubmit = async () => {
  if (currentStep.value < steps.length - 1) {
    // Validate current step
    try {
      await currentSchema.value.parseAsync(formData.value)
      
      // Check availability when moving from date step
      if (currentStep.value === 1) {
        await handleAvailabilityCheck()
        if (!availabilityCheck.value?.available) {
          return
        }
      }
      
      nextStep()
    } catch (error) {
      // Validation errors will be shown by UForm
    }
  } else {
    // Final submission
    await handleFinalSubmit()
  }
}

const handleFinalSubmit = async () => {
  submitting.value = true
  try {
    emit('submit', formData.value)
  } catch (error) {
    toast.add({
      title: 'Booking Failed',
      description: 'There was an error submitting your booking. Please try again.',
      color: 'red',
      timeout: 5000
    })
  } finally {
    submitting.value = false
  }
}

// Watch for service changes to trigger availability check
watch([() => formData.value.startDate, () => formData.value.endDate], () => {
  if (formData.value.startDate && formData.value.endDate && currentStep.value === 1) {
    availabilityCheck.value = null
  }
})
</script>

<style scoped>
.touch-target {
  min-height: 44px;
}
</style>