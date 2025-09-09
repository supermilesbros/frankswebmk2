<template>
  <UCard
    :ui="{
      base: 'overflow-hidden transition-all duration-200 hover:shadow-lg',
      body: { padding: 'p-0' },
      header: { padding: 'p-0' },
      footer: { padding: 'p-4' }
    }"
    class="h-full group cursor-pointer"
    @click="$emit('click', service)"
  >
    <!-- Service Image -->
    <template #header>
      <div class="relative aspect-[4/3] overflow-hidden">
        <img
          :src="service.images[0]"
          :alt="service.name"
          class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        >
        
        <!-- Badges -->
        <div class="absolute top-3 left-3 flex gap-2">
          <UBadge
            v-if="service.popular"
            color="primary"
            variant="solid"
            size="sm"
          >
            Popular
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

        <!-- Quick Action Button -->
        <div class="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <UButton
            icon="i-lucide-heart"
            color="neutral"
            variant="soft"
            size="sm"
            square
            @click.stop="toggleFavorite"
          />
        </div>
      </div>
    </template>

    <!-- Service Content -->
    <div class="p-4 flex-1 flex flex-col">
      <!-- Category & Capacity -->
      <div class="flex items-center justify-between mb-2">
        <UBadge
          :color="getCategoryColor(service.category)"
          variant="soft"
          size="sm"
        >
          {{ getCategoryDisplayName(service.category) }}
        </UBadge>
        <div class="flex items-center gap-1 text-sm text-gray-500">
          <UIcon name="i-lucide-users" class="w-4 h-4" />
          <span>{{ service.specifications.capacity }}</span>
        </div>
      </div>

      <!-- Service Name -->
      <h3 class="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
        {{ service.name }}
      </h3>

      <!-- Short Description -->
      <p class="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">
        {{ service.shortDescription }}
      </p>

      <!-- Features (Mobile: Show 2, Desktop: Show 3) -->
      <div class="mb-4">
        <div class="flex flex-wrap gap-1">
          <UBadge
            v-for="feature in displayFeatures"
            :key="feature"
            color="neutral"
            variant="outline"
            size="xs"
            class="text-xs"
          >
            {{ feature }}
          </UBadge>
          <UBadge
            v-if="service.features.length > maxFeatures"
            color="neutral"
            variant="ghost"
            size="xs"
            class="text-xs"
          >
            +{{ service.features.length - maxFeatures }} more
          </UBadge>
        </div>
      </div>

      <!-- Pricing -->
      <div class="mb-4">
        <div class="flex items-baseline gap-2">
          <span class="text-2xl font-bold text-primary-600">
            ${{ getLowestPrice() }}
          </span>
          <span class="text-sm text-gray-500">
            {{ getLowestPriceDuration() }}
          </span>
        </div>
        <div v-if="hasMultiplePrices" class="text-xs text-gray-400 mt-1">
          Starting price • Multiple options available
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <template #footer>
      <div class="flex gap-2">
        <UButton
          color="primary"
          variant="solid"
          size="sm"
          class="flex-1 touch-target"
          @click.stop="$emit('book', service)"
        >
          <UIcon name="i-lucide-calendar" class="w-4 h-4 mr-2" />
          Book Now
        </UButton>
        <UButton
          color="neutral"
          variant="outline"
          size="sm"
          class="touch-target"
          @click.stop="$emit('details', service)"
        >
          <UIcon name="i-lucide-info" class="w-4 h-4" />
        </UButton>
      </div>
    </template>
  </UCard>
</template>

<script setup lang="ts">
import type { Service, ServiceCategory } from '~/types/service'

interface Props {
  service: Service
  compact?: boolean
}

interface Emits {
  (e: 'click', service: Service): void
  (e: 'book', service: Service): void
  (e: 'details', service: Service): void
}

const props = withDefaults(defineProps<Props>(), {
  compact: false
})

defineEmits<Emits>()

// Composables
const { getCategoryDisplayName } = useServices()

// Reactive data
const isFavorite = ref(false)

// Computed
const maxFeatures = computed(() => props.compact ? 2 : 3)

const displayFeatures = computed(() => 
  props.service.features.slice(0, maxFeatures.value)
)

const hasMultiplePrices = computed(() => {
  const prices = [
    props.service.pricing.hourly,
    props.service.pricing.halfDay,
    props.service.pricing.fullDay,
    props.service.pricing.weekly
  ].filter(price => price !== undefined)
  
  return prices.length > 1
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

const getLowestPrice = (): number => {
  const prices = [
    props.service.pricing.hourly,
    props.service.pricing.halfDay,
    props.service.pricing.fullDay,
    props.service.pricing.weekly
  ].filter(price => price !== undefined) as number[]
  
  return Math.min(...prices)
}

const getLowestPriceDuration = (): string => {
  const pricing = props.service.pricing
  const lowestPrice = getLowestPrice()
  
  if (pricing.hourly === lowestPrice) return '/hour'
  if (pricing.halfDay === lowestPrice) return '/half day'
  if (pricing.fullDay === lowestPrice) return '/day'
  if (pricing.weekly === lowestPrice) return '/week'
  
  return ''
}

const toggleFavorite = (): void => {
  isFavorite.value = !isFavorite.value
  // TODO: Implement favorite functionality
}
</script>

<style scoped>
.touch-target {
  min-height: 44px;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>