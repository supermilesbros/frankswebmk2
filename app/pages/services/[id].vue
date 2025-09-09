<template>
  <div>
    <!-- Loading State -->
    <div v-if="pending" class="container mx-auto px-4 py-8">
      <div class="animate-pulse space-y-6">
        <div class="h-8 bg-gray-200 rounded w-1/3"></div>
        <div class="aspect-video bg-gray-200 rounded-lg"></div>
        <div class="space-y-4">
          <div class="h-4 bg-gray-200 rounded w-3/4"></div>
          <div class="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="container mx-auto px-4 py-8 text-center">
      <UIcon name="i-lucide-alert-circle" class="w-16 h-16 text-red-500 mx-auto mb-4" />
      <h1 class="text-2xl font-bold text-gray-900 mb-2">Service Not Found</h1>
      <p class="text-gray-600 mb-6">The service you're looking for doesn't exist or has been removed.</p>
      <UButton
        to="/services"
        color="primary"
        variant="outline"
      >
        <UIcon name="i-lucide-arrow-left" class="w-4 h-4 mr-2" />
        Back to Services
      </UButton>
    </div>

    <!-- Service Detail Content -->
    <div v-else-if="service" class="space-y-8">
      <!-- Breadcrumb -->
      <UContainer class="pt-6">
        <UBreadcrumb
          :links="breadcrumbLinks"
          class="mb-4"
        />
      </UContainer>

      <!-- Hero Section -->
      <UContainer>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <!-- Image Gallery -->
          <div class="order-2 lg:order-1">
            <ImageGallery
              :images="service.images"
              :alt-prefix="service.name"
              :show-thumbnails="true"
            />
          </div>

          <!-- Service Info -->
          <div class="order-1 lg:order-2 space-y-6">
            <!-- Header -->
            <div>
              <div class="flex items-center gap-3 mb-3">
                <UBadge
                  :color="getCategoryColor(service.category)"
                  variant="soft"
                  size="sm"
                >
                  {{ getCategoryDisplayName(service.category) }}
                </UBadge>
                <UBadge
                  v-if="service.popular"
                  color="primary"
                  variant="solid"
                  size="sm"
                >
                  Popular Choice
                </UBadge>
                <UBadge
                  v-if="service.featured"
                  color="secondary"
                  variant="solid"
                  size="sm"
                >
                  Featured
                </UBadge>
              </div>
              
              <h1 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                {{ service.name }}
              </h1>
              
              <p class="text-lg text-gray-600 leading-relaxed">
                {{ service.description }}
              </p>
            </div>

            <!-- Quick Specs -->
            <div class="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
              <div class="text-center">
                <UIcon name="i-lucide-users" class="w-6 h-6 text-primary-600 mx-auto mb-2" />
                <div class="text-sm text-gray-500">Capacity</div>
                <div class="font-semibold">{{ service.specifications.capacity }} people</div>
              </div>
              <div class="text-center">
                <UIcon name="i-lucide-award" class="w-6 h-6 text-primary-600 mx-auto mb-2" />
                <div class="text-sm text-gray-500">Skill Level</div>
                <div class="font-semibold capitalize">{{ service.specifications.skillLevel }}</div>
              </div>
              <div v-if="service.specifications.length" class="text-center">
                <UIcon name="i-lucide-ruler" class="w-6 h-6 text-primary-600 mx-auto mb-2" />
                <div class="text-sm text-gray-500">Length</div>
                <div class="font-semibold">{{ service.specifications.length }}</div>
              </div>
              <div v-if="service.specifications.weight" class="text-center">
                <UIcon name="i-lucide-weight" class="w-6 h-6 text-primary-600 mx-auto mb-2" />
                <div class="text-sm text-gray-500">Weight</div>
                <div class="font-semibold">{{ service.specifications.weight }}</div>
              </div>
            </div>

            <!-- Pricing -->
            <div class="space-y-4">
              <h3 class="text-xl font-semibold">Rental Pricing</h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div
                  v-if="service.pricing.hourly"
                  class="flex justify-between items-center p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <span class="text-gray-600">Hourly Rate</span>
                  <span class="text-xl font-bold text-primary-600">${{ service.pricing.hourly }}</span>
                </div>
                <div
                  v-if="service.pricing.halfDay"
                  class="flex justify-between items-center p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <span class="text-gray-600">Half Day (4 hrs)</span>
                  <span class="text-xl font-bold text-primary-600">${{ service.pricing.halfDay }}</span>
                </div>
                <div
                  v-if="service.pricing.fullDay"
                  class="flex justify-between items-center p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <span class="text-gray-600">Full Day (8 hrs)</span>
                  <span class="text-xl font-bold text-primary-600">${{ service.pricing.fullDay }}</span>
                </div>
                <div
                  v-if="service.pricing.weekly"
                  class="flex justify-between items-center p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <span class="text-gray-600">Weekly Rate</span>
                  <span class="text-xl font-bold text-primary-600">${{ service.pricing.weekly }}</span>
                </div>
              </div>
            </div>

            <!-- Availability Indicator -->
            <div class="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
              <UIcon name="i-lucide-check-circle" class="w-5 h-5 text-green-600" />
              <div>
                <div class="font-medium text-green-800">Available for Booking</div>
                <div class="text-sm text-green-600">
                  {{ getAvailabilityText() }}
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-3">
              <UButton
                color="primary"
                size="lg"
                class="flex-1 touch-target"
                @click="handleBookNow"
              >
                <UIcon name="i-lucide-calendar" class="w-5 h-5 mr-2" />
                Book Now
              </UButton>
              <UButton
                color="neutral"
                variant="outline"
                size="lg"
                class="touch-target"
                @click="handleContactUs"
              >
                <UIcon name="i-lucide-phone" class="w-5 h-5 mr-2" />
                Contact Us
              </UButton>
            </div>
          </div>
        </div>
      </UContainer>

      <!-- Features Section -->
      <UContainer>
        <div class="space-y-6">
          <h2 class="text-2xl font-bold text-gray-900">What's Included</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div
              v-for="feature in service.features"
              :key="feature"
              class="flex items-center gap-3 p-4 bg-white border rounded-lg hover:shadow-md transition-shadow"
            >
              <UIcon name="i-lucide-check" class="w-5 h-5 text-green-600 flex-shrink-0" />
              <span class="text-gray-700">{{ feature }}</span>
            </div>
          </div>
        </div>
      </UContainer>

      <!-- Related Services -->
      <UContainer>
        <div class="space-y-6">
          <h2 class="text-2xl font-bold text-gray-900">Similar Equipment</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard
              v-for="relatedService in relatedServices"
              :key="relatedService.id"
              :service="relatedService"
              :compact="false"
              @click="navigateToService"
              @book="handleBookService"
              @details="navigateToService"
            />
          </div>
        </div>
      </UContainer>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Service, ServiceCategory } from '~/types/service'

