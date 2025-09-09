<template>
  <Transition
    enter-active-class="transition-all duration-300 ease-out"
    enter-from-class="transform -translate-y-full opacity-0"
    enter-to-class="transform translate-y-0 opacity-100"
    leave-active-class="transition-all duration-300 ease-in"
    leave-from-class="transform translate-y-0 opacity-100"
    leave-to-class="transform -translate-y-full opacity-0"
  >
    <div v-if="!isOnline" class="fixed top-0 left-0 right-0 z-50">
      <div class="bg-amber-500 text-white px-4 py-2 text-center text-sm font-medium shadow-lg">
        <div class="flex items-center justify-center space-x-2">
          <UIcon name="i-lucide-wifi-off" class="w-4 h-4" />
          <span>You're offline. Some features may be limited.</span>
          <UButton
            @click="checkConnection"
            :loading="checking"
            variant="ghost"
            size="xs"
            class="text-white hover:bg-amber-600"
          >
            <UIcon name="i-lucide-refresh-cw" class="w-3 h-3" />
          </UButton>
        </div>
      </div>
    </div>
  </Transition>

  <!-- Spacer to prevent content jump when banner appears -->
  <div v-if="!isOnline" class="h-10"></div>
</template>

<script setup lang="ts">
const { isOnline } = useOffline()
const checking = ref(false)

// Check connection status
const checkConnection = async () => {
  checking.value = true
  
  try {
    // Try to fetch a small resource to test connectivity
    const response = await fetch('/', { 
      method: 'HEAD',
      cache: 'no-cache'
    })
    
    if (!response.ok) {
      throw new Error('No connection')
    }
  } catch (error) {
    // Still offline, but the reactive isOnline will update automatically
    console.log('Still offline')
  } finally {
    checking.value = false
  }
}
</script>