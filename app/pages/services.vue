<template>
  <div>
    <!-- Page Header -->
    <UPageHeader
      :title="pageTitle"
      :description="pageDescription"
    >
      <template #headline>
        <UBadge color="primary" variant="subtle" size="sm">
          Equipment Rentals
        </UBadge>
      </template>
    </UPageHeader>

    <!-- Main Content -->
    <UContainer class="py-8">
      <ServiceGrid
        @service-click="handleServiceClick"
        @book-service="handleBookService"
        @service-details="handleServiceDetails"
      />
    </UContainer>

    <!-- Service Detail Modal -->
    <UModal v-model="showServiceModal">
      <div v-if="selectedService" class="p-6">
        <div class="flex items-start justify-between mb-4">
          <div>
            <h3 class="text-xl font-semibold">{{ selectedService.name }}</h3>
            <UBadge
              :color="getCategoryColor(selectedService.category)"
              variant="soft"
              size="sm"
              class="mt-2"
            >
              {{ getCategoryDisplayName(selectedService.category) }}
            </UBadge>
          </div>
          <UButton
            icon="i-lucide-x"
            color="neutral"
            variant="ghost"
            size="sm"
            square
            @click="showServiceModal = false"
          />
        </div>

        <div class="space-y-4">
          <!-- Service Image -->
          <div class="aspect-video rounded-lg overflow-hidden">
            <img
              :src="selectedService.images[0]"
              :alt="selectedService.name"
              class="w-full h-full object-cover"
            >
          </div>

          <!-- Description -->
          <div>
            <h4 class="font-medium mb-2">Description</h4>
            <p class="text-gray-600">{{ selectedService.description }}</p>
          </div>

          <!-- Specifications -->
          <div>
            <h4 class="font-medium mb-2">Specifications</h4>
            <div class="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span class="text-gray-500">Capacity:</span>
                <span class="ml-2 font-medium">{{ selectedService.specifications.capacity }} people</span>
              </div>
              <div v-if="selectedService.specifications.length">
                <span class="text-gray-500">Length:</span>
                <span class="ml-2 font-medium">{{ selectedService.specifications.length }}</span>
              </div>
              <div v-if="selectedService.specifications.weight">
                <span class="text-gray-500">Weight:</span>
                <span class="ml-2 font-medium">{{ selectedService.specifications.weight }}</span>
              </div>
              <div>
                <span class="text-gray-500">Skill Level:</span>
                <span class="ml-2 font-medium capitalize">{{ selectedService.specifications.skillLevel }}</span>
              </div>
            </div>
          </div>

          <!-- Features -->
          <div>
            <h4 class="font-medium mb-2">Features</h4>
            <div class="flex flex-wrap gap-2">
              <UBadge
                v-for="feature in selectedService.features"
                :key="feature"
                color="neutral"
                variant="outline"
                size="sm"
              >
                {{ feature }}
              </UBadge>
            </div>
          </div>

          <!-- Pricing -->
          <div>
            <h4 class="font-medium mb-2">Pricing</h4>
            <div class="grid grid-cols-2 gap-4 text-sm">
              <div v-if="selectedService.pricing.hourly" class="flex justify-between">
                <span class="text-gray-500">Hourly:</span>
                <span class="font-medium">${{ selectedService.pricing.hourly }}</span>
              </div>
              <div v-if="selectedService.pricing.halfDay" class="flex justify-between">
                <span class="text-gray-500">Half Day:</span>
                <span class="font-medium">${{ selectedService.pricing.halfDay }}</span>
              </div>
              <div v-if="selectedService.pricing.fullDay" class="flex justify-between">
                <span class="text-gray-500">Full Day:</span>
                <span class="font-medium">${{ selectedService.pricing.fullDay }}</span>
              </div>
              <div v-if="selectedService.pricing.weekly" class="flex justify-between">
                <span class="text-gray-500">Weekly:</span>
                <span class="font-medium">${{ selectedService.pricing.weekly }}</span>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex gap-3 pt-4">
            <UButton
              color="primary"
              size="lg"
              class="flex-1"
              @click="handleBookService(selectedService)"
            >
              <UIcon name="i-lucide-calendar" class="w-5 h-5 mr-2" />
              Book Now
            </UButton>
            <UButton
              color="neutral"
              variant="outline"
              size="lg"
              @click="showServiceModal = false"
            >
              Close
            </UButton>
          </div>
        </div>
      </div>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import type { Service, ServiceCategory } from '~/types/service'

// Meta
definePageMeta({
  title: 'Equipment Rentals - Frank\'s Livery',
  description: 'Browse our complete selection of kayaks, canoes, paddleboards, and boats available for rent.'
})

// Composables
const { getCategoryDisplayName } = useServices()
const router = useRouter()

// Reactive data
const selectedService = ref<Service | null>(null)
const showServiceModal = ref(false)

// Computed
const pageTitle = computed(() => 'Equipment Rentals')
const pageDescription = computed(() => 
  'Discover our complete selection of paddlesports equipment. From beginner-friendly kayaks to professional fishing boats, we have everything you need for your water adventure.'
)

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

const handleServiceClick = (service: Service): void => {
  selectedService.value = service
  showServiceModal.value = true
}

const handleServiceDetails = (service: Service): void => {
  // Navigate to detailed service page
  router.push(`/services/${service.id}`)
}

const handleBookService = (service: Service): void => {
  // Navigate to booking page with service pre-selected
  router.push(`/booking?service=${service.id}`)
}

// SEO
useSeoMeta({
  title: 'Equipment Rentals - Frank\'s Livery',
  description: 'Browse our complete selection of kayaks, canoes, paddleboards, and boats available for rent. Professional equipment for all skill levels.',
  ogTitle: 'Equipment Rentals - Frank\'s Livery',
  ogDescription: 'Discover our complete selection of paddlesports equipment for rent.',
  ogType: 'website'
})
</script>