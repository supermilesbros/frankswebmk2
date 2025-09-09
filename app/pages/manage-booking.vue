<template>
  <div>
    <!-- Page Header -->
    <UPageHeader
      title="Manage Your Booking"
      description="View, modify, or cancel your existing reservations."
    >
      <template #headline>
        <UBadge
          color="blue"
          variant="subtle"
          size="sm"
        >
          Booking Management
        </UBadge>
      </template>
    </UPageHeader>

    <!-- Main Content -->
    <UContainer class="py-8">
      <div class="max-w-4xl mx-auto">
        <!-- Booking Lookup Form -->
        <div
          v-if="!foundBookings.length && !loading"
          class="mb-8"
        >
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold">
                Find Your Booking
              </h3>
            </template>

            <UForm
              :schema="lookupSchema"
              :state="lookupForm"
              class="space-y-6"
              @submit="handleLookup"
            >
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <UFormGroup
                  label="Email Address"
                  name="email"
                  required
                >
                  <UInput
                    v-model="lookupForm.email"
                    type="email"
                    placeholder="your@email.com"
                    size="lg"
                  />
                  <template #help>
                    Enter the email address used for your booking
                  </template>
                </UFormGroup>

                <UFormGroup
                  label="Confirmation Number (Optional)"
                  name="confirmationNumber"
                >
                  <UInput
                    v-model="lookupForm.confirmationNumber"
                    placeholder="FL12345678"
                    size="lg"
                  />
                  <template #help>
                    Found in your confirmation email
                  </template>
                </UFormGroup>
              </div>

              <UButton
                type="submit"
                color="primary"
                size="lg"
                class="w-full touch-target"
                :loading="loading"
              >
                <UIcon
                  name="i-lucide-search"
                  class="w-4 h-4 mr-2"
                />
                Find My Bookings
              </UButton>
            </UForm>
          </UCard>
        </div>

        <!-- Loading State -->
        <div
          v-if="loading"
          class="text-center py-12"
        >
          <div class="animate-spin w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full mx-auto mb-4" />
          <p class="text-gray-600">
            Searching for your bookings...
          </p>
        </div>

        <!-- Found Bookings -->
        <div
          v-if="foundBookings.length > 0"
          class="space-y-6"
        >
          <!-- Search Again Button -->
          <div class="flex justify-between items-center">
            <h3 class="text-lg font-semibold">
              Your Bookings ({{ foundBookings.length }})
            </h3>
            <UButton
              color="neutral"
              variant="outline"
              @click="resetSearch"
            >
              <UIcon
                name="i-lucide-search"
                class="w-4 h-4 mr-2"
              />
              Search Again
            </UButton>
          </div>

          <!-- Booking Cards -->
          <div class="space-y-4">
            <BookingCard
              v-for="booking in foundBookings"
              :key="booking.id"
              :booking="booking"
              :service="getServiceForBooking(booking)"
              @modify="handleModifyBooking"
              @cancel="handleCancelBooking"
              @view-details="handleViewDetails"
            />
          </div>
        </div>

        <!-- No Bookings Found -->
        <div
          v-if="!loading && searchPerformed && foundBookings.length === 0"
          class="text-center py-12"
        >
          <UIcon
            name="i-lucide-calendar-x"
            class="w-16 h-16 text-gray-400 mx-auto mb-4"
          />
          <h3 class="text-xl font-semibold text-gray-900 mb-2">
            No Bookings Found
          </h3>
          <p class="text-gray-600 mb-6">
            We couldn't find any bookings with the provided information. Please check your email address and try again.
          </p>
          <div class="flex flex-col sm:flex-row gap-3 justify-center">
            <UButton
              color="primary"
              @click="router.push('/booking')"
            >
              Make a New Booking
            </UButton>
            <UButton
              color="neutral"
              variant="outline"
              @click="router.push('/contact')"
            >
              Contact Support
            </UButton>
          </div>
        </div>

        <!-- Help Section -->
        <div
          v-if="!loading"
          class="mt-12"
        >
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold">
                Need Help?
              </h3>
            </template>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 class="font-medium text-gray-900 mb-3">
                  Common Issues
                </h4>
                <ul class="space-y-2 text-sm text-gray-600">
                  <li class="flex items-start gap-2">
                    <UIcon
                      name="i-lucide-help-circle"
                      class="w-4 h-4 text-blue-600 mt-0.5"
                    />
                    Can't find your booking? Check your email for the confirmation.
                  </li>
                  <li class="flex items-start gap-2">
                    <UIcon
                      name="i-lucide-help-circle"
                      class="w-4 h-4 text-blue-600 mt-0.5"
                    />
                    Bookings made by phone may not appear in this system.
                  </li>
                  <li class="flex items-start gap-2">
                    <UIcon
                      name="i-lucide-help-circle"
                      class="w-4 h-4 text-blue-600 mt-0.5"
                    />
                    Cancelled bookings are removed after 30 days.
                  </li>
                </ul>
              </div>

              <div>
                <h4 class="font-medium text-gray-900 mb-3">
                  Contact Information
                </h4>
                <div class="space-y-3">
                  <div class="flex items-center gap-3">
                    <UIcon
                      name="i-lucide-phone"
                      class="w-4 h-4 text-primary-600"
                    />
                    <div class="text-sm">
                      <div class="font-medium">
                        Call Us
                      </div>
                      <div class="text-gray-600">
                        (555) 123-4567
                      </div>
                    </div>
                  </div>
                  
                  <div class="flex items-center gap-3">
                    <UIcon
                      name="i-lucide-mail"
                      class="w-4 h-4 text-primary-600"
                    />
                    <div class="text-sm">
                      <div class="font-medium">
                        Email Us
                      </div>
                      <div class="text-gray-600">
                        info@frankslivery.com
                      </div>
                    </div>
                  </div>

                  <div class="flex items-center gap-3">
                    <UIcon
                      name="i-lucide-clock"
                      class="w-4 h-4 text-primary-600"
                    />
                    <div class="text-sm">
                      <div class="font-medium">
                        Hours
                      </div>
                      <div class="text-gray-600">
                        Daily 8AM - 6PM
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </UCard>
        </div>
      </div>
    </UContainer>

    <!-- Booking Modification Modal -->
    <BookingModificationModal
      v-model="showModificationModal"
      :booking="selectedBooking"
      :service="selectedService"
      @save="handleSaveModification"
      @cancel="handleCancelModification"
    />

    <!-- Cancellation Confirmation Modal -->
    <UCancelConfirmationModal
      v-model="showCancellationModal"
      :booking="selectedBooking"
      @confirm="handleConfirmCancellation"
      @cancel="handleCancelCancellation"
    />
  </div>
