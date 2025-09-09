<template>
  <div class="space-y-6">
    <!-- Filter Section -->
    <div class="lg:flex lg:gap-6">
      <!-- Desktop Sidebar Filter -->
      <div class="hidden lg:block lg:w-64 lg:flex-shrink-0">
        <div class="sticky top-6">
          <ServiceFilter
            @filter="handleFilter"
            @sort="handleSort"
            @search="handleSearch"
          />
        </div>
      </div>

      <!-- Main Content -->
      <div class="flex-1 space-y-6">
        <!-- Mobile Filter -->
        <div class="lg:hidden">
          <ServiceFilter
            @filter="handleFilter"
            @sort="handleSort"
            @search="handleSearch"
          />
        </div>

        <!-- Results Header -->
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-2xl font-bold text-gray-900">
              {{ currentFilter.category ? getCategoryDisplayName(currentFilter.category) : 'All Services' }}
            </h2>
            <p class="text-gray-600 mt-1">
              {{ filteredServices.length }} {{ filteredServices.length === 1 ? 'service' : 'services' }} available
            </p>
          </div>

          <!-- View Toggle (Desktop) -->
          <div class="hidden md:flex items-center gap-2">
            <UButton
              :icon="viewMode === 'grid' ? 'i-lucide-grid-3x3' : 'i-lucide-grid-2x2'"
              :color="viewMode === 'grid' ? 'primary' : 'neutral'"
              :variant="viewMode === 'grid' ? 'solid' : 'outline'"
              size="sm"
              square
              @click="viewMode = 'grid'"
            />
            <UButton
              :icon="viewMode === 'list' ? 'i-lucide-list' : 'i-lucide-list'"
              :color="viewMode === 'list' ? 'primary' : 'neutral'"
              :variant="viewMode === 'list' ? 'solid' : 'outline'"
              size="sm"
              square
              @click="viewMode = 'list'"
            />
          </div>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="i in 6"
            :key="i"
            class="animate-pulse"
          >
            <div class="bg-gray-200 rounded-lg aspect-[4/3] mb-4"></div>
            <div class="space-y-2">
              <div class="h-4 bg-gray-200 rounded w-3/4"></div>
              <div class="h-3 bg-gray-200 rounded w-1/2"></div>
              <div class="h-8 bg-gray-200 rounded w-full"></div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div
          v-else-if="filteredServices.length === 0"
          class="text-center py-12"
        >
          <UIcon name="i-lucide-search-x" class="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 class="text-lg font-semibold text-gray-900 mb-2">
            No services found
          </h3>
          <p class="text-gray-600 mb-6">
            Try adjusting your filters or search terms to find what you're looking for.
          </p>
          <UButton
            label="Clear Filters"
            color="primary"
            variant="outline"
            @click="clearAllFilters"
          />
        </div>

        <!-- Service Grid -->
        <div
          v-else
          ref="gridContainer"
          :class="[
            'transition-all duration-300',
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          ]"
          @touchstart="handleTouchStart"
          @touchmove="handleTouchMove"
          @touchend="handleTouchEnd"
        >
          <ServiceCard
            v-for="service in paginatedServices"
            :key="service.id"
            :service="service"
            :compact="viewMode === 'list'"
            @click="handleServiceClick"
            @book="handleBookService"
            @details="handleServiceDetails"
          />
        </div>

        <!-- Pagination -->
        <div
          v-if="totalPages > 1"
          class="flex justify-center mt-8"
        >
          <UPagination
            v-model="currentPage"
            :page-count="pageSize"
            :total="filteredServices.length"
            :max="isMobile ? 5 : 7"
            show-last
            show-first
          />
        </div>

        <!-- Mobile Swipe Indicator -->
        <div
          v-if="isMobile && filteredServices.length > 0"
          class="flex justify-center mt-4 md:hidden"
        >
          <div class="flex items-center gap-2 text-sm text-gray-500">
            <UIcon name="i-lucide-swipe-left" class="w-4 h-4" />
            <span>Swipe to browse services</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Service, ServiceCategory, ServiceFilter, ServiceSort } from '~/types/service'

