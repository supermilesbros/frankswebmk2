<template>
  <UModal
    v-model="isOpen"
    :ui="{ width: 'sm:max-w-2xl' }"
  >
    <UCard>
      <template #header>
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-semibold">
            Modify Booking
          </h3>
          <UButton
            color="neutral"
            variant="ghost"
            icon="i-lucide-x"
            @click="handleCancel"
          />
        </div>
      </template>

      <div
        v-if="booking && service"
        class="space-y-6"
      >
        <!-- Current Booking Info -->
        <div class="p-4 bg-gray-50 rounded-lg">
          <h4 class="font-medium text-gray-900 mb-3">
            Current Booking
          </h4>
          <div class="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span class="text-gray-500">Equipment:</span>
              <div class="font-medium">
                {{ service.name }}
              </div>
            </div>
            <div>
              <span class="text-gray-500">Duration:</span>
              <div class="font-medium">
                {{ getDurationLabel(booking.duration) }}
              </div>
            </div>
            <div>
              <span class="text-gray-500">Dates:</span>
              <div class="font-medium">
                {{ formatDateRange(booking.startDate, booking.endDate) }}
              </div>
            </div>
            <div>
              <span class="text-gray-500">Quantity:</span>
              <div class="font-medium">
                {{ booking.quantity }} {{ booking.quantity === 1 ? 'unit' : 'units' }}
              </div>
            </div>
          </div>
        </div>

        <!-- Modification Form -->
        <UForm
          :schema="modificationSchema"
          :state="modificationForm"
          class="space-y-6"
          @submit="handleSubmit"
        >
          <!-- Date Changes -->
          <div>
            <h4 class="font-medium text-gray-900 mb-4">
              Update Dates
            </h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <UFormGroup
                label="Start Date"
                name="startDate"
                required
              >
                <UInput
                  v-model="modificationForm.startDate"
                  type="date"
                  :min="minDate"
                  size="lg"
                />
              </UFormGroup>

              <UFormGroup
                label="End Date"
                name="endDate"
                required
              >
                <UInput
                  v-model="modificationForm.endDate"
                  type="date"
                  :min="modificationForm.startDate || minDate"
                  size="lg"
                />
              </UFormGroup>
            </div>
          </div>

          <!-- Duration and Quantity Changes -->
          <div>
            <h4 class="font-medium text-gray-900 mb-4">
              Update Rental Details
            </h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <UFormGroup
                label="Duration"
                name="duration"
                required
              >
                <USelect
                  v-model="modificationForm.duration"
                  :options="durationOptions"
                  size="lg"
                />
              </UFormGroup>

              <UFormGroup
                label="Quantity"
                name="quantity"
                required
              >
                <UInput
                  v-model.number="modificationForm.quantity"
                  type="number"
                  min="1"
                  max="10"
                  size="lg"
                />
              </UFormGroup>
            </div>
          </div>

          <!-- Special Requests -->
          <UFormGroup
            label="Special Requests"
            name="specialRequests"
          >
            <UTextarea
              v-model="modificationForm.specialRequests"
              placeholder="Any special requests or requirements..."
              :rows="3"
            />
          </UFormGroup>

          <!-- Price Comparison -->
          <div
            v-if="hasChanges"
            class="p-4 bg-blue-50 border border-blue-200 rounded-lg"
          >
            <h4 class="font-medium text-blue-900 mb-3">
              Price Comparison
            </h4>
            <div class="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span class="text-blue-700">Original Total:</span>
                <div class="font-medium text-blue-900">
                  ${{ originalPricing.total.toFixed(2) }}
                </div>
              </div>
              <div>
                <span class="text-blue-700">New Total:</span>
                <div class="font-medium text-blue-900">
                  ${{ newPricing.total.toFixed(2) }}
                </div>
              </div>
            </div>
            <div class="mt-3 pt-3 border-t border-blue-200">
              <div class="flex justify-between items-center">
                <span class="text-blue-700">Difference:</span>
                <span
                  class="font-bold"
                  :class="priceDifference >= 0 ? 'text-red-600' : 'text-green-600'"
                >
                  {{ priceDifference >= 0 ? '+' : '' }}${{ Math.abs(priceDifference).toFixed(2) }}
                </span>
              </div>
            </div>
          </div>

          <!-- Modification Policy -->
          <div class="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div class="flex items-start gap-3">
              <UIcon
                name="i-lucide-info"
                class="w-4 h-4 text-yellow-600 mt-0.5"
              />
              <div class="text-sm text-yellow-800">
                <p class="font-medium mb-1">
                  Modification Policy
                </p>
                <ul class="space-y-1 text-xs">
                  <li>• Modifications are subject to availability</li>
                  <li>• Changes within 24 hours may incur additional fees</li>
                  <li>• Price differences will be charged or refunded at pickup</li>
                  <li>• We'll confirm availability before processing changes</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-col sm:flex-row gap-3 pt-4 border-t">
            <UButton
              type="submit"
              color="primary"
              size="lg"
              class="flex-1"
              :loading="loading"
              :disabled="!hasChanges"
            >
              <UIcon
                name="i-lucide-save"
                class="w-4 h-4 mr-2"
              />
              {{ loading ? 'Saving Changes...' : 'Save Changes' }}
            </UButton>
            
            <UButton
              color="neutral"
              variant="outline"
              size="lg"
              @click="handleCancel"
            >
              Cancel
            </UButton>
          </div>
        </UForm>
      </div>

      <!-- Loading State -->
      <div
        v-else
        class="text-center py-8"
      >
        <div class="animate-spin w-6 h-6 border-2 border-primary-500 border-t-transparent rounded-full mx-auto mb-4" />
        <p class="text-gray-600">
          Loading booking details...
        </p>
      </div>
    </UCard>
  </UModal>