// Route params
const route = useRoute()
const router = useRouter()
const serviceId = route.params.id as string

// Composables
const { getServiceById, getServicesByCategory, getCategoryDisplayName } = useServices()

// Data fetching
const { data: service, pending, error } = await useLazyAsyncData(
  `service-${serviceId}`,
  () => {
    const foundService = getServiceById(serviceId)
    if (!foundService) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Service not found'
      })
    }
    return foundService
  }
)

// Computed
const breadcrumbLinks = computed(() => [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { 
    label: service.value?.name || 'Service', 
    to: `/services/${serviceId}` 
  }
])

const relatedServices = computed(() => {
  if (!service.value) return []
  
  return getServicesByCategory(service.value.category)
    .filter(s => s.id !== service.value?.id)
    .slice(0, 3)
})

// Methods
const getCategoryColor = (category: ServiceCategory): string => {
  const colors: Record<ServiceCategory, string> = {
    kayak: 'blue',
    canoe: 'green',
    paddleboard: 'orange',
    boat: 'purple'
  }
  return colors[category] || 'neutral'
}

const getAvailabilityText = (): string => {
  if (!service.value) return ''
  
  if (service.value.availability.seasonal) {
    const start = service.value.availability.startDate
    const end = service.value.availability.endDate
    
    if (start && end) {
      const startDate = new Date(start).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
      const endDate = new Date(end).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
      return `Available ${startDate} - ${endDate}`
    }
  }
  
  return 'Available year-round'
}

const handleBookNow = (): void => {
  if (service.value) {
    router.push(`/booking?service=${service.value.id}`)
  }
}

const handleContactUs = (): void => {
  router.push('/contact')
}

const navigateToService = (selectedService: Service): void => {
  router.push(`/services/${selectedService.id}`)
}

const handleBookService = (selectedService: Service): void => {
  router.push(`/booking?service=${selectedService.id}`)
}

// SEO
watchEffect(() => {
  if (service.value) {
    useSeoMeta({
      title: `${service.value.name} - Frank's Livery`,
      description: service.value.shortDescription,
      ogTitle: `${service.value.name} - Frank's Livery`,
      ogDescription: service.value.shortDescription,
      ogImage: service.value.images[0],
      ogType: 'website'
    })
  }
})

// Page meta
definePageMeta({
  validate: async (route) => {
    // Validate that the service ID exists
    return typeof route.params.id === 'string' && route.params.id.length > 0
  }
})
</script>

<style scoped>
.touch-target {
  min-height: 44px;
}
</style>