interface Emits {
  (e: 'service-click', service: Service): void
  (e: 'book-service', service: Service): void
  (e: 'service-details', service: Service): void
}

const emit = defineEmits<Emits>()

// Composables
const { 
  services, 
  loading, 
  getFilteredServices, 
  getCategoryDisplayName,
  searchServices 
} = useServices()

// Reactive data
const viewMode = ref<'grid' | 'list'>('grid')
const currentPage = ref(1)
const pageSize = ref(12)
const currentFilter = ref<ServiceFilter>({})
const currentSort = ref<ServiceSort>({ field: 'name', direction: 'asc' })
const searchQuery = ref('')

// Touch gesture handling
const touchStartX = ref(0)
const touchStartY = ref(0)
const touchEndX = ref(0)
const touchEndY = ref(0)
const gridContainer = ref<HTMLElement>()

// Computed
const isMobile = computed(() => {
  return typeof window !== 'undefined' && window.innerWidth < 768
})

const filteredServices = computed(() => {
  let result = services.value

  // Apply search first
  if (searchQuery.value.trim()) {
    result = searchServices(searchQuery.value)
  }

  // Apply filters
  result = getFilteredServices(currentFilter.value, currentSort.value)

  return result
})

const totalPages = computed(() => 
  Math.ceil(filteredServices.value.length / pageSize.value)
)

const paginatedServices = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredServices.value.slice(start, end)
})

// Methods
const handleFilter = (filter: ServiceFilter): void => {
  currentFilter.value = filter
  currentPage.value = 1
}

const handleSort = (sort: ServiceSort): void => {
  currentSort.value = sort
  currentPage.value = 1
}

const handleSearch = (query: string): void => {
  searchQuery.value = query
  currentPage.value = 1
}

const clearAllFilters = (): void => {
  currentFilter.value = {}
  currentSort.value = { field: 'name', direction: 'asc' }
  searchQuery.value = ''
  currentPage.value = 1
}

const handleServiceClick = (service: Service): void => {
  emit('service-click', service)
}

const handleBookService = (service: Service): void => {
  emit('book-service', service)
}

const handleServiceDetails = (service: Service): void => {
  emit('service-details', service)
}

// Touch gesture handlers for mobile swipe
const handleTouchStart = (event: TouchEvent): void => {
  if (!isMobile.value) return
  
  touchStartX.value = event.changedTouches[0].screenX
  touchStartY.value = event.changedTouches[0].screenY
}

const handleTouchMove = (event: TouchEvent): void => {
  if (!isMobile.value) return
  
  touchEndX.value = event.changedTouches[0].screenX
  touchEndY.value = event.changedTouches[0].screenY
}

const handleTouchEnd = (): void => {
  if (!isMobile.value) return
  
  const deltaX = touchEndX.value - touchStartX.value
  const deltaY = touchEndY.value - touchStartY.value
  const minSwipeDistance = 50

  // Check if it's a horizontal swipe (not vertical scroll)
  if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
    if (deltaX > 0 && currentPage.value > 1) {
      // Swipe right - previous page
      currentPage.value--
    } else if (deltaX < 0 && currentPage.value < totalPages.value) {
      // Swipe left - next page
      currentPage.value++
    }
  }
}

// Responsive page size adjustment
watch(() => isMobile.value, (mobile) => {
  pageSize.value = mobile ? 6 : 12
  currentPage.value = 1
})

// Reset page when filters change
watch([currentFilter, currentSort, searchQuery], () => {
  currentPage.value = 1
})
</script>

<style scoped>
/* Smooth transitions for grid layout changes */
.grid {
  transition: all 0.3s ease;
}

/* Touch-friendly spacing on mobile */
@media (max-width: 768px) {
  .grid {
    gap: 1rem;
  }
}

/* Ensure proper touch targets */
.touch-target {
  min-height: 44px;
  min-width: 44px;
}
</style>