</template>

<script setup lang="ts">
import { z } from 'zod'
import type { BookingRequest } from '~/types/booking'
import type { Service, RentalDuration } from '~/types/service'

// Props
interface Props {
  modelValue: boolean
  booking: BookingRequest | null
  service: Service | null
}

const props = defineProps<Props>()

// Emits
const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  save: [booking: BookingRequest]
  cancel: []
}>()

// Composables
const { calculatePricing, calculateDays } = useBooking()

// Reactive data
const loading = ref(false)

// Form schema
const modificationSchema = z.object({
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  duration: z.string().min(1, 'Duration is required'),
  quantity: z.number().min(1, 'Quantity must be at least 1').max(10, 'Maximum 10 units'),
  specialRequests: z.string().optional()
})

// Form state
const modificationForm = ref({
  startDate: '',
  endDate: '',
  duration: '' as RentalDuration | '',
  quantity: 1,
  specialRequests: ''
})

// Computed
const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

const durationOptions = computed(() => {
  if (!props.service) return []

  const options = []
  if (props.service.pricing.hourly) {
    options.push({ label: 'Hourly', value: 'hourly' })
  }
  if (props.service.pricing.halfDay) {
    options.push({ label: 'Half Day (4 hours)', value: 'halfDay' })
  }
  if (props.service.pricing.fullDay) {
    options.push({ label: 'Full Day (8 hours)', value: 'fullDay' })
  }
  if (props.service.pricing.weekly) {
    options.push({ label: 'Weekly', value: 'weekly' })
  }

  return options
})

const hasChanges = computed(() => {
  if (!props.booking) return false

  return (
    modificationForm.value.startDate !== props.booking.startDate ||
    modificationForm.value.endDate !== props.booking.endDate ||
    modificationForm.value.duration !== props.booking.duration ||
    modificationForm.value.quantity !== props.booking.quantity ||
    modificationForm.value.specialRequests !== (props.booking.specialRequests || '')
  )
})

const originalPricing = computed(() => {
  if (!props.service || !props.booking) {
    return { subtotal: 0, tax: 0, total: 0 }
  }

  const days = calculateDays(props.booking.startDate, props.booking.endDate)
  return calculatePricing(props.service, props.booking.duration, props.booking.quantity, days)
})

const newPricing = computed(() => {
  if (!props.service || !modificationForm.value.duration || !modificationForm.value.quantity) {
    return { subtotal: 0, tax: 0, total: 0 }
  }

  const days = modificationForm.value.startDate && modificationForm.value.endDate
    ? calculateDays(modificationForm.value.startDate, modificationForm.value.endDate)
    : 1

  return calculatePricing(
    props.service,
    modificationForm.value.duration,
    modificationForm.value.quantity,
    days
  )
})

const priceDifference = computed(() => {
  return newPricing.value.total - originalPricing.value.total
})

// Methods
const getDurationLabel = (duration: string): string => {
  const labels: Record<string, string> = {
    hourly: 'Hourly',
    halfDay: 'Half Day (4 hours)',
    fullDay: 'Full Day (8 hours)',
    weekly: 'Weekly'
  }
  return labels[duration] || duration
}

const formatDateRange = (start: string, end: string): string => {
  const startDate = new Date(start)
  const endDate = new Date(end)
  
  const options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric'
  }
  
  const startFormatted = startDate.toLocaleDateString('en-US', options)
  const endFormatted = endDate.toLocaleDateString('en-US', options)
  
  return `${startFormatted} - ${endFormatted}`
}

const initializeForm = () => {
  if (props.booking) {
    modificationForm.value = {
      startDate: props.booking.startDate,
      endDate: props.booking.endDate,
      duration: props.booking.duration,
      quantity: props.booking.quantity,
      specialRequests: props.booking.specialRequests || ''
    }
  }
}

const handleSubmit = async () => {
  if (!props.booking) return

  loading.value = true

  try {
    // Create modified booking
    const modifiedBooking: BookingRequest = {
      ...props.booking,
      startDate: modificationForm.value.startDate,
      endDate: modificationForm.value.endDate,
      duration: modificationForm.value.duration as RentalDuration,
      quantity: modificationForm.value.quantity,
      specialRequests: modificationForm.value.specialRequests,
      totalPrice: newPricing.value.total,
      updatedAt: new Date().toISOString()
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))

    emit('save', modifiedBooking)
  } catch (error) {
    // Error handling is done in parent component
    throw error
  } finally {
    loading.value = false
  }
}

const handleCancel = () => {
  emit('cancel')
}

// Watch for booking changes to initialize form
watch(() => props.booking, () => {
  if (props.booking) {
    initializeForm()
  }
}, { immediate: true })

// Watch for modal open to initialize form
watch(() => props.modelValue, (isOpen) => {
  if (isOpen && props.booking) {
    initializeForm()
  }
})
</script>