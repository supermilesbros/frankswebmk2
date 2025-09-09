<template>
  <div class="space-y-4">
    <!-- Mobile Filter Toggle -->
    <div class="lg:hidden">
      <UButton
        :icon="showFilters ? 'i-lucide-x' : 'i-lucide-filter'"
        :label="showFilters ? 'Hide Filters' : 'Show Filters'"
        color="neutral"
        variant="outline"
        size="sm"
        class="w-full touch-target"
        @click="showFilters = !showFilters"
      />
    </div>

    <!-- Filter Content -->
    <div
      :class="[
        'space-y-4 transition-all duration-300',
        showFilters || !isMobile ? 'block' : 'hidden'
      ]"
    >
      <!-- Search -->
      <div>
        <UInput
          v-model="searchQuery"
          icon="i-lucide-search"
          placeholder="Search services..."
          size="sm"
          class="w-full"
          @input="handleSearch"
        />
      </div>

      <!-- Category Filter -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Category
        </label>
        <div class="grid grid-cols-2 lg:grid-cols-1 gap-2">
          <UButton
            v-for="category in categories"
            :key="category"
            :label="getCategoryDisplayName(category)"
            :color="selectedCategory === category ? 'primary' : 'neutral'"
            :variant="selectedCategory === category ? 'solid' : 'outline'"
            size="sm"
            class="touch-target justify-start"
            @click="toggleCategory(category)"
          >
            <template #leading>
              <UIcon :name="getCategoryIcon(category)" class="w-4 h-4" />
            </template>
          </UButton>
        </div>
      </div>

      <!-- Skill Level Filter -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Skill Level
        </label>
        <USelect
          v-model="selectedSkillLevel"
          :options="skillLevelOptions"
          placeholder="All skill levels"
          size="sm"
          class="w-full"
        />
      </div>

      <!-- Capacity Filter -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Capacity
        </label>
        <div class="grid grid-cols-2 gap-2">
          <UInput
            v-model.number="capacityRange.min"
            type="number"
            placeholder="Min"
            size="sm"
            min="1"
          />
          <UInput
            v-model.number="capacityRange.max"
            type="number"
            placeholder="Max"
            size="sm"
            min="1"
          />
        </div>
      </div>

      <!-- Price Range Filter -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Price Range (per day)
        </label>
        <div class="grid grid-cols-2 gap-2">
          <UInput
            v-model.number="priceRange.min"
            type="number"
            placeholder="Min $"
            size="sm"
            min="0"
          />
          <UInput
            v-model.number="priceRange.max"
            type="number"
            placeholder="Max $"
            size="sm"
            min="0"
          />
        </div>
      </div>

      <!-- Sort Options -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Sort By
        </label>
        <USelect
          v-model="selectedSort"
          :options="sortOptions"
          size="sm"
          class="w-full"
        />
      </div>

      <!-- Clear Filters -->
      <div class="pt-2">
        <UButton
          label="Clear All Filters"
          color="neutral"
          variant="ghost"
          size="sm"
          class="w-full touch-target"
          @click="clearFilters"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ServiceCategory, ServiceFilter, ServiceSort, SkillLevel } from '~/types/service'

interface Emits {
  (e: 'filter', filter: ServiceFilter): void
  (e: 'sort', sort: ServiceSort): void
  (e: 'search', query: string): void
}

const emit = defineEmits<Emits>()

// Composables
const { getCategoryDisplayName, getCategories } = useServices()

// Reactive data
const showFilters = ref(false)
const searchQuery = ref('')
const selectedCategory = ref<ServiceCategory | undefined>()
const selectedSkillLevel = ref<SkillLevel | undefined>()
const capacityRange = ref({ min: undefined as number | undefined, max: undefined as number | undefined })
const priceRange = ref({ min: undefined as number | undefined, max: undefined as number | undefined })
const selectedSort = ref('name-asc')

// Computed
const isMobile = computed(() => {
  // This would typically use a breakpoint composable
  // For now, we'll use a simple approach
  return typeof window !== 'undefined' && window.innerWidth < 1024
})

const categories = computed(() => getCategories())

const skillLevelOptions = computed(() => [
  { label: 'All Skill Levels', value: undefined },
  { label: 'Beginner', value: 'beginner' },
  { label: 'Intermediate', value: 'intermediate' },
  { label: 'Advanced', value: 'advanced' }
])

const sortOptions = computed(() => [
  { label: 'Name (A-Z)', value: 'name-asc' },
  { label: 'Name (Z-A)', value: 'name-desc' },
  { label: 'Price (Low to High)', value: 'price-asc' },
  { label: 'Price (High to Low)', value: 'price-desc' },
  { label: 'Capacity (Low to High)', value: 'capacity-asc' },
  { label: 'Capacity (High to Low)', value: 'capacity-desc' },
  { label: 'Most Popular', value: 'popularity-desc' }
])

// Watchers
watch([selectedCategory, selectedSkillLevel, capacityRange, priceRange], () => {
  emitFilter()
}, { deep: true })

watch(selectedSort, () => {
  emitSort()
})

// Methods
const getCategoryIcon = (category: ServiceCategory): string => {
  const icons: Record<ServiceCategory, string> = {
    kayak: 'i-lucide-waves',
    canoe: 'i-lucide-ship',
    paddleboard: 'i-lucide-activity',
    boat: 'i-lucide-anchor'
  }
  return icons[category] || 'i-lucide-circle'
}

const toggleCategory = (category: ServiceCategory): void => {
  selectedCategory.value = selectedCategory.value === category ? undefined : category
}

const handleSearch = (): void => {
  emit('search', searchQuery.value)
}

const emitFilter = (): void => {
  const filter: ServiceFilter = {}
  
  if (selectedCategory.value) {
    filter.category = selectedCategory.value
  }
  
  if (selectedSkillLevel.value) {
    filter.skillLevel = selectedSkillLevel.value
  }
  
  if (capacityRange.value.min !== undefined || capacityRange.value.max !== undefined) {
    filter.capacity = {
      min: capacityRange.value.min || 1,
      max: capacityRange.value.max || 20
    }
  }
  
  if (priceRange.value.min !== undefined || priceRange.value.max !== undefined) {
    filter.priceRange = {
      min: priceRange.value.min || 0,
      max: priceRange.value.max || 1000
    }
  }
  
  emit('filter', filter)
}

const emitSort = (): void => {
  const [field, direction] = selectedSort.value.split('-') as [string, 'asc' | 'desc']
  emit('sort', { field, direction })
}

const clearFilters = (): void => {
  searchQuery.value = ''
  selectedCategory.value = undefined
  selectedSkillLevel.value = undefined
  capacityRange.value = { min: undefined, max: undefined }
  priceRange.value = { min: undefined, max: undefined }
  selectedSort.value = 'name-asc'
  
  emit('search', '')
  emitFilter()
  emitSort()
}

// Initialize
onMounted(() => {
  emitSort()
})
</script>

<style scoped>
.touch-target {
  min-height: 44px;
}
</style>