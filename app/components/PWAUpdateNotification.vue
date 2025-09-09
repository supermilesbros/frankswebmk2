<template>
  <Transition
    enter-active-class="transition-all duration-300 ease-out"
    enter-from-class="transform translate-y-full opacity-0"
    enter-to-class="transform translate-y-0 opacity-100"
    leave-active-class="transition-all duration-300 ease-in"
    leave-from-class="transform translate-y-0 opacity-100"
    leave-to-class="transform translate-y-full opacity-0"
  >
    <div v-if="showUpdateBanner" class="pwa-update-banner">
      <div class="flex items-center justify-between max-w-4xl mx-auto">
        <div class="flex items-center space-x-3">
          <UIcon name="i-lucide-download" class="w-5 h-5" />
          <div>
            <p class="font-semibold">New version available!</p>
            <p class="text-sm opacity-90">Update now for the latest features and improvements.</p>
          </div>
        </div>
        
        <div class="flex items-center space-x-2">
          <UButton
            @click="updateApp"
            :loading="updating"
            class="pwa-update-button"
            size="sm"
          >
            Update
          </UButton>
          <UButton
            @click="dismissUpdate"
            variant="ghost"
            size="sm"
            class="text-white hover:bg-white/20"
          >
            Later
          </UButton>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const showUpdateBanner = ref(false)
const updating = ref(false)

// Check for PWA updates
const checkForUpdates = async () => {
  if (process.client && 'serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.ready
      
      // Listen for updates
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing
        
        if (newWorker) {
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // New version is available
              showUpdateBanner.value = true
            }
          })
        }
      })
      
      // Check for updates immediately
      await registration.update()
    } catch (error) {
      console.error('Error checking for updates:', error)
    }
  }
}

// Update the app
const updateApp = async () => {
  updating.value = true
  
  try {
    if (process.client && 'serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.ready
      
      if (registration.waiting) {
        // Tell the waiting service worker to skip waiting and become active
        registration.waiting.postMessage({ type: 'SKIP_WAITING' })
        
        // Listen for the controlling service worker to change
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          // Reload the page to get the new version
          window.location.reload()
        })
      }
    }
  } catch (error) {
    console.error('Error updating app:', error)
    const toast = useToast()
    toast.add({
      title: 'Update Failed',
      description: 'Unable to update the app. Please refresh the page manually.',
      color: 'red',
      icon: 'i-lucide-alert-circle'
    })
  } finally {
    updating.value = false
  }
}

// Dismiss the update notification
const dismissUpdate = () => {
  showUpdateBanner.value = false
  
  // Remember dismissal for this session
  if (process.client) {
    sessionStorage.setItem('pwa-update-dismissed', 'true')
  }
}

// Initialize update checking
onMounted(() => {
  if (process.client) {
    // Check if update was previously dismissed
    const wasDismissed = sessionStorage.getItem('pwa-update-dismissed')
    if (!wasDismissed) {
      checkForUpdates()
    }
    
    // Check for updates periodically (every 30 minutes)
    const updateInterval = setInterval(checkForUpdates, 30 * 60 * 1000)
    
    onUnmounted(() => {
      clearInterval(updateInterval)
    })
  }
})
</script>