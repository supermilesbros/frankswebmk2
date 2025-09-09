<template>
  <div class="relative">
    <!-- Main Image Display -->
    <div class="relative aspect-video rounded-lg overflow-hidden bg-gray-100">
      <img
        :src="images[currentIndex]"
        :alt="`${altPrefix} - Image ${currentIndex + 1}`"
        class="w-full h-full object-cover transition-opacity duration-300"
        :class="{ 'opacity-0': isLoading }"
        @load="isLoading = false"
        @error="handleImageError"
      >
      
      <!-- Loading State -->
      <div
        v-if="isLoading"
        class="absolute inset-0 flex items-center justify-center bg-gray-100"
      >
        <UIcon name="i-lucide-loader-2" class="w-8 h-8 text-gray-400 animate-spin" />
      </div>

      <!-- Navigation Arrows (Desktop) -->
      <div v-if="images.length > 1" class="hidden md:block">
        <UButton
          v-if="currentIndex > 0"
          icon="i-lucide-chevron-left"
          color="neutral"
          variant="soft"
          size="lg"
          square
          class="absolute left-4 top-1/2 -translate-y-1/2 opacity-75 hover:opacity-100 transition-opacity"
          @click="previousImage"
        />
        <UButton
          v-if="currentIndex < images.length - 1"
          icon="i-lucide-chevron-right"
          color="neutral"
          variant="soft"
          size="lg"
          square
          class="absolute right-4 top-1/2 -translate-y-1/2 opacity-75 hover:opacity-100 transition-opacity"
          @click="nextImage"
        />
      </div>

      <!-- Image Counter -->
      <div
        v-if="images.length > 1"
        class="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm"
      >
        {{ currentIndex + 1 }} / {{ images.length }}
      </div>

      <!-- Fullscreen Button -->
      <UButton
        icon="i-lucide-expand"
        color="neutral"
        variant="soft"
        size="sm"
        square
        class="absolute bottom-4 right-4 opacity-75 hover:opacity-100 transition-opacity"
        @click="openFullscreen"
      />
    </div>

    <!-- Touch Area for Mobile Swipe (Invisible) -->
    <div
      v-if="images.length > 1"
      class="absolute inset-0 md:hidden"
      @touchstart="handleTouchStart"
      @touchmove="handleTouchMove"
      @touchend="handleTouchEnd"
    />

    <!-- Thumbnail Strip -->
    <div
      v-if="images.length > 1 && showThumbnails"
      class="mt-4 flex gap-2 overflow-x-auto pb-2"
      :class="{ 'justify-center': images.length <= 5 }"
    >
      <button
        v-for="(image, index) in images"
        :key="index"
        class="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 touch-target"
        :class="[
          index === currentIndex 
            ? 'border-primary-500 ring-2 ring-primary-200' 
            : 'border-gray-200 hover:border-gray-300'
        ]"
        @click="setCurrentImage(index)"
      >
        <img
          :src="image"
          :alt="`${altPrefix} thumbnail ${index + 1}`"
          class="w-full h-full object-cover"
          loading="lazy"
        >
      </button>
    </div>

    <!-- Mobile Swipe Indicator -->
    <div
      v-if="images.length > 1"
      class="flex justify-center mt-4 md:hidden"
    >
      <div class="flex items-center gap-2 text-sm text-gray-500">
        <UIcon name="i-lucide-swipe-left" class="w-4 h-4" />
        <span>Swipe to view more images</span>
      </div>
    </div>

    <!-- Fullscreen Modal -->
    <UModal v-model="showFullscreen" :ui="{ width: 'w-full max-w-7xl' }">
      <div class="relative bg-black">
        <!-- Close Button -->
        <UButton
          icon="i-lucide-x"
          color="neutral"
          variant="ghost"
          size="lg"
          square
          class="absolute top-4 right-4 z-10 text-white hover:bg-white/20"
          @click="showFullscreen = false"
        />

        <!-- Fullscreen Image -->
        <div class="relative min-h-[60vh] max-h-[80vh] flex items-center justify-center">
          <img
            :src="images[currentIndex]"
            :alt="`${altPrefix} - Image ${currentIndex + 1}`"
            class="max-w-full max-h-full object-contain"
          >

          <!-- Fullscreen Navigation -->
          <UButton
            v-if="currentIndex > 0"
            icon="i-lucide-chevron-left"
            color="neutral"
            variant="ghost"
            size="xl"
            square
            class="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
            @click="previousImage"
          />
          <UButton
            v-if="currentIndex < images.length - 1"
            icon="i-lucide-chevron-right"
            color="neutral"
            variant="ghost"
            size="xl"
            square
            class="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
            @click="nextImage"
          />
        </div>

        <!-- Fullscreen Thumbnails -->
        <div
          v-if="images.length > 1"
          class="p-4 bg-black/50 flex gap-2 justify-center overflow-x-auto"
        >
          <button
            v-for="(image, index) in images"
            :key="index"
            class="flex-shrink-0 w-12 h-12 rounded overflow-hidden border-2 transition-all duration-200"
            :class="[
              index === currentIndex 
                ? 'border-white' 
                : 'border-gray-400 hover:border-gray-200'
            ]"
            @click="setCurrentImage(index)"
          >
            <img
              :src="image"
              :alt="`${altPrefix} thumbnail ${index + 1}`"
              class="w-full h-full object-cover"
            >
          </button>
        </div>
      </div>
    </UModal>
  </div>
