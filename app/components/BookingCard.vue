<template>
  <UCard class="overflow-hidden">
    <!-- Status Badge -->
    <div class="absolute top-4 right-4 z-10">
      <UBadge
        :color="getStatusColor(booking.status)"
        :variant="booking.status === 'confirmed' ? 'solid' : 'subtle'"
        size="sm"
      >
        {{ getStatusLabel(booking.status) }}
      </UBadge>
    </div>

    <div class="p-6">
      <!-- Header -->
      <div class="flex items-start gap-4 mb-6">
        <!-- Service Image -->
        <div
          v-if="service"
          class="flex-shrink-0"
        >
          <img
            :src="service.images[0]"
            :alt="service.name"
            class="w-20 h-20 rounded-lg object-cover"
          >
        </div>

        <!-- Booking Info -->
        <div class="flex-1 min-w-0">
          <h4 class="text-lg font-semibold text-gray-900 mb-1">
            {{ service?.name || 'Equipment Rental' }}
          </h4>
          <p class="text-sm text-gray-600 mb-2">
            {{ service?.shortDescription }}
          </p>
          
          <!-- Confirmation Number -->
          <div class="inline-flex items-center gap-2 px-2 py-1 bg-gray-100 rounded text-xs font-medium text-gray-700">
            <UIcon
              name="i-lucide-hash"
              class="w-3 h-3"
            />
            {{ getConfirmationNumber(booking.id) }}
          </div>
        </div>
      </div>

      <!-- Booking Details Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <!-- Dates -->
        <div>
          <h5 class="text-sm font-medium text-gray-900 mb-2">
            Rental Period
          </h5>
          <div class="text-sm text-gray-600">
            <div class="flex items-center gap-2 mb-1">
              <UIcon
                name="i-lucide-calendar"
                class="w-4 h-4"
              />
              {{ formatDateRange(booking.startDate, booking.endDate) }}
            </div>
            <div class="text-xs text-gray-500">
              {{ calculateDays(booking.startDate, booking.endDate) }} {{ calculateDays(booking.startDate, booking.endDate) === 1 ? 'day' : 'days' }}
            </div>
          </div>
        </div>

        <!-- Duration & Quantity -->
        <div>
          <h5 class="text-sm font-medium text-gray-900 mb-2">
            Rental Details
          </h5>
          <div class="text-sm text-gray-600 space-y-1">
            <div class="flex items-center gap-2">
              <UIcon
                name="i-lucide-clock"
                class="w-4 h-4"
              />
              {{ getDurationLabel(booking.duration) }}
            </div>
            <div class="flex items-center gap-2">
              <UIcon
                name="i-lucide-package"
                class="w-4 h-4"
              />
              {{ booking.quantity }} {{ booking.quantity === 1 ? 'unit' : 'units' }}
            </div>
          </div>
        </div>

        <!-- Contact -->
        <div>
          <h5 class="text-sm font-medium text-gray-900 mb-2">
            Contact Info
          </h5>
          <div class="text-sm text-gray-600 space-y-1">
            <div class="flex items-center gap-2">
              <UIcon
                name="i-lucide-user"
                class="w-4 h-4"
              />
              {{ booking.customerInfo.name }}
            </div>
            <div class="flex items-center gap-2">
              <UIcon
                name="i-lucide-mail"
                class="w-4 h-4"
              />
              <span class="truncate">{{ booking.customerInfo.email }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Special Requests -->
      <div
        v-if="booking.specialRequests"
        class="mb-6 p-3 bg-blue-50 border border-blue-200 rounded-lg"
      >
        <h5 class="text-sm font-medium text-blue-900 mb-1">
          Special Requests
        </h5>
        <p class="text-sm text-blue-800">
          {{ booking.specialRequests }}
        </p>
      </div>

      <!-- Pricing Summary -->
      <div
        v-if="estimatedPricing"
        class="mb-6 p-4 bg-gray-50 rounded-lg"
      >
        <h5 class="text-sm font-medium text-gray-900 mb-3">
          Estimated Pricing
        </h5>
        <div class="space-y-2 text-sm">
          <div class="flex justify-between">
            <span class="text-gray-600">Subtotal:</span>
            <span class="font-medium">${{ estimatedPricing.subtotal.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Tax (8.5%):</span>
            <span class="font-medium">${{ estimatedPricing.tax.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-base font-bold border-t pt-2">
            <span>Total:</span>
            <span class="text-primary-600">${{ estimatedPricing.total.toFixed(2) }}</span>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row gap-3">
        <UButton
          color="primary"
          variant="outline"
          size="sm"
          class="flex-1"
          @click="$emit('viewDetails', booking)"
        >
          <UIcon
            name="i-lucide-eye"
            class="w-4 h-4 mr-2"
          />
          View Details
        </UButton>

        <UButton
          v-if="canModify"
          color="blue"
          variant="outline"
          size="sm"
          class="flex-1"
          @click="$emit('modify', booking)"
        >
          <UIcon
            name="i-lucide-edit"
            class="w-4 h-4 mr-2"
          />
          Modify
        </UButton>

        <UButton
          v-if="canCancel"
          color="red"
          variant="outline"
          size="sm"
          class="flex-1"
          @click="$emit('cancel', booking)"
        >
          <UIcon
            name="i-lucide-x"
            class="w-4 h-4 mr-2"
          />
          Cancel
        </UButton>
      </div>

      <!-- Status Messages -->
      <div
        v-if="booking.status === 'cancelled'"
        class="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg"
      >
        <div class="flex items-center gap-2">
          <UIcon
            name="i-lucide-x-circle"
            class="w-4 h-4 text-red-600"
          />
          <span class="text-sm font-medium text-red-900">
            This booking has been cancelled
          </span>
        </div>
      </div>

      <div
        v-else-if="booking.status === 'pending'"
        class="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
      >
        <div class="flex items-center gap-2">
          <UIcon
            name="i-lucide-clock"
            class="w-4 h-4 text-yellow-600"
          />
          <span class="text-sm font-medium text-yellow-900">
            Awaiting confirmation - we'll contact you within 24 hours
          </span>
        </div>
      </div>

      <div
        v-else-if="isUpcoming"
        class="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg"
      >
        <div class="flex items-center gap-2">
          <UIcon
            name="i-lucide-check-circle"
            class="w-4 h-4 text-green-600"
          />
          <span class="text-sm font-medium text-green-900">
            Confirmed - {{ daysUntilRental }} {{ daysUntilRental === 1 ? 'day' : 'days' }} until your rental
          </span>
        </div>
      </div>
    </div>
  </UCard>
</template>

<script setup lang="ts">
import type { BookingRequest, BookingStatus } from '~/types/booking'
import type { Service } from '~/types/service'

// Props
interface Props {
  booking: BookingRequest
  service: Service | null
}

const props = defineProps<Props>()

// Emits
const emit = defineEmits<{
  modify: [booking: BookingRequest]
  cancel: [booking: BookingRequest]
  viewDetails: [booking: BookingRequest]
}>()

// Composables
const { calculatePricing, calculateDays } = useBooking()

// Computed
const estimatedPricing = computed(() => {
  if (!props.service) return null

  const days = calculateDays(props.booking.startDate, props.booking.endDate)
  return calculatePricing(props.service, props.booking.duration, props.booking.quantity, days)
})

const canModify = computed(() => {
  return props.booking.status === 'pending' || props.booking.status === 'confirmed'
})

const canCancel = computed(() => {
  return props.booking.status !== 'cancelled' && props.booking.status !== 'completed'
})

const isUpcoming = computed(() => {
  const today = new Date()
  const startDate = new Date(props.booking.startDate)
  return startDate > today && props.booking.status === 'confirmed'
})

const daysUntilRental = computed(() => {
  const today = new Date()
  const startDate = new Date(props.booking.startDate)
  const diffTime = startDate.getTime() - today.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return Math.max(0, diffDays)
})

// Methods
const getStatusColor = (status?: BookingStatus): string => {
  const colors: Record<BookingStatus, string> = {
    pending: 'yellow',
    confirmed: 'green',
    cancelled: 'red',
    completed: 'blue'
  }
  return colors[status || 'pending']
}

const getStatusLabel = (status?: BookingStatus): string => {
  const labels: Record<BookingStatus, string> = {
    pending: 'Pending',
    confirmed: 'Confirmed',
    cancelled: 'Cancelled',
    completed: 'Completed'
  }
  return labels[status || 'pending']
}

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
  
  if (startDate.getFullYear() !== endDate.getFullYear()) {
    options.year = 'numeric'
  }
  
  const startFormatted = startDate.toLocaleDateString('en-US', options)
  const endFormatted = endDate.toLocaleDateString('en-US', options)
  
  return `${startFormatted} - ${endFormatted}`
}
</script>