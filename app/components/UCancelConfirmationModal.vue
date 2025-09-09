<template>
  <UModal
    v-model="isOpen"
    :ui="{ width: 'sm:max-w-md' }"
  >
    <UCard>
      <template #header>
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
            <UIcon
              name="i-lucide-alert-triangle"
              class="w-5 h-5 text-red-600"
            />
          </div>
          <h3 class="text-lg font-semibold text-gray-900">
            Cancel Booking
          </h3>
        </div>
      </template>

      <div
        v-if="booking"
        class="space-y-6"
      >
        <!-- Warning Message -->
        <div class="text-center">
          <p class="text-gray-600 mb-4">
            Are you sure you want to cancel this booking? This action cannot be undone.
          </p>
        </div>

        <!-- Booking Summary -->
        <div class="p-4 bg-gray-50 rounded-lg">
          <h4 class="font-medium text-gray-900 mb-3">
            Booking Details
          </h4>
          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span class="text-gray-600">Confirmation:</span>
              <span class="font-medium">{{ getConfirmationNumber(booking.id) }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Dates:</span>
              <span class="font-medium">{{ formatDateRange(booking.startDate, booking.endDate) }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Duration:</span>
              <span class="font-medium">{{ getDurationLabel(booking.duration) }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Quantity:</span>
              <span class="font-medium">{{ booking.quantity }} {{ booking.quantity === 1 ? 'unit' : 'units' }}</span>
            </div>
          </div>
        </div>

        <!-- Cancellation Policy -->
        <div class="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div class="flex items-start gap-3">
            <UIcon
              name="i-lucide-info"
              class="w-4 h-4 text-yellow-600 mt-0.5"
            />
            <div class="text-sm text-yellow-800">
              <p class="font-medium mb-2">
                Cancellation Policy
              </p>
              <div class="space-y-1 text-xs">
                <div class="flex items-center gap-2">
                  <UIcon
                    name="i-lucide-check"
                    class="w-3 h-3 text-green-600"
                  />
                  <span>{{ refundAmount }}% refund for cancellations {{ hoursUntilRental > 24 ? 'more than 24 hours' : 'within 24 hours' }} before rental</span>
                </div>
                <div class="flex items-center gap-2">
                  <UIcon
                    name="i-lucide-clock"
                    class="w-3 h-3 text-blue-600"
                  />
                  <span>{{ hoursUntilRental }} hours until your rental</span>
                </div>
                <div
                  v-if="estimatedRefund > 0"
                  class="flex items-center gap-2"
                >
                  <UIcon
                    name="i-lucide-dollar-sign"
                    class="w-3 h-3 text-green-600"
                  />
                  <span>Estimated refund: ${{ estimatedRefund.toFixed(2) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Reason for Cancellation -->
        <UFormGroup
          label="Reason for Cancellation (Optional)"
          name="cancellationReason"
        >
          <USelect
            v-model="cancellationReason"
            :options="cancellationReasons"
            placeholder="Select a reason..."
          />
        </UFormGroup>

        <UFormGroup
          label="Additional Comments (Optional)"
          name="comments"
        >
          <UTextarea
            v-model="comments"
            placeholder="Any additional comments or feedback..."
            :rows="3"
          />
        </UFormGroup>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-3 pt-4 border-t">
          <UButton
            color="red"
            size="lg"
            class="flex-1"
            :loading="loading"
            @click="handleConfirm"
          >
            <UIcon
              name="i-lucide-x"
              class="w-4 h-4 mr-2"
            />
            {{ loading ? 'Cancelling...' : 'Yes, Cancel Booking' }}
          </UButton>
          
          <UButton
            color="neutral"
            variant="outline"
            size="lg"
            @click="handleCancel"
          >
            Keep Booking
          </UButton>
        </div>
      </div>
    </UCard>
  </UModal>
</template>

<script setup lang="ts">
import type { BookingRequest } from '~/types/booking'

// Props
interface Props {
  modelValue: boolean
  booking: BookingRequest | null
}

const props = defineProps<Props>()

// Emits
const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: []
  cancel: []
}>()

// Reactive data
const loading = ref(false)
const cancellationReason = ref('')
const comments = ref('')

// Cancellation reason options
const cancellationReasons = [
  { label: 'Change of plans', value: 'change_of_plans' },
  { label: 'Weather concerns', value: 'weather' },
  { label: 'Emergency', value: 'emergency' },
  { label: 'Found alternative', value: 'alternative' },
  { label: 'No longer needed', value: 'not_needed' },
  { label: 'Other', value: 'other' }
]

// Computed
const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const hoursUntilRental = computed(() => {
  if (!props.booking) return 0

  const now = new Date()
  const rentalDate = new Date(props.booking.startDate)
  const diffMs = rentalDate.getTime() - now.getTime()
  const diffHours = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60)))
  
  return diffHours
})

const refundAmount = computed(() => {
  // Refund policy: 100% if more than 24 hours, 50% if within 24 hours, 0% for no-shows
  return hoursUntilRental.value > 24 ? 100 : hoursUntilRental.value > 0 ? 50 : 0
})

const estimatedRefund = computed(() => {
  if (!props.booking?.totalPrice) return 0
  return (props.booking.totalPrice * refundAmount.value) / 100
})

// Methods
const getConfirmationNumber = (bookingId?: string): string => {
  if (!bookingId) return 'N/A'
  return `FL${bookingId.slice(-6).toUpperCase()}`
}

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

const handleConfirm = async () => {
  loading.value = true

  try {
    // Simulate API call for cancellation
    await new Promise(resolve => setTimeout(resolve, 1500))

    emit('confirm')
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

// Reset form when modal closes
watch(() => props.modelValue, (isOpen) => {
  if (!isOpen) {
    cancellationReason.value = ''
    comments.value = ''
  }
})
</script>