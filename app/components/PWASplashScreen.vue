<template>
  <Transition
    enter-active-class="transition-opacity duration-500 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition-opacity duration-300 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div v-if="showSplash" class="pwa-splash">
      <div class="pwa-splash-logo">
        <UIcon name="i-lucide-waves" class="w-16 h-16 text-primary-600" />
      </div>
      
      <h1 class="pwa-splash-text">Frank's Livery</h1>
      <p class="pwa-splash-subtitle">
        Your paddlesports adventure starts here
      </p>
      
      <div class="pwa-loading"></div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const showSplash = ref(false)
const { isPWA } = useOffline()

// Show splash screen for PWA launches
onMounted(() => {
  if (process.client && isPWA.value) {
    showSplash.value = true
    
    // Hide splash screen after content loads
    const timer = setTimeout(() => {
      showSplash.value = false
    }, 2000)
    
    // Also hide when page is fully loaded
    window.addEventListener('load', () => {
      clearTimeout(timer)
      setTimeout(() => {
        showSplash.value = false
      }, 500)
    })
    
    onUnmounted(() => {
      clearTimeout(timer)
    })
  }
})
</script>