</template>

<script setup lang="ts">
interface Props {
  images: string[]
  altPrefix?: string
  showThumbnails?: boolean
  autoplay?: boolean
  autoplayInterval?: number
}

const props = withDefaults(defineProps<Props>(), {
  altPrefix: 'Gallery image',
  showThumbnails: true,
  autoplay: false,
  autoplayInterval: 5000
})

// Reactive data
const currentIndex = ref(0)
const isLoading = ref(false)
const showFullscreen = ref(false)

// Touch gesture handling
const touchStartX = ref(0)
const touchStartY = ref(0)
const touchEndX = ref(0)
const touchEndY = ref(0)

// Autoplay
let autoplayTimer: NodeJS.Timeout | null = null

// Methods
const setCurrentImage = (index: number): void => {
  if (index >= 0 && index < props.images.length) {
    isLoading.value = true
    currentIndex.value = index
  }
}

const nextImage = (): void => {
  if (currentIndex.value < props.images.length - 1) {
    setCurrentImage(currentIndex.value + 1)
  } else if (props.autoplay) {
    setCurrentImage(0) // Loop back to first image in autoplay mode
  }
}

const previousImage = (): void => {
  if (currentIndex.value > 0) {
    setCurrentImage(currentIndex.value - 1)
  } else if (props.autoplay) {
    setCurrentImage(props.images.length - 1) // Loop to last image in autoplay mode
  }
}

const openFullscreen = (): void => {
  showFullscreen.value = true
}

const handleImageError = (): void => {
  isLoading.value = false
  console.warn(`Failed to load image: ${props.images[currentIndex.value]}`)
}

// Touch gesture handlers
const handleTouchStart = (event: TouchEvent): void => {
  touchStartX.value = event.changedTouches[0].screenX
  touchStartY.value = event.changedTouches[0].screenY
}

const handleTouchMove = (event: TouchEvent): void => {
  touchEndX.value = event.changedTouches[0].screenX
  touchEndY.value = event.changedTouches[0].screenY
}

const handleTouchEnd = (): void => {
  const deltaX = touchEndX.value - touchStartX.value
  const deltaY = touchEndY.value - touchStartY.value
  const minSwipeDistance = 50

  // Check if it's a horizontal swipe (not vertical scroll)
  if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
    if (deltaX > 0) {
      // Swipe right - previous image
      previousImage()
    } else {
      // Swipe left - next image
      nextImage()
    }
  }
}

// Autoplay functionality
const startAutoplay = (): void => {
  if (props.autoplay && props.images.length > 1) {
    autoplayTimer = setInterval(() => {
      nextImage()
    }, props.autoplayInterval)
  }
}

const stopAutoplay = (): void => {
  if (autoplayTimer) {
    clearInterval(autoplayTimer)
    autoplayTimer = null
  }
}

// Keyboard navigation
const handleKeydown = (event: KeyboardEvent): void => {
  if (showFullscreen.value) {
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault()
        previousImage()
        break
      case 'ArrowRight':
        event.preventDefault()
        nextImage()
        break
      case 'Escape':
        event.preventDefault()
        showFullscreen.value = false
        break
    }
  }
}

// Lifecycle
onMounted(() => {
  if (props.images.length > 0) {
    isLoading.value = true
  }
  
  startAutoplay()
  
  // Add keyboard event listener
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  stopAutoplay()
  document.removeEventListener('keydown', handleKeydown)
})

// Watch for autoplay changes
watch(() => props.autoplay, (newValue) => {
  if (newValue) {
    startAutoplay()
  } else {
    stopAutoplay()
  }
})

// Pause autoplay on hover (desktop)
const pauseAutoplayOnHover = (): void => {
  stopAutoplay()
}

const resumeAutoplayOnLeave = (): void => {
  startAutoplay()
}
</script>

<style scoped>
.touch-target {
  min-height: 44px;
  min-width: 44px;
}

/* Smooth transitions */
.transition-opacity {
  transition: opacity 0.3s ease;
}

/* Custom scrollbar for thumbnails */
.overflow-x-auto::-webkit-scrollbar {
  height: 4px;
}

.overflow-x-auto::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 2px;
}

.overflow-x-auto::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 2px;
}

.overflow-x-auto::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>