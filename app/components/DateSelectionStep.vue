<template>
  <div class="space-y-6">
    <div>
      <h4 class="text-lg font-medium mb-4">
        Select Dates & Duration
      </h4>
      <p class="text-gray-600 mb-6">
        Choose your rental period and specify the quantity you need.
      </p>
    </div>

    <!-- Date Selection -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <UFormGroup
        label="Start Date"
        name="startDate"
        required
      >
        <UInput
          :model-value="startDate"
          type="date"
          :min="minDate"
          size="lg"
          @update:model-value="updateStartDate"
        />
      </UFormGroup>

      <UFormGroup
        label="End Date"
        name="endDate"
        required
      >
        <UInput
          :model-value="endDate"
          type="date"
          :min="startDate || minDate"
          size="lg"
          @update:model-value="updateEndDate"
        />
      </UFormGroup>
    </div>

    <!-- Duration and Quantity -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <UFormGroup
        label="Rental Duration"
        name="duration"
        required
      >
        <USelect
          :model-value="duration"
          :options="durationOptions"
          placeholder="Select duration..."
          size="lg"
          :disabled="!service"
          @update:model-value="updateDuration"
        />
      </UFormGroup>

      <UFormGroup
        label="Quantity"
        name="quantity"
        required
      >
        <UInput
          :model-value="quantity"
          type="number"
          min="1"
          :max="maxQuantity"
          size="lg"
          @update:model-value="updateQuantity"
        />
        <template #help>
          <span v-if="maxQuantity && maxQuantity < 10">
            Maximum {{ maxQuantity }} available
          </span>
        </template>
      </UFormGroup>
    </div>

    <!-- Availability Check -->
    <div
      v-if="startDate && endDate && service"
      class="space-y-4"
    >
      <!-- Check Availability Button -->
      <div
        v-if="!availabilityCheck"
        class="text-center"
      >
        <UButton
          color="primary"
          variant="outline"
          size="lg"
          :loading="checkingAvailability"
          @click="$emit('checkAvailability')"
        >
          <UIcon
            name="i-lucide-search"
            class="w-4 h-4 mr-2"
          />
          Check Availability
        </UButton>
      </div>

      <!-- Availability Results -->
      <div
        v-else
        class="p-4 rounded-lg border"
        :class="availabilityCheck.available 
          ? 'bg-green-50 border-green-200' 
          : 'bg-red-50 border-red-200'"
      >
        <div class="flex items-start gap-3">
          <UIcon
            :name="availabilityCheck.available ? 'i-lucide-check-circle' : 'i-lucide-x-circle'"
            :class="availabilityCheck.available ? 'text-green-600' : 'text-red-600'"
            class="w-5 h-5 mt-0.5"
          />
          <div class="flex-1">
            <h5
              class="font-medium"
              :class="availabilityCheck.available ? 'text-green-900' : 'text-red-900'"
            >
              {{ availabilityCheck.available ? 'Available!' : 'Not Available' }}
            </h5>
            <p
              class="text-sm mt-1"
              :class="availabilityCheck.available ? 'text-green-700' : 'text-red-700'"
            >
              {{ availabilityCheck.available 
                ? `${availabilityCheck.maxQuantity || 'Multiple'} units available for your selected dates.`
                : availabilityCheck.restrictions?.[0] || 'Equipment not available for selected dates.'
              }}
            </p>
          </div>
          <UButton
            color="neutral"
            variant="ghost"
            size="xs"
            @click="$emit('checkAvailability')"
          >
            Recheck
          </UButton>
        </div>
      </div>
    </div>

    <!-- Rental Summary -->
    <div
      v-if="service && duration && quantity && startDate && endDate"
      class="p-6 bg-gray-50 rounded-lg"
    >
      <h5 class="font-medium text-gray-900 mb-4">
        Rental Summary
      </h5>
      
      <div class="space-y-3 text-sm">
        <div class="flex justify-between">
          <span class="text-gray-600">Equipment:</span>
          <span class="font-medium">{{ service.name }}</span>
        </div>
        
        <div class="flex justify-between">
          <span class="text-gray-600">Duration:</span>
          <span class="font-medium">{{ getDurationLabel(duration) }}</span>
        </div>
        
        <div class="flex justify-between">
          <span class="text-gray-600">Quantity:</span>
          <span class="font-medium">{{ quantity }} {{ quantity === 1 ? 'unit' : 'units' }}</span>
        </div>
        
        <div class="flex justify-between">
          <span class="text-gray-600">Rental Period:</span>
          <span class="font-medium">
            {{ formatDateRange(startDate, endDate) }}
          </span>
        </div>
        
        <div class="flex justify-between">
          <span class="text-gray-600">Number of Days:</span>
          <span class="font-medium">{{ calculateDays(startDate, endDate) }} {{ calculateDays(startDate, endDate) === 1 ? 'day' : 'days' }}</span>
        </div>
      </div>
    </div>

    <!-- Service Unavailable Message -->
    <div
      v-if="!service"
      class="text-center py-8"
    >
      <UIcon
        name="i-lucide-calendar-x"
        class="w-12 h-12 text-gray-400 mx-auto mb-4"
      />
      <h4 class="text-lg font-medium text-gray-900 mb-2">
        Select Equipment First
      </h4>
      <p class="text-gray-600">
        Please go back and select your equipment before choosing dates.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Service, RentalDuration } from '~/types/service'
