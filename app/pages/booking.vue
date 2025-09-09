<template>
  <div>
    <!-- Page Header -->
    <UPageHeader
      title="Book Your Adventure"
      description="Reserve your equipment and plan your perfect day on the water."
    >
      <template #headline>
        <UBadge
          color="primary"
          variant="subtle"
          size="sm"
        >
          Equipment Booking
        </UBadge>
      </template>
    </UPageHeader>

    <!-- Main Content -->
    <UContainer class="py-8">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Multi-Step Booking Form -->
        <div class="lg:col-span-2">
          <UCard class="p-6">
            <BookingForm
              :preselected-service-id="preselectedServiceId"
              @submit="handleBookingSubmit"
              @cancel="handleBookingCancel"
            />
          </UCard>
        </div>

        <!-- Help Sidebar -->
        <div class="space-y-6">
          <!-- Contact Info -->
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold">
                Need Help?
              </h3>
            </template>

            <div class="space-y-3">
              <div class="flex items-center gap-3">
                <UIcon
                  name="i-lucide-phone"
                  class="w-5 h-5 text-primary-600"
                />
                <div>
                  <div class="font-medium">
                    Call Us
                  </div>
                  <div class="text-sm text-gray-600">
                    (555) 123-4567
                  </div>
                </div>
              </div>
              
              <div class="flex items-center gap-3">
                <UIcon
                  name="i-lucide-mail"
                  class="w-5 h-5 text-primary-600"
                />
                <div>
                  <div class="font-medium">
                    Email Us
                  </div>
                  <div class="text-sm text-gray-600">
                    info@frankslivery.com
                  </div>
                </div>
              </div>

              <div class="flex items-center gap-3">
                <UIcon
                  name="i-lucide-clock"
                  class="w-5 h-5 text-primary-600"
                />
                <div>
                  <div class="font-medium">
                    Hours
                  </div>
                  <div class="text-sm text-gray-600">
                    Daily 8AM - 6PM
                  </div>
                </div>
              </div>
            </div>
          </UCard>

          <!-- Booking Tips -->
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold">
                Booking Tips
              </h3>
            </template>

            <div class="space-y-3 text-sm">
              <div class="flex items-start gap-3">
                <UIcon
                  name="i-lucide-calendar"
                  class="w-4 h-4 text-blue-600 mt-0.5"
                />
                <div>
                  <div class="font-medium text-gray-900">
                    Book in Advance
                  </div>
                  <div class="text-gray-600">
                    Reserve early for weekends and holidays
                  </div>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <UIcon
                  name="i-lucide-cloud-sun"
                  class="w-4 h-4 text-blue-600 mt-0.5"
                />
                <div>
                  <div class="font-medium text-gray-900">
                    Check Weather
                  </div>
                  <div class="text-gray-600">
                    We monitor conditions for your safety
                  </div>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <UIcon
                  name="i-lucide-id-card"
                  class="w-4 h-4 text-blue-600 mt-0.5"
                />
                <div>
                  <div class="font-medium text-gray-900">
                    Bring Valid ID
                  </div>
                  <div class="text-gray-600">
                    Required for all rentals and waivers
                  </div>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <UIcon
                  name="i-lucide-life-buoy"
                  class="w-4 h-4 text-blue-600 mt-0.5"
                />
                <div>
                  <div class="font-medium text-gray-900">
                    Safety First
                  </div>
                  <div class="text-gray-600">
                    Life jackets and safety briefing included
                  </div>
                </div>
              </div>
            </div>
          </UCard>

          <!-- Popular Services -->
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold">
                Popular Rentals
              </h3>
            </template>

            <div class="space-y-3">
              <div
                v-for="service in popularServices"
                :key="service.id"
                class="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                @click="selectPopularService(service.id)"
              >
                <img
                  :src="service.images[0]"
                  :alt="service.name"
                  class="w-10 h-10 rounded-lg object-cover"
                >
                <div class="flex-1 min-w-0">
                  <div class="font-medium text-sm truncate">
                    {{ service.name }}
                  </div>
                  <div class="text-xs text-gray-600">
                    From ${{ getLowestPrice(service) }}
                  </div>
                </div>
                <UIcon
                  name="i-lucide-arrow-right"
                  class="w-4 h-4 text-gray-400"
                />
              </div>
            </div>
          </UCard>
        </div>
      </div>
    </UContainer>
  </div>
</template>

<script setup lang="ts">
import type { BookingFormData } from '~/types/booking'

// Meta
definePageMeta({
  title: 'Book Equipment - Frank\'s Livery',
  description: 'Reserve your paddlesports equipment and plan your perfect day on the water.'
})

// Composables
const { services, getPopularServices } = useServices()
const { submitBooking } = useBooking()
const route = useRoute()
const router = useRouter()
const toast = useToast()

// Computed
const preselectedServiceId = computed(() => {
  return route.query.service as string || ''
})

const popularServices = computed(() => {
  return getPopularServices().slice(0, 3)
})

// Methods
const getLowestPrice = (service: unknown): number => {
  const prices = Object.values(service.pricing).filter(price => price !== undefined) as number[]
  return Math.min(...prices)
}

const selectPopularService = (serviceId: string) => {
  router.push({ query: { service: serviceId } })
}

const handleBookingSubmit = async (formData: BookingFormData) => {
  try {
    const confirmation = await submitBooking(formData)
    
    // Show success message
    toast.add({
      title: 'Booking Request Submitted!',
      description: `Confirmation #${confirmation.confirmationNumber}. We'll contact you within 24 hours.`,
      color: 'green',
      timeout: 5000
    })

    // Redirect to confirmation page with booking details
    router.push({
      path: '/booking-confirmation',
      query: { id: confirmation.bookingId }
    })
  } catch (error) {
    toast.add({
      title: 'Booking Failed',
      description: 'There was an error submitting your booking. Please try again.',
      color: 'red',
      timeout: 5000
    })
  }
}

const handleBookingCancel = () => {
  router.push('/services')
}

// SEO
useSeoMeta({
  title: 'Book Equipment - Frank\'s Livery',
  description: 'Reserve your paddlesports equipment and plan your perfect day on the water.',
  ogTitle: 'Book Equipment - Frank\'s Livery',
  ogDescription: 'Easy online booking for kayaks, canoes, paddleboards, and boats.',
  ogType: 'website'
})
</script>

<style scoped>
.touch-target {
  min-height: 44px;
}
</style>