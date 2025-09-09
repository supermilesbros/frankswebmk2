<template>
  <div class="seasonal-info bg-white rounded-xl shadow-sm border border-gray-200 p-6">
    <div class="mb-6">
      <h3 class="text-xl font-semibold text-gray-900 mb-2">
        Seasonal Information
      </h3>
      <p class="text-gray-600">
        Our operations vary by season to provide the best experience year-round
      </p>
    </div>

    <!-- Season Cards -->
    <div class="space-y-4">
      <div
        v-for="season in seasonalInfo"
        :key="season.season"
        class="border rounded-lg p-4"
        :class="isCurrentSeason(season) ? 'border-primary-200 bg-primary-50' : 'border-gray-200'"
      >
        <div class="flex items-start justify-between mb-3">
          <div class="flex items-center space-x-3">
            <div
              class="w-8 h-8 rounded-lg flex items-center justify-center"
              :class="getSeasonIconBg(season.season)"
            >
              <UIcon
                :name="getSeasonIcon(season.season)"
                class="w-4 h-4"
                :class="getSeasonIconColor(season.season)"
              />
            </div>
            <div>
              <h4
                class="font-semibold"
                :class="isCurrentSeason(season) ? 'text-primary-900' : 'text-gray-900'"
              >
                {{ season.season }}
              </h4>
              <p class="text-sm text-gray-600">
                {{ formatDateRange(season.startDate, season.endDate) }}
              </p>
            </div>
          </div>
          <UBadge
            v-if="isCurrentSeason(season)"
            color="primary"
            variant="soft"
            size="xs"
          >
            Current
          </UBadge>
        </div>

        <p
          class="text-sm mb-3"
          :class="isCurrentSeason(season) ? 'text-primary-800' : 'text-gray-700'"
        >
          {{ season.description }}
        </p>

        <!-- Special Features for Each Season -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div
            v-for="feature in getSeasonFeatures(season.season)"
            :key="feature.title"
            class="flex items-center space-x-2"
          >
            <UIcon
              :name="feature.icon"
              class="w-4 h-4"
              :class="feature.available ? 'text-green-600' : 'text-gray-400'"
            />
            <span
              class="text-sm"
              :class="feature.available ? 'text-gray-900' : 'text-gray-500'"
            >
              {{ feature.title }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Weather and Conditions Alert -->
    <div class="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
      <div class="flex items-start space-x-3">
        <UIcon name="i-lucide-cloud-sun" class="w-5 h-5 text-blue-600 mt-0.5" />
        <div>
          <h4 class="font-medium text-blue-900 mb-1">
            Weather & Water Conditions
          </h4>
          <p class="text-sm text-blue-800 mb-2">
            We monitor weather and water conditions daily for your safety. 
            Operations may be modified based on current conditions.
          </p>
          <div class="flex space-x-3">
            <UButton
              size="xs"
              variant="outline"
              color="primary"
              icon="i-lucide-phone"
              class="!border-blue-500 !text-blue-600 hover:!bg-blue-50"
              @click="callForConditions"
            >
              Call for Conditions
            </UButton>
            <UButton
              size="xs"
              variant="outline"
              color="primary"
              icon="i-lucide-external-link"
              class="!border-blue-500 !text-blue-600 hover:!bg-blue-50"
              @click="checkWeather"
            >
              Weather Forecast
            </UButton>
          </div>
        </div>
      </div>
    </div>

    <!-- Emergency Information -->
    <div class="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
      <div class="flex items-start space-x-3">
        <UIcon name="i-lucide-shield-alert" class="w-5 h-5 text-red-600 mt-0.5" />
        <div class="flex-1">
          <h4 class="font-medium text-red-900 mb-1">
            Emergency Contacts
          </h4>
          <p class="text-sm text-red-800 mb-3">
            For water emergencies or urgent assistance while on the water
          </p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <UButton
              size="sm"
              color="primary"
              icon="i-lucide-phone"
              class="!bg-red-600 hover:!bg-red-700 !border-red-600"
              @click="callEmergency"
            >
              Emergency: {{ contactInfo.emergencyPhone }}
            </UButton>
            <UButton
              size="sm"
              variant="outline"
              color="primary"
              icon="i-lucide-phone"
              class="!border-red-500 !text-red-600 hover:!bg-red-50"
              @click="call911"
            >
              911 - Emergency Services
            </UButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const {
  seasonalInfo,
  getCurrentSeason,
  callPhone,
  contactInfo
} = useContact()

interface SeasonFeature {
  title: string
  icon: string
  available: boolean
}

const isCurrentSeason = (season: unknown) => {
  const current = getCurrentSeason()
  return current.season === season.season
}

const formatDateRange = (startDate: string, endDate: string) => {
  const start = new Date(startDate).toLocaleDateString('en-US', { 
    month: 'long', 
    day: 'numeric' 
  })
  const end = new Date(endDate).toLocaleDateString('en-US', { 
    month: 'long', 
    day: 'numeric' 
  })
  return `${start} - ${end}`
}

const getSeasonIcon = (season: string) => {
  switch (season) {
    case 'Peak Season':
      return 'i-lucide-sun'
    case 'Off Season':
      return 'i-lucide-snowflake'
    default:
      return 'i-lucide-calendar'
  }
}

const getSeasonIconBg = (season: string) => {
  switch (season) {
    case 'Peak Season':
      return 'bg-yellow-100'
    case 'Off Season':
      return 'bg-blue-100'
    default:
      return 'bg-gray-100'
  }
}

const getSeasonIconColor = (season: string) => {
  switch (season) {
    case 'Peak Season':
      return 'text-yellow-600'
    case 'Off Season':
      return 'text-blue-600'
    default:
      return 'text-gray-600'
  }
}

const getSeasonFeatures = (season: string): SeasonFeature[] => {
  if (season === 'Peak Season') {
    return [
      { title: 'All Equipment Available', icon: 'i-lucide-check', available: true },
      { title: 'Guided Tours', icon: 'i-lucide-check', available: true },
      { title: 'Extended Hours', icon: 'i-lucide-check', available: true },
      { title: 'Group Bookings', icon: 'i-lucide-check', available: true },
      { title: 'Equipment Sales', icon: 'i-lucide-check', available: true },
      { title: 'Instruction Classes', icon: 'i-lucide-check', available: true }
    ]
  } else {
    return [
      { title: 'Limited Equipment', icon: 'i-lucide-minus', available: false },
      { title: 'Guided Tours', icon: 'i-lucide-x', available: false },
      { title: 'Reduced Hours', icon: 'i-lucide-clock', available: true },
      { title: 'Group Bookings', icon: 'i-lucide-phone', available: true },
      { title: 'Equipment Maintenance', icon: 'i-lucide-wrench', available: true },
      { title: 'Indoor Activities', icon: 'i-lucide-home', available: true }
    ]
  }
}

const callForConditions = () => {
  callPhone(contactInfo.phone)
}

const checkWeather = () => {
  // Open weather service - you could integrate with a weather API
  window.open('https://weather.com', '_blank')
}

const callEmergency = () => {
  if (contactInfo.emergencyPhone) {
    callPhone(contactInfo.emergencyPhone)
  }
}

const call911 = () => {
  callPhone('911')
}
</script>