import type { AvailabilityCheck } from '~/types/booking'

// Props
interface Props {
  startDate: string
  endDate: string
  duration: RentalDuration | ''
  quantity: number
  service: Service | null
  availabilityCheck: AvailabilityCheck | null
  checkingAvailability?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  checkingAvailability: false
})

// Emits
const emit = defineEmits<{
  'update:startDate': [value: string]
  'update:endDate': [value: string]
  'update:duration': [value: RentalDuration | '']
  'update:quantity': [value: number]
  'checkAvailability': []
}>()

// Composables
const { calculateDays } = useBooking()

// Computed
const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

const durationOptions = computed(() => {
  if (!props.service) return []

  const options = []
  if (props.service.pricing.hourly) {
    options.push({ label: 'Hourly', value: 'hourly' })
  }
  if (props.service.pricing.halfDay) {
    options.push({ label: 'Half Day (4 hours)', value: 'halfDay' })
  }
  if (props.service.pricing.fullDay) {
    options.push({ label: 'Full Day (8 hours)', value: 'fullDay' })
  }
  if (props.service.pricing.weekly) {
    options.push({ label: 'Weekly', value: 'weekly' })
  }

  return options
})

const maxQuantity = computed(() => {
  return props.availabilityCheck?.maxQuantity || 10
})

// Methods
const updateStartDate = (value: string) => {
  emit('update:startDate', value)
  // Reset availability check when dates change
  if (props.availabilityCheck) {
    // Trigger recheck by emitting checkAvailability after a short delay
    nextTick(() => {
      if (props.endDate && value) {
        emit('checkAvailability')
      }
    })
  }
}

const updateEndDate = (value: string) => {
  emit('update:endDate', value)
  // Reset availability check when dates change
  if (props.availabilityCheck) {
    // Trigger recheck by emitting checkAvailability after a short delay
    nextTick(() => {
      if (props.startDate && value) {
        emit('checkAvailability')
      }
    })
  }
}

const updateDuration = (value: RentalDuration | '') => {
  emit('update:duration', value)
}

const updateQuantity = (value: string | number) => {
  const numValue = typeof value === 'string' ? parseInt(value, 10) : value
  if (!isNaN(numValue) && numValue > 0) {
    emit('update:quantity', Math.min(numValue, maxQuantity.value))
  }
}

const getDurationLabel = (duration: string): string => {
  const labels: Record<string, string> = {
    hourly: 'Hourly',
    halfDay: 'Half Day (4 hours)',
    fullDay: 'Full Day (8 hours)',
    weekly: 'Weekly'
  }
  return labels[duration] || duration
}

const formatDateRange = (start: string, end: string): string => {
  const startDate = new Date(start)
  const endDate = new Date(end)
  
  const options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric'
  }
  
  if (startDate.getFullYear() !== endDate.getFullYear()) {
    options.year = 'numeric'
  }
  
  const startFormatted = startDate.toLocaleDateString('en-US', options)
  const endFormatted = endDate.toLocaleDateString('en-US', options)
  
  return `${startFormatted} - ${endFormatted}`
}
</script>