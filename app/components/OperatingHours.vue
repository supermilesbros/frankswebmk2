<template>
  <div class="operating-hours bg-white rounded-xl shadow-sm border border-gray-200 p-6">
    <div class="flex items-center justify-between mb-6">
      <div>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">
          Operating Hours
        </h3>
        <p class="text-gray-600">
          Current {{ currentSeason?.season.toLowerCase() }} schedule
        </p>
      </div>
      <UBadge
        color="primary"
        variant="soft"
        :class="currentSeason?.season === 'Peak Season' ? '!bg-green-100 !text-green-800 !border-green-200' : '!bg-amber-100 !text-amber-800 !border-amber-200'"
      >
        {{ currentSeason?.season }}
      </UBadge>
    </div>

    <!-- Hours Grid -->
    <div class="space-y-3">
      <div
        v-for="dayHours in currentHours"
        :key="dayHours.day"
        class="flex items-center justify-between py-2 px-3 rounded-lg"
        :class="isToday(dayHours.day) ? 'bg-primary-50 border border-primary-200' : 'hover:bg-gray-50'"
      >
        <div class="flex items-center space-x-3">
          <span
            class="font-medium"
            :class="isToday(dayHours.day) ? 'text-primary-900' : 'text-gray-900'"
          >
            {{ dayHours.day }}
          </span>
          <div
            v-if="isToday(dayHours.day)"
            class="flex items-center space-x-1 text-xs"
          >
            <div
              class="w-2 h-2 rounded-full"
              :class="dayHours.isOpen ? 'bg-green-500' : 'bg-red-500'"
            />
            <span
              :class="dayHours.isOpen ? 'text-green-700' : 'text-red-700'"
            >
              {{ dayHours.isOpen ? 'Open Today' : 'Closed Today' }}
            </span>
          </div>
        </div>
        <span
          class="text-sm"
          :class="[
            dayHours.isOpen ? 'text-gray-900' : 'text-gray-500',
            isToday(dayHours.day) ? 'font-medium' : ''
          ]"
        >
          {{ dayHours.hours }}
        </span>
      </div>
    </div>

    <!-- Seasonal Notice -->
    <div
      v-if="currentSeason?.season !== 'Peak Season'"
      class="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg"
    >
      <div class="flex items-start space-x-3">
        <UIcon name="i-lucide-calendar" class="w-5 h-5 text-amber-600 mt-0.5" />
        <div>
          <h4 class="font-medium text-amber-900 mb-1">
            Seasonal Schedule
          </h4>
          <p class="text-sm text-amber-800">
            {{ currentSeason?.description }}
          </p>
          <p class="text-xs text-amber-700 mt-2">
            Peak season returns April 1st with extended hours and full equipment availability.
          </p>
        </div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="mt-6 pt-6 border-t border-gray-200">
      <div class="grid grid-cols-2 gap-3">
        <UButton
          block
          variant="outline"
          size="sm"
          icon="i-lucide-phone"
          @click="callForHours"
        >
          Call for Hours
        </UButton>
        <UButton
          block
          variant="outline"
          size="sm"
          icon="i-lucide-calendar-check"
          @click="checkAvailability"
        >
          Check Availability
        </UButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const {
  getCurrentSeason,
  getCurrentHours,
  callPhone,
  contactInfo
} = useContact()

const currentSeason = getCurrentSeason()
const currentHours = getCurrentHours()

const isToday = (dayName: string) => {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
  return today === dayName
}

const callForHours = () => {
  callPhone(contactInfo.phone)
}

const checkAvailability = () => {
  // Navigate to booking page or open booking modal
  navigateTo('/booking')
}
</script>