</template>

<script setup lang="ts">
import { z } from 'zod'
import type { BookingRequest } from '~/types/booking'
import type { Service } from '~/types/service'

// Meta
definePageMeta({
  title: 'Manage Booking - Frank\'s Livery',
  description: 'View, modify, or cancel your existing reservations.'
})

// Composables
const { getBookingsByEmail, cancelBooking } = useBooking()
const { getServiceById } = useServices()
const router = useRouter()
const toast = useToast()

// Form schema
const lookupSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  confirmationNumber: z.string().optional()
})

// Reactive data
const loading = ref(false)
const searchPerformed = ref(false)
const foundBookings = ref<BookingRequest[]>([])
const selectedBooking = ref<BookingRequest | null>(null)
const selectedService = ref<Service | null>(null)
const showModificationModal = ref(false)
const showCancellationModal = ref(false)

const lookupForm = ref({
  email: '',
  confirmationNumber: ''
})

// Methods
const handleLookup = async () => {
  loading.value = true
  searchPerformed.value = true

  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Get bookings by email
    const bookings = getBookingsByEmail(lookupForm.value.email)
    
    // Filter by confirmation number if provided
    if (lookupForm.value.confirmationNumber) {
      const confirmationFilter = lookupForm.value.confirmationNumber.toUpperCase()
      foundBookings.value = bookings.filter(booking => {
        const bookingConfirmation = `FL${booking.id?.slice(-6).toUpperCase()}`
        return bookingConfirmation.includes(confirmationFilter)
      })
    } else {
      foundBookings.value = bookings
    }

    if (foundBookings.value.length === 0) {
      toast.add({
        title: 'No Bookings Found',
        description: 'Please check your email address and try again.',
        color: 'orange',
        timeout: 5000
      })
    }
  } catch (error) {
    toast.add({
      title: 'Search Failed',
      description: 'There was an error searching for your bookings. Please try again.',
      color: 'red',
      timeout: 5000
    })
  } finally {
    loading.value = false
  }
}

const resetSearch = () => {
  foundBookings.value = []
  searchPerformed.value = false
  lookupForm.value = {
    email: '',
    confirmationNumber: ''
  }
}

const getServiceForBooking = (booking: BookingRequest): Service | null => {
  return getServiceById(booking.serviceId)
}

const handleModifyBooking = (booking: BookingRequest) => {
  selectedBooking.value = booking
  selectedService.value = getServiceForBooking(booking)
  showModificationModal.value = true
}

const handleCancelBooking = (booking: BookingRequest) => {
  selectedBooking.value = booking
  showCancellationModal.value = true
}

const handleViewDetails = (booking: BookingRequest) => {
  router.push({
    path: '/booking-confirmation',
    query: { id: booking.id }
  })
}

const handleSaveModification = async (modifiedBooking: BookingRequest) => {
  try {
    // In a real app, this would call an API to update the booking
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Update the booking in our local array
    const index = foundBookings.value.findIndex(b => b.id === modifiedBooking.id)
    if (index !== -1) {
      foundBookings.value[index] = modifiedBooking
    }

    toast.add({
      title: 'Booking Updated',
      description: 'Your booking has been successfully modified.',
      color: 'green',
      timeout: 5000
    })

    showModificationModal.value = false
    selectedBooking.value = null
  } catch (error) {
    toast.add({
      title: 'Update Failed',
      description: 'There was an error updating your booking. Please try again.',
      color: 'red',
      timeout: 5000
    })
  }
}

const handleCancelModification = () => {
  showModificationModal.value = false
  selectedBooking.value = null
  selectedService.value = null
}

const handleConfirmCancellation = async () => {
  if (!selectedBooking.value?.id) return

  try {
    await cancelBooking(selectedBooking.value.id)

    // Remove from local array
    foundBookings.value = foundBookings.value.filter(b => b.id !== selectedBooking.value?.id)

    toast.add({
      title: 'Booking Cancelled',
      description: 'Your booking has been successfully cancelled.',
      color: 'green',
      timeout: 5000
    })

    showCancellationModal.value = false
    selectedBooking.value = null
  } catch (error) {
    toast.add({
      title: 'Cancellation Failed',
      description: 'There was an error cancelling your booking. Please contact us directly.',
      color: 'red',
      timeout: 5000
    })
  }
}

const handleCancelCancellation = () => {
  showCancellationModal.value = false
  selectedBooking.value = null
}

// SEO
useSeoMeta({
  title: 'Manage Booking - Frank\'s Livery',
  description: 'View, modify, or cancel your existing paddlesports equipment reservations.',
  ogTitle: 'Manage Booking - Frank\'s Livery',
  ogDescription: 'Easily manage your equipment rental reservations online.',
  ogType: 'website'
})
</script>