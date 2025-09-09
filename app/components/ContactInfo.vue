<template>
  <div class="contact-info">
    <!-- Emergency Contact Banner -->
    <div
      v-if="showEmergencyContact"
      class="bg-red-50 border border-red-200 rounded-lg p-4 mb-6"
    >
      <div class="flex items-center space-x-3">
        <div class="flex-shrink-0">
          <UIcon name="i-lucide-alert-triangle" class="w-5 h-5 text-red-600" />
        </div>
        <div class="flex-1">
          <h3 class="text-sm font-semibold text-red-800">
            Emergency Contact
          </h3>
          <p class="text-sm text-red-700">
            For water emergencies or urgent assistance
          </p>
        </div>
        <UButton
          color="primary"
          variant="solid"
          size="sm"
          icon="i-lucide-phone"
          class="!bg-red-600 hover:!bg-red-700 !border-red-600"
          @click="callPhone(contactInfo.emergencyPhone!)"
        >
          {{ contactInfo.emergencyPhone }}
        </UButton>
      </div>
    </div>

    <!-- Main Contact Card -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      <div class="flex items-start justify-between mb-6">
        <div>
          <h2 class="text-2xl font-semibold text-gray-900 mb-2">
            Contact Frank's Livery
          </h2>
          <p class="text-gray-600">
            Get in touch for reservations, questions, or assistance
          </p>
        </div>
        <div
          class="flex items-center space-x-2 px-3 py-1 rounded-full text-sm"
          :class="isCurrentlyOpen() ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
        >
          <div
            class="w-2 h-2 rounded-full"
            :class="isCurrentlyOpen() ? 'bg-green-500' : 'bg-red-500'"
          />
          <span>{{ isCurrentlyOpen() ? 'Open Now' : 'Closed' }}</span>
        </div>
      </div>

      <!-- Contact Methods Grid -->
      <div class="grid md:grid-cols-2 gap-6">
        <!-- Phone Contact -->
        <div class="space-y-4">
          <div class="flex items-center space-x-3">
            <div class="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
              <UIcon name="i-lucide-phone" class="w-5 h-5 text-primary-600" />
            </div>
            <div class="flex-1">
              <h3 class="font-semibold text-gray-900">
Phone
</h3>
              <p class="text-gray-600">
Call us directly
</p>
            </div>
          </div>
          <div class="pl-13">
            <UButton
              block
              color="primary"
              icon="i-lucide-phone"
              @click="callPhone(contactInfo.phone)"
            >
              {{ contactInfo.phone }}
            </UButton>
          </div>
        </div>

        <!-- Email Contact -->
        <div class="space-y-4">
          <div class="flex items-center space-x-3">
            <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <UIcon name="i-lucide-mail" class="w-5 h-5 text-green-600" />
            </div>
            <div class="flex-1">
              <h3 class="font-semibold text-gray-900">
Email
</h3>
              <p class="text-gray-600">
Send us a message
</p>
            </div>
          </div>
          <div class="pl-13">
            <UButton
              block
              variant="outline"
              icon="i-lucide-mail"
              @click="sendEmail(contactInfo.email, 'Inquiry from Website')"
            >
              {{ contactInfo.email }}
            </UButton>
          </div>
        </div>
      </div>

      <!-- Address and Directions -->
      <div class="mt-6 pt-6 border-t border-gray-200">
        <div class="flex items-start space-x-3">
          <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <UIcon name="i-lucide-map-pin" class="w-5 h-5 text-blue-600" />
          </div>
          <div class="flex-1">
            <h3 class="font-semibold text-gray-900 mb-2">
Visit Us
</h3>
            <div class="text-gray-600 mb-3">
              <p>{{ contactInfo.address.street }}</p>
              <p>{{ contactInfo.address.city }}, {{ contactInfo.address.state }} {{ contactInfo.address.zip }}</p>
            </div>
            <UButton
              variant="outline"
              icon="i-lucide-navigation"
              @click="openDirections"
            >
              Get Directions
            </UButton>
          </div>
        </div>
      </div>
    </div>

    <!-- Operating Hours -->
    <OperatingHours />

    <!-- Seasonal Information -->
    <SeasonalInfo />
  </div>
</template>

<script setup lang="ts">
interface Props {
  showEmergencyContact?: boolean
  compact?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showEmergencyContact: true,
  compact: false
})

const {
  contactInfo,
  isCurrentlyOpen,
  callPhone,
  sendEmail,
  openDirections
} = useContact()
</script>