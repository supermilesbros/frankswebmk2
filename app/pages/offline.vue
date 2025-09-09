<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center px-4">
    <div class="max-w-md w-full text-center">
      <div class="mb-8">
        <div class="mx-auto w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-4">
          <UIcon name="i-lucide-wifi-off" class="w-12 h-12 text-blue-600" />
        </div>
        <h1 class="text-2xl font-bold text-gray-900 mb-2">
          You're Offline
        </h1>
        <p class="text-gray-600">
          No internet connection detected. Some features may be limited.
        </p>
      </div>

      <div class="space-y-4 mb-8">
        <div class="bg-white rounded-lg p-4 shadow-sm border">
          <h3 class="font-semibold text-gray-900 mb-2">Available Offline:</h3>
          <ul class="text-sm text-gray-600 space-y-1">
            <li>• Browse our services</li>
            <li>• View location information</li>
            <li>• Access contact details</li>
            <li>• Read about our equipment</li>
          </ul>
        </div>

        <div class="bg-amber-50 rounded-lg p-4 border border-amber-200">
          <h3 class="font-semibold text-amber-800 mb-2">Requires Internet:</h3>
          <ul class="text-sm text-amber-700 space-y-1">
            <li>• Making new bookings</li>
            <li>• Viewing real-time availability</li>
            <li>• Submitting contact forms</li>
            <li>• Interactive maps</li>
          </ul>
        </div>
      </div>

      <div class="space-y-3">
        <UButton
          @click="checkConnection"
          :loading="checking"
          color="primary"
          size="lg"
          class="w-full"
        >
          <UIcon name="i-lucide-refresh-cw" class="mr-2" />
          Check Connection
        </UButton>

        <UButton
          @click="goHome"
          variant="ghost"
          size="lg"
          class="w-full"
        >
          <UIcon name="i-lucide-home" class="mr-2" />
          Go to Homepage
        </UButton>
      </div>

      <div class="mt-8 text-xs text-gray-500">
        <p>Frank's Livery - Always ready for your next adventure</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const checking = ref(false)

// Check if connection is restored
const checkConnection = async () => {
  checking.value = true
  
  try {
    // Try to fetch a small resource to test connectivity
    const response = await fetch('/', { 
      method: 'HEAD',
      cache: 'no-cache'
    })
    
    if (response.ok) {
      // Connection restored, redirect to home
      await navigateTo('/')
    } else {
      throw new Error('No connection')
    }
  } catch (error) {
    // Still offline, show feedback
    const toast = useToast()
    toast.add({
      title: 'Still Offline',
      description: 'Please check your internet connection and try again.',
      color: 'amber'
    })
  } finally {
    checking.value = false
  }
}

const goHome = () => {
  navigateTo('/')
}

// Set page meta
useHead({
  title: 'Offline - Frank\'s Livery',
  meta: [
    {
      name: 'description',
      content: 'You are currently offline. Some features may be limited until your connection is restored.'
    }
  ]
})

// Listen for online/offline events
onMounted(() => {
  const handleOnline = () => {
    // Automatically redirect when back online
    navigateTo('/')
  }

  window.addEventListener('online', handleOnline)

  onUnmounted(() => {
    window.removeEventListener('online', handleOnline)
  })
})
</script>