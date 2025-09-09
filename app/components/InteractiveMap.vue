<template>
  <div class="interactive-map">
    <!-- Map Container -->
    <div class="relative">
      <div
        ref="mapContainer"
        class="h-64 md:h-96 w-full rounded-lg overflow-hidden shadow-lg"
        :class="{ 'opacity-50': isLoading }"
      />
      
      <!-- Loading Overlay -->
      <div
        v-if="isLoading"
        class="absolute inset-0 flex items-center justify-center bg-gray-50 rounded-lg"
      >
        <div class="text-center">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto mb-2" />
          <p class="text-sm text-gray-600">Loading map...</p>
        </div>
      </div>
    </div>

    <!-- Location Cards -->
    <div class="mt-6 space-y-4">
      <div
        v-for="location in mapConfig.locations"
        :key="location.id"
        class="bg-white rounded-lg shadow-sm border border-gray-200 p-4"
      >
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <h3 class="font-semibold text-gray-900 mb-1">
              {{ location.name }}
            </h3>
            <p
              v-if="location.description"
              class="text-sm text-gray-600 mb-2"
            >
              {{ location.description }}
            </p>
            <div
              v-if="location.address"
              class="text-sm text-gray-500 mb-2"
            >
              {{ location.address }}
            </div>
            <div class="flex items-center space-x-2">
              <UBadge
                :color="getLocationTypeColor(location.type)"
                variant="soft"
                size="xs"
                :class="getLocationTypeClass(location.type)"
              >
                {{ getLocationTypeLabel(location.type) }}
              </UBadge>
            </div>
          </div>
          
          <!-- Action Buttons -->
          <div class="flex flex-col space-y-2 ml-4">
            <UButton
              size="xs"
              variant="outline"
              icon="i-lucide-navigation"
              @click="getDirections(location)"
            >
              Directions
            </UButton>
            <UButton
              v-if="location.phone"
              size="xs"
              variant="outline"
              icon="i-lucide-phone"
              @click="callLocation(location.phone)"
            >
              Call
            </UButton>
            <UButton
              size="xs"
              variant="outline"
              icon="i-lucide-map-pin"
              @click="focusOnLocation(location)"
            >
              Show on Map
            </UButton>
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile Quick Actions -->
    <div class="mt-6 grid grid-cols-2 gap-3 md:hidden">
      <UButton
        block
        color="primary"
        icon="i-lucide-navigation"
        @click="getDirections(liveryLocation)"
      >
        Get Directions
      </UButton>
      <UButton
        block
        variant="outline"
        icon="i-lucide-phone"
        @click="callLocation(liveryLocation.phone!)"
      >
        Call Now
      </UButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { Map as LeafletMap, Marker } from 'leaflet'
import type { MapLocation } from '~/composables/useMap'

interface Props {
  height?: string
  showLocationCards?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  height: '400px',
  showLocationCards: true
})

const { defaultMapConfig, liveryLocation, getDirections, callLocation } = useMap()

const mapContainer = ref<HTMLElement>()
const isLoading = ref(true)
let map: LeafletMap | null = null
let markers: Marker[] = []

const mapConfig = ref(defaultMapConfig)

const initializeMap = async () => {
  if (!mapContainer.value) return

  try {
    // Dynamic import to avoid SSR issues
    const L = await import('leaflet')
    
    // Fix for default markers in Leaflet
    delete (L.Icon.Default.prototype as any)._getIconUrl
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png'
    })

    // Initialize map
    map = L.map(mapContainer.value).setView(mapConfig.value.center, mapConfig.value.zoom)

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map)

    // Add markers for each location
    mapConfig.value.locations.forEach(location => {
      const marker = L.marker([location.lat, location.lng]).addTo(map!)
      
      // Create popup content
      const popupContent = `
        <div class="p-2">
          <h3 class="font-semibold text-sm mb-1">${location.name}</h3>
          ${location.description ? `<p class="text-xs text-gray-600 mb-2">${location.description}</p>` : ''}
          ${location.address ? `<p class="text-xs text-gray-500 mb-2">${location.address}</p>` : ''}
          <div class="flex space-x-2">
            <button 
              onclick="window.openDirections('${location.lat}', '${location.lng}')"
              class="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
            >
              Directions
            </button>
            ${location.phone ? `
              <button 
                onclick="window.location.href='tel:${location.phone.replace(/[^\d+]/g, '')}'"
                class="text-xs bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
              >
                Call
              </button>
            ` : ''}
          </div>
        </div>
      `
      
      marker.bindPopup(popupContent)
      markers.push(marker)
    })

    // Add global function for popup buttons
    ;(window as any).openDirections = (lat: string, lng: string) => {
      const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
      window.open(directionsUrl, '_blank')
    }

    isLoading.value = false
  } catch (error) {
    console.error('Error initializing map:', error)
    isLoading.value = false
  }
}

const focusOnLocation = (location: MapLocation) => {
  if (map) {
    map.setView([location.lat, location.lng], 16)
    
    // Find and open the marker popup
    const marker = markers.find((m, index) => 
      mapConfig.value.locations[index].id === location.id
    )
    if (marker) {
      marker.openPopup()
    }
  }
}

const getLocationTypeColor = (type: MapLocation['type']) => {
  switch (type) {
    case 'livery':
      return 'primary'
    case 'launch-point':
      return 'primary' // Will use custom green styling
    case 'popular-spot':
      return 'primary' // Will use custom amber styling  
    default:
      return 'primary' // Will use custom gray styling
  }
}

const getLocationTypeClass = (type: MapLocation['type']) => {
  switch (type) {
    case 'livery':
      return ''
    case 'launch-point':
      return '!bg-green-100 !text-green-800 !border-green-200'
    case 'popular-spot':
      return '!bg-amber-100 !text-amber-800 !border-amber-200'
    default:
      return '!bg-gray-100 !text-gray-800 !border-gray-200'
  }
}

const getLocationTypeLabel = (type: MapLocation['type']) => {
  switch (type) {
    case 'livery':
      return 'Rental Location'
    case 'launch-point':
      return 'Launch Point'
    case 'popular-spot':
      return 'Popular Spot'
    default:
      return 'Location'
  }
}

onMounted(() => {
  // Add Leaflet CSS
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
  document.head.appendChild(link)
  
  // Initialize map after CSS loads
  link.onload = () => {
    initializeMap()
  }
})

onUnmounted(() => {
  if (map) {
    map.remove()
  }
  // Clean up global function
  delete (window as unknown).openDirections
})
</script>

<style scoped>
.interactive-map {
  @apply w-full;
}

/* Ensure map container has proper dimensions */
:deep(.leaflet-container) {
  @apply w-full h-full;
}
</style>