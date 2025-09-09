<template>
  <div>
    <!-- Page Header -->
    <UPageHeader
      title="Booking Confirmation"
      description="Your booking request has been submitted successfully."
    >
      <template #headline>
        <UBadge
          color="green"
          variant="solid"
          size="sm"
        >
          Confirmed
        </UBadge>
      </template>
    </UPageHeader>

    <!-- Main Content -->
    <UContainer class="py-8">
      <div class="max-w-4xl mx-auto">
        <!-- Success Message -->
        <div class="mb-8 p-6 bg-green-50 border border-green-200 rounded-lg">
          <div class="flex items-start gap-4">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <UIcon
                  name="i-lucide-check"
                  class="w-6 h-6 text-white"
                />
              </div>
            </div>
            <div class="flex-1">
              <h2 class="text-xl font-semibold text-green-900 mb-2">
                Booking Request Submitted Successfully!
              </h2>
              <p class="text-green-800 mb-4">
                Thank you for choosing Frank's Livery. We've received your booking request and will contact you within 24 hours to confirm availability and provide pickup instructions.
              </p>
              <div
                v-if="confirmationNumber"
                class="inline-flex items-center gap-2 px-3 py-1 bg-green-100 rounded-full text-sm font-medium text-green-800"
              >
                <UIcon
                  name="i-lucide-hash"
                  class="w-4 h-4"
                />
                Confirmation: {{ confirmationNumber }}
              </div>
            </div>
          </div>
        </div>

        <!-- Booking Details -->
        <div
          v-if="booking"
          class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8"
        >
          <!-- Equipment and Rental Details -->
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold">
                Rental Details
              </h3>
            </template>

            <div class="space-y-4">
              <!-- Service Info -->
              <div
                v-if="service"
                class="flex gap-4 p-4 bg-gray-50 rounded-lg"
              >
                <img
                  :src="service.images[0]"
                  :alt="service.name"
                  class="w-16 h-16 rounded-lg object-cover"
                >
                <div class="flex-1">
                  <h4 class="font-semibold text-gray-900">
                    {{ service.name }}
                  </h4>
                  <p class="text-sm text-gray-600 mt-1">
                    {{ service.shortDescription }}
                  </p>
                </div>
              </div>

              <!-- Rental Information -->
              <div class="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span class="text-gray-500">Duration:</span>
                  <div class="font-medium">
                    {{ getDurationLabel(booking.duration) }}
                  </div>
                </div>
                <div>
                  <span class="text-gray-500">Quantity:</span>
                  <div class="font-medium">
                    {{ booking.quantity }} {{ booking.quantity === 1 ? 'unit' : 'units' }}
                  </div>
                </div>
                <div class="col-span-2">
                  <span class="text-gray-500">Rental Period:</span>
                  <div class="font-medium">
                    {{ formatDateRange(booking.startDate, booking.endDate) }}
                  </div>
                </div>
              </div>

              <!-- Special Requests -->
              <div
                v-if="booking.specialRequests"
                class="pt-4 border-t"
              >
                <span class="text-gray-500 text-sm">Special Requests:</span>
                <div class="mt-2 p-3 bg-blue-50 rounded-lg text-sm">
                  {{ booking.specialRequests }}
                </div>
              </div>
            </div>
          </UCard>

          <!-- Contact Information -->
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold">
                Contact Information
              </h3>
            </template>

            <div class="space-y-4">
              <div class="grid grid-cols-1 gap-4 text-sm">
                <div>
                  <span class="text-gray-500">Name:</span>
                  <div class="font-medium">
                    {{ booking.customerInfo.name }}
                  </div>
                </div>
                <div>
                  <span class="text-gray-500">Email:</span>
                  <div class="font-medium">
                    {{ booking.customerInfo.email }}
                  </div>
                </div>
                <div>
                  <span class="text-gray-500">Phone:</span>
                  <div class="font-medium">
                    {{ booking.customerInfo.phone }}
                  </div>
                </div>
              </div>

              <!-- Estimated Pricing -->
              <div class="pt-4 border-t">
                <h4 class="font-medium text-gray-900 mb-3">
                  Estimated Pricing
                </h4>
                <div class="space-y-2 text-sm">
                  <div class="flex justify-between">
                    <span class="text-gray-600">Subtotal:</span>
                    <span class="font-medium">${{ estimatedPricing.subtotal.toFixed(2) }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-gray-600">Tax (8.5%):</span>
                    <span class="font-medium">${{ estimatedPricing.tax.toFixed(2) }}</span>
                  </div>
                  <div class="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Total:</span>
                    <span class="text-primary-600">${{ estimatedPricing.total.toFixed(2) }}</span>
                  </div>
                </div>
                <p class="text-xs text-gray-500 mt-3">
                  Final pricing will be confirmed when we contact you. Payment is due at pickup.
                </p>
              </div>
            </div>
          </UCard>
        </div>

        <!-- Next Steps -->
        <UCard class="mb-8">
          <template #header>
            <h3 class="text-lg font-semibold">
              What Happens Next?
            </h3>
          </template>

          <div class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="flex items-start gap-3">
                <div class="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span class="text-sm font-semibold text-blue-600">1</span>
                </div>
                <div>
                  <h4 class="font-medium text-gray-900">
                    Confirmation Call
                  </h4>
                  <p class="text-sm text-gray-600 mt-1">
                    We'll call you within 24 hours to confirm availability and finalize details.
                  </p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span class="text-sm font-semibold text-blue-600">2</span>
                </div>
                <div>
                  <h4 class="font-medium text-gray-900">
                    Pickup Instructions
                  </h4>
                  <p class="text-sm text-gray-600 mt-1">
                    You'll receive detailed pickup instructions and directions via email.
                  </p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span class="text-sm font-semibold text-blue-600">3</span>
                </div>
                <div>
                  <h4 class="font-medium text-gray-900">
                    Weather Updates
                  </h4>
                  <p class="text-sm text-gray-600 mt-1">
                    We'll monitor weather conditions and notify you of any changes.
                  </p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span class="text-sm font-semibold text-blue-600">4</span>
                </div>
                <div>
                  <h4 class="font-medium text-gray-900">
                    Enjoy Your Adventure
                  </h4>
                  <p class="text-sm text-gray-600 mt-1">
                    Arrive on time with valid ID and get ready for an amazing day on the water!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </UCard>

        <!-- Important Information -->
        <UCard class="mb-8">
          <template #header>
            <h3 class="text-lg font-semibold">
              Important Information
            </h3>
          </template>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 class="font-medium text-gray-900 mb-3">
                What to Bring
              </h4>
              <ul class="space-y-2 text-sm text-gray-600">
                <li class="flex items-center gap-2">
                  <UIcon
                    name="i-lucide-check"
                    class="w-4 h-4 text-green-600"
                  />
                  Valid government-issued ID
                </li>
                <li class="flex items-center gap-2">
                  <UIcon
                    name="i-lucide-check"
                    class="w-4 h-4 text-green-600"
                  />
                  Sunscreen and hat
                </li>
                <li class="flex items-center gap-2">
                  <UIcon
                    name="i-lucide-check"
                    class="w-4 h-4 text-green-600"
                  />
                  Water and snacks
                </li>
                <li class="flex items-center gap-2">
                  <UIcon
                    name="i-lucide-check"
                    class="w-4 h-4 text-green-600"
                  />
                  Change of clothes (optional)
                </li>
              </ul>
            </div>

            <div>
              <h4 class="font-medium text-gray-900 mb-3">
                Policies
              </h4>
              <ul class="space-y-2 text-sm text-gray-600">
                <li class="flex items-start gap-2">
                  <UIcon
                    name="i-lucide-info"
                    class="w-4 h-4 text-blue-600 mt-0.5"
                  />
                  Free cancellation up to 24 hours before rental
                </li>
                <li class="flex items-start gap-2">
                  <UIcon
                    name="i-lucide-info"
                    class="w-4 h-4 text-blue-600 mt-0.5"
                  />
                  Weather-related cancellations receive full refund
                </li>
                <li class="flex items-start gap-2">
                  <UIcon
                    name="i-lucide-info"
                    class="w-4 h-4 text-blue-600 mt-0.5"
                  />
                  Liability waiver required for all participants
                </li>
                <li class="flex items-start gap-2">
                  <UIcon
                    name="i-lucide-info"
                    class="w-4 h-4 text-blue-600 mt-0.5"
                  />
                  Payment due at pickup (cash or card accepted)
                </li>
              </ul>
            </div>
          </div>
        </UCard>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <UButton
            color="primary"
            size="lg"
            @click="router.push('/services')"
          >
            <UIcon
              name="i-lucide-package"
              class="w-4 h-4 mr-2"
            />
            Browse More Equipment
          </UButton>
          
          <UButton
            color="neutral"
            variant="outline"
            size="lg"
            @click="router.push('/contact')"
          >
            <UIcon
              name="i-lucide-phone"
              class="w-4 h-4 mr-2"
            />
            Contact Us
          </UButton>
        </div>

        <!-- No Booking Found -->
        <div
          v-if="!loading && !booking"
          class="text-center py-12"
        >
          <UIcon
            name="i-lucide-search-x"
            class="w-16 h-16 text-gray-400 mx-auto mb-4"
          />
          <h3 class="text-xl font-semibold text-gray-900 mb-2">
            Booking Not Found
          </h3>
          <p class="text-gray-600 mb-6">
            We couldn't find the booking you're looking for. It may have been cancelled or the link may be incorrect.
          </p>
          <UButton
            color="primary"
            @click="router.push('/booking')"
          >
            Make a New Booking
          </UButton>
        </div>
      </div>
    </UContainer>
  </div>
</template>

<script setup lang="ts">
import type { BookingRequest } from '~/types/booking'
import type { Service } from '~/types/service'

// Meta
definePageMeta({
  title: 'Booking Confirmation - Frank\'s Livery',
  description: 'Your booking confirmation and next steps.'
})

// Composables
const { getBookingById } = useBooking()
const { getServiceById } = useServices()
const { calculatePricing, calculateDays } = useBooking()
const route = useRoute()
const router = useRouter()

// Reactive data
const loading = ref(true)
const booking = ref<BookingRequest | null>(null)
const service = ref<Service | null>(null)

// Computed
const confirmationNumber = computed(() => {
  // Generate a confirmation number from booking ID
  if (!booking.value?.id) return ''
  return `FL${booking.value.id.slice(-6).toUpperCase()}`
})

const estimatedPricing = computed(() => {
  if (!service.value || !booking.value) {
    return { subtotal: 0, tax: 0, total: 0 }
  }

  const days = calculateDays(booking.value.startDate, booking.value.endDate)
  return calculatePricing(service.value, booking.value.duration, booking.value.quantity, days)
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
    weekday: 'short',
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

// Load booking data
onMounted(async () => {
  const bookingId = route.query.id as string
  
  if (bookingId) {
    // In a real app, this would fetch from an API
    // For now, we'll simulate finding a booking
    await new Promise(resolve => setTimeout(resolve, 500))
    
    booking.value = getBookingById(bookingId)
    
    if (booking.value) {
      service.value = getServiceById(booking.value.serviceId)
    }
  }
  
  loading.value = false
})

// SEO
useSeoMeta({
  title: 'Booking Confirmation - Frank\'s Livery',
  description: 'Your booking confirmation and next steps for your paddlesports rental.',
  ogTitle: 'Booking Confirmation - Frank\'s Livery',
  ogDescription: 'Thank you for your booking! Here are your confirmation details.',
  ogType: 'website'
})
</script>