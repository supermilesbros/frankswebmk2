<template>
  <div class="space-y-6">
    <div>
      <h4 class="text-lg font-medium mb-4">
        Review Your Booking
      </h4>
      <p class="text-gray-600 mb-6">
        Please review all details before submitting your booking request.
      </p>
    </div>

    <!-- Booking Summary Cards -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Equipment Details -->
      <UCard>
        <template #header>
          <div class="flex items-center gap-3">
            <UIcon
              name="i-lucide-package"
              class="w-5 h-5 text-primary-600"
            />
            <h5 class="font-semibold">
              Equipment Details
            </h5>
          </div>
        </template>

        <div
          v-if="service"
          class="space-y-4"
        >
          <!-- Service Image and Name -->
          <div class="flex gap-4">
            <img
              :src="service.images[0]"
              :alt="service.name"
              class="w-16 h-16 rounded-lg object-cover"
            >
            <div class="flex-1">
              <h6 class="font-medium text-gray-900">
                {{ service.name }}
              </h6>
              <p class="text-sm text-gray-600 mt-1">
                {{ service.shortDescription }}
              </p>
            </div>
          </div>

          <!-- Service Specifications -->
          <div class="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span class="text-gray-500">Category:</span>
              <div class="font-medium">
                {{ formatCategory(service.category) }}
              </div>
            </div>
            <div>
              <span class="text-gray-500">Capacity:</span>
              <div class="font-medium">
                {{ service.specifications.capacity }} {{ service.specifications.capacity === 1 ? 'person' : 'people' }}
              </div>
            </div>
            <div>
              <span class="text-gray-500">Skill Level:</span>
              <div class="font-medium">
                {{ formatSkillLevel(service.specifications.skillLevel) }}
              </div>
            </div>
            <div v-if="service.specifications.length">
              <span class="text-gray-500">Length:</span>
              <div class="font-medium">
                {{ service.specifications.length }}
              </div>
            </div>
          </div>

          <!-- Included Features -->
          <div>
            <span class="text-gray-500 text-sm">Included:</span>
            <div class="flex flex-wrap gap-1 mt-2">
              <UBadge
                v-for="feature in service.features.slice(0, 3)"
                :key="feature"
                color="primary"
                variant="subtle"
                size="xs"
              >
                {{ feature }}
              </UBadge>
              <UBadge
                v-if="service.features.length > 3"
                color="primary"
                variant="outline"
                size="xs"
              >
                +{{ service.features.length - 3 }} more
              </UBadge>
            </div>
          </div>
        </div>
      </UCard>

      <!-- Rental Details -->
      <UCard>
        <template #header>
          <div class="flex items-center gap-3">
            <UIcon
              name="i-lucide-calendar"
              class="w-5 h-5 text-primary-600"
            />
            <h5 class="font-semibold">
              Rental Details
            </h5>
          </div>
        </template>

        <div class="space-y-4">
          <div class="grid grid-cols-1 gap-4 text-sm">
            <div>
              <span class="text-gray-500">Rental Period:</span>
              <div class="font-medium">
                {{ formatDateRange(formData.startDate, formData.endDate) }}
              </div>
              <div class="text-xs text-gray-400">
                {{ calculateDays(formData.startDate, formData.endDate) }} {{ calculateDays(formData.startDate, formData.endDate) === 1 ? 'day' : 'days' }}
              </div>
            </div>

            <div>
              <span class="text-gray-500">Duration:</span>
              <div class="font-medium">
                {{ getDurationLabel(formData.duration) }}
              </div>
            </div>

            <div>
              <span class="text-gray-500">Quantity:</span>
              <div class="font-medium">
                {{ formData.quantity }} {{ formData.quantity === 1 ? 'unit' : 'units' }}
              </div>
            </div>
          </div>
        </div>
      </UCard>
    </div>

    <!-- Customer Information -->
    <UCard>
      <template #header>
        <div class="flex items-center gap-3">
          <UIcon
            name="i-lucide-user"
            class="w-5 h-5 text-primary-600"
          />
          <h5 class="font-semibold">
            Contact Information
          </h5>
        </div>
      </template>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div>
          <span class="text-gray-500">Name:</span>
          <div class="font-medium">
            {{ formData.customerName }}
          </div>
        </div>

        <div>
          <span class="text-gray-500">Email:</span>
          <div class="font-medium">
            {{ formData.customerEmail }}
          </div>
        </div>

        <div>
          <span class="text-gray-500">Phone:</span>
          <div class="font-medium">
            {{ formData.customerPhone }}
          </div>
        </div>
      </div>

      <div
        v-if="formData.specialRequests"
        class="mt-4 pt-4 border-t"
      >
        <span class="text-gray-500 text-sm">Special Requests:</span>
        <div class="mt-2 p-3 bg-gray-50 rounded-lg text-sm">
          {{ formData.specialRequests }}
        </div>
      </div>
    </UCard>

    <!-- Pricing Summary -->
    <UCard>
      <template #header>
        <div class="flex items-center gap-3">
          <UIcon
            name="i-lucide-credit-card"
            class="w-5 h-5 text-primary-600"
          />
          <h5 class="font-semibold">
            Pricing Summary
          </h5>
        </div>
      </template>

      <div class="space-y-3">
        <!-- Price Breakdown -->
        <div class="flex justify-between items-center text-sm">
          <span class="text-gray-600">
            {{ getDurationLabel(formData.duration) }} Rate × {{ formData.quantity }}
          </span>
          <span class="font-medium">
            ${{ pricing.subtotal.toFixed(2) }}
          </span>
        </div>

        <div class="flex justify-between items-center text-sm">
          <span class="text-gray-600">
            Tax (8.5%)
          </span>
          <span class="font-medium">
            ${{ pricing.tax.toFixed(2) }}
          </span>
        </div>

        <div class="border-t pt-3">
          <div class="flex justify-between items-center text-lg font-bold">
            <span>Total Amount</span>
            <span class="text-primary-600">
              ${{ pricing.total.toFixed(2) }}
            </span>
          </div>
        </div>

        <!-- Payment Notice -->
        <div class="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div class="flex items-start gap-3">
            <UIcon
              name="i-lucide-info"
              class="w-4 h-4 text-blue-600 mt-0.5"
            />
            <div class="text-sm text-blue-800">
              <p class="font-medium mb-1">
                Payment Information
              </p>
              <p>
                Payment is due at pickup. We accept cash, credit cards, and debit cards. 
                A valid ID and signed waiver are required for all rentals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </UCard>

    <!-- Terms and Conditions -->
    <UCard>
      <template #header>
        <div class="flex items-center gap-3">
          <UIcon
            name="i-lucide-file-text"
            class="w-5 h-5 text-primary-600"
          />
          <h5 class="font-semibold">
            Terms & Conditions
          </h5>
        </div>
      </template>

      <div class="space-y-4 text-sm text-gray-600">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h6 class="font-medium text-gray-900 mb-2">
              Cancellation Policy
            </h6>
            <ul class="space-y-1 text-xs">
              <li>• Free cancellation up to 24 hours before rental</li>
              <li>• 50% refund for cancellations within 24 hours</li>
              <li>• No refund for no-shows</li>
            </ul>
          </div>

          <div>
            <h6 class="font-medium text-gray-900 mb-2">
              Weather Policy
            </h6>
            <ul class="space-y-1 text-xs">
              <li>• Rentals may be cancelled due to unsafe conditions</li>
              <li>• Full refund for weather-related cancellations</li>
              <li>• We'll contact you if conditions are questionable</li>
            </ul>
          </div>
        </div>

        <div class="pt-4 border-t">
          <p class="text-xs">
            By submitting this booking request, you agree to Frank's Livery's terms of service, 
            rental agreement, and liability waiver. You acknowledge that water activities carry 
            inherent risks and that you participate at your own risk.
          </p>
        </div>
      </div>
    </UCard>

    <!-- Confirmation Notice -->
    <div class="p-4 bg-green-50 border border-green-200 rounded-lg">
      <div class="flex items-start gap-3">
        <UIcon
          name="i-lucide-check-circle"
          class="w-5 h-5 text-green-600 mt-0.5"
        />
        <div class="flex-1">
          <h5 class="font-medium text-green-900 mb-2">
            What happens next?
          </h5>
          <ul class="text-sm text-green-800 space-y-1">
            <li>• You'll receive an email confirmation within minutes</li>
            <li>• We'll contact you within 24 hours to confirm availability</li>
            <li>• Pickup instructions and directions will be provided</li>
            <li>• Bring a valid ID and be prepared to sign a waiver</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Service, ServiceCategory, SkillLevel } from '~/types/service'
import type { BookingFormData } from '~/types/booking'

// Props
interface Props {
  formData: BookingFormData
  service: Service | null
  pricing: {
    subtotal: number
    tax: number
    total: number
  }
}

const props = defineProps<Props>()

// Composables
const { calculateDays } = useBooking()

// Methods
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
    weekday: 'short',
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