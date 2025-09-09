<template>
  <div class="space-y-6">
    <div>
      <h4 class="text-lg font-medium mb-4">
        Choose Your Equipment
      </h4>
      <p class="text-gray-600 mb-6">
        Select the type of equipment you'd like to rent for your adventure.
      </p>
    </div>

    <!-- Loading State -->
    <div
      v-if="loading"
      class="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      <div
        v-for="i in 4"
        :key="i"
        class="animate-pulse"
      >
        <div class="bg-gray-200 rounded-lg h-32" />
      </div>
    </div>

    <!-- Service Selection Grid -->
    <div
      v-else
      class="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      <div
        v-for="service in services"
        :key="service.id"
        class="relative cursor-pointer transition-all duration-200 hover:scale-[1.02]"
        @click="selectService(service.id)"
      >
        <UCard
          :class="[
            'h-full transition-all duration-200',
            serviceId === service.id
              ? 'ring-2 ring-primary-500 bg-primary-50'
              : 'hover:shadow-md'
          ]"
        >
          <!-- Selection Indicator -->
          <div
            v-if="serviceId === service.id"
            class="absolute top-3 right-3 z-10"
          >
            <div class="bg-primary-500 text-white rounded-full p-1">
              <UIcon
                name="i-lucide-check"
                class="w-4 h-4"
              />
            </div>
          </div>

          <div class="flex gap-4">
            <!-- Service Image -->
            <div class="flex-shrink-0">
              <img
                :src="service.images[0]"
                :alt="service.name"
                class="w-20 h-20 rounded-lg object-cover"
                loading="lazy"
              >
            </div>

            <!-- Service Details -->
            <div class="flex-1 min-w-0">
              <h5 class="font-semibold text-gray-900 truncate">
                {{ service.name }}
              </h5>
              <p class="text-sm text-gray-600 mt-1 line-clamp-2">
                {{ service.shortDescription }}
              </p>
              
              <!-- Service Info -->
              <div class="flex items-center gap-4 mt-3 text-xs text-gray-500">
                <span class="flex items-center gap-1">
                  <UIcon
                    name="i-lucide-users"
                    class="w-3 h-3"
                  />
                  {{ service.specifications.capacity }} {{ service.specifications.capacity === 1 ? 'person' : 'people' }}
                </span>
                <span class="flex items-center gap-1">
                  <UIcon
                    name="i-lucide-target"
                    class="w-3 h-3"
                  />
                  {{ formatSkillLevel(service.specifications.skillLevel) }}
                </span>
              </div>

              <!-- Pricing Preview -->
              <div class="mt-3">
                <div class="text-sm font-medium text-primary-600">
                  From ${{ getLowestPrice(service) }}/{{ getLowestPriceDuration(service) }}
                </div>
              </div>
            </div>
          </div>

          <!-- Popular/Featured Badge -->
          <div
            v-if="service.popular || service.featured"
            class="absolute top-3 left-3"
          >
            <UBadge
              :color="service.featured ? 'orange' : 'green'"
              variant="solid"
              size="xs"
            >
              {{ service.featured ? 'Featured' : 'Popular' }}
            </UBadge>
          </div>
        </UCard>
      </div>
    </div>

    <!-- No Services Message -->
    <div
      v-if="!loading && services.length === 0"
      class="text-center py-12"
    >
      <UIcon
        name="i-lucide-package-x"
        class="w-12 h-12 text-gray-400 mx-auto mb-4"
      />
      <h4 class="text-lg font-medium text-gray-900 mb-2">
        No Equipment Available
      </h4>
      <p class="text-gray-600">
        Please check back later or contact us for availability.
      </p>
    </div>

    <!-- Selected Service Details -->
    <div
      v-if="selectedService"
      class="mt-8 p-6 bg-primary-50 border border-primary-200 rounded-lg"
    >
      <h5 class="font-semibold text-primary-900 mb-3">
        Selected: {{ selectedService.name }}
      </h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div>
          <span class="text-primary-700 font-medium">Category:</span>
          <span class="ml-2 text-primary-600">{{ formatCategory(selectedService.category) }}</span>
        </div>
        <div>
          <span class="text-primary-700 font-medium">Capacity:</span>
          <span class="ml-2 text-primary-600">{{ selectedService.specifications.capacity }} {{ selectedService.specifications.capacity === 1 ? 'person' : 'people' }}</span>
        </div>
        <div>
          <span class="text-primary-700 font-medium">Skill Level:</span>
          <span class="ml-2 text-primary-600">{{ formatSkillLevel(selectedService.specifications.skillLevel) }}</span>
        </div>
        <div v-if="selectedService.specifications.length">
          <span class="text-primary-700 font-medium">Length:</span>
          <span class="ml-2 text-primary-600">{{ selectedService.specifications.length }}</span>
        </div>
      </div>
      
      <!-- Features -->
      <div class="mt-4">
        <span class="text-primary-700 font-medium text-sm">Included:</span>
        <div class="flex flex-wrap gap-2 mt-2">
          <UBadge
            v-for="feature in selectedService.features.slice(0, 4)"
            :key="feature"
            color="primary"
            variant="subtle"
            size="xs"
          >
            {{ feature }}
          </UBadge>
          <UBadge
            v-if="selectedService.features.length > 4"
            color="primary"
            variant="outline"
            size="xs"
          >
            +{{ selectedService.features.length - 4 }} more
          </UBadge>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Service, ServiceCategory, SkillLevel } from '~/types/service'

// Props
interface Props {
  serviceId: string
  services: Service[]
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

// Emits
const emit = defineEmits<{
  'update:serviceId': [value: string]
}>()

// Computed
const selectedService = computed(() => {
  return props.services.find(service => service.id === props.serviceId)
})

// Methods
const selectService = (id: string) => {
  emit('update:serviceId', id)
}

const formatCategory = (category: ServiceCategory): string => {
  const categoryNames: Record<ServiceCategory, string> = {
    kayak: 'Kayak',
    canoe: 'Canoe',
    paddleboard: 'Paddleboard',
    boat: 'Boat'
  }
  return categoryNames[category]
}

const formatSkillLevel = (level: SkillLevel): string => {
  const levelNames: Record<SkillLevel, string> = {
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
    all: 'All Levels'
  }
  return levelNames[level]
}

const getLowestPrice = (service: Service): number => {
  const prices = Object.values(service.pricing).filter(price => price !== undefined) as number[]
  return Math.min(...prices)
}

const getLowestPriceDuration = (service: Service): string => {
  const pricing = service.pricing
  if (pricing.hourly) return 'hour'
  if (pricing.halfDay) return 'half day'
  if (pricing.fullDay) return 'day'
  if (pricing.weekly) return 'week'
  return 'rental'
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>