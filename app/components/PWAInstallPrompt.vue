<template>
  <div v-if="showPrompt" class="fixed bottom-4 left-4 right-4 z-50 md:left-auto md:right-4 md:max-w-sm">
    <UCard class="shadow-lg border-2 border-primary-200">
      <template #header>
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-2">
            <UIcon name="i-lucide-smartphone" class="w-5 h-5 text-primary-600" />
            <h3 class="font-semibold text-gray-900">Install App</h3>
          </div>
          <UButton
            @click="dismissPrompt"
            variant="ghost"
            size="xs"
            icon="i-lucide-x"
          />
        </div>
      </template>

      <div class="space-y-3">
        <p class="text-sm text-gray-600">
          Install Frank's Livery app for quick access to bookings and services, even when offline.
        </p>

        <div class="flex items-center space-x-2 text-xs text-gray-500">
          <UIcon name="i-lucide-zap" class="w-3 h-3" />
          <span>Faster loading</span>
          <UIcon name="i-lucide-wifi-off" class="w-3 h-3" />
          <span>Works offline</span>
          <UIcon name="i-lucide-bell" class="w-3 h-3" />
          <span>Push notifications</span>
        </div>

        <div class="flex space-x-2">
          <UButton
            v-if="!isIOS"
            @click="installApp"
            :loading="installing"
            color="primary"
            size="sm"
            class="flex-1"
          >
            <UIcon name="i-lucide-download" class="mr-1 w-4 h-4" />
            Install
          </UButton>
          <UButton
            v-else
            @click="showIOSGuide"
            color="primary"
            size="sm"
            class="flex-1"
          >
            <UIcon name="i-lucide-info" class="mr-1 w-4 h-4" />
            How to Install
          </UButton>
          <UButton
            @click="dismissPrompt"
            variant="ghost"
            size="sm"
          >
            Later
          </UButton>
        </div>
      </div>
    </UCard>
  </div>

  <!-- iOS Install Guide Modal -->
  <IOSInstallGuide v-model="showIOSModal" />
</template>

<script setup lang="ts">
const { isInstallable, installPWA, isPWA } = useOffline()
const { showIOSInstallGuide } = usePWA()
const installing = ref(false)
const dismissed = ref(false)
const showIOSModal = ref(false)

// Check if device is iOS
const isIOS = computed(() => {
  if (process.client) {
    return /iPad|iPhone|iPod/.test(navigator.userAgent)
  }
  return false
})

// Show prompt conditions
const showPrompt = computed(() => {
  return (isInstallable.value || (isIOS.value && showIOSInstallGuide())) &&
         !isPWA.value &&
         !dismissed.value &&
         process.client
})

// Show iOS installation guide
const showIOSGuide = () => {
  showIOSModal.value = true
}

// Install the app
const installApp = async () => {
  installing.value = true

  try {
    const success = await installPWA()

    if (success) {
      const toast = useToast()
      toast.add({
        title: 'App Installed!',
        description: 'Frank\'s Livery has been added to your home screen.',
        color: 'green',
        icon: 'i-lucide-check-circle'
      })
    }
  } catch (error) {
    console.error('Installation failed:', error)
    const toast = useToast()
    toast.add({
      title: 'Installation Failed',
      description: 'Unable to install the app. Please try again later.',
      color: 'red',
      icon: 'i-lucide-alert-circle'
    })
  } finally {
    installing.value = false
  }
}

// Dismiss the prompt
const dismissPrompt = () => {
  dismissed.value = true

  // Remember dismissal for this session
  if (process.client) {
    sessionStorage.setItem('pwa-prompt-dismissed', 'true')
  }
}

// Check if prompt was previously dismissed
onMounted(() => {
  if (process.client) {
    const wasDismissed = sessionStorage.getItem('pwa-prompt-dismissed')
    if (wasDismissed) {
      dismissed.value = true
    }
  }
})
</script>