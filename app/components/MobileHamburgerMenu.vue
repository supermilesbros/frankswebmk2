<template>
  <!-- Mobile Hamburger Menu (for secondary navigation) -->
  <div class="md:hidden">
    <!-- Hamburger Menu Button -->
    <UButton
      :icon="isMenuOpen ? 'i-lucide-x' : 'i-lucide-menu'"
      variant="ghost"
      color="neutral"
      size="lg"
      class="mobile-button touch-target"
      :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
      :aria-expanded="isMenuOpen"
      @click="toggleMenu"
    />

    <!-- Mobile Menu (Teleported to body to avoid header constraints) -->
    <Teleport to="body">
      <!-- Mobile Menu Overlay -->
      <Transition
        enter-active-class="transition-opacity duration-300 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-opacity duration-200 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isMenuOpen"
          class="fixed inset-0 z-[60] bg-black bg-opacity-50 backdrop-blur-sm"
          @click="closeMenu"
          @touchstart="closeMenu"
        />
      </Transition>

      <!-- Mobile Menu Panel -->
      <Transition
        enter-active-class="transition-transform duration-300 ease-out"
        enter-from-class="translate-x-full"
        enter-to-class="translate-x-0"
        leave-active-class="transition-transform duration-200 ease-in"
        leave-from-class="translate-x-0"
        leave-to-class="translate-x-full"
      >
        <div
          v-if="isMenuOpen"
          class="mobile-menu-panel fixed top-0 right-0 z-[70] w-80 max-w-[85vw] h-screen bg-white shadow-2xl overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-menu-title"
        >
        <div class="p-6 safe-area-pt">
          <!-- Menu Header -->
          <div class="flex items-center justify-between mb-8">
            <h2
              id="mobile-menu-title"
              class="text-lg font-semibold text-gray-900"
            >
              Menu
            </h2>
            <UButton
              icon="i-lucide-x"
              variant="ghost"
              color="neutral"
              size="sm"
              class="touch-target"
              aria-label="Close menu"
              @click="closeMenu"
            />
          </div>

          <!-- Navigation Items -->
          <nav class="space-y-2">
            <div
              v-for="item in secondaryNavItems"
              :key="item.to"
              class="menu-section"
            >
              <!-- Main Navigation Item -->
              <NuxtLink
                :to="item.to"
                class="mobile-nav-item flex items-center w-full p-3 rounded-lg transition-all duration-200 touch-target"
                :class="[
                  isActiveRoute(item.to)
                    ? 'text-primary-600 bg-primary-50 font-medium'
                    : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50 active:bg-gray-100'
                ]"
                @click="closeMenu"
              >
                <UIcon
                  :name="item.icon"
                  class="w-5 h-5 mr-3 flex-shrink-0"
                />
                <span class="font-medium">{{ item.label }}</span>
                <UIcon
                  v-if="item.children && item.children.length > 0"
                  name="i-lucide-chevron-right"
                  class="w-4 h-4 ml-auto text-gray-400"
                />
              </NuxtLink>

              <!-- Sub-items if they exist -->
              <div
                v-if="item.children && item.children.length > 0"
                class="ml-8 mt-2 space-y-1"
              >
                <NuxtLink
                  v-for="child in item.children"
                  :key="child.to || child.label"
                  :to="child.to"
                  class="block py-2 px-3 text-sm rounded-md transition-colors duration-200 touch-target"
                  :class="[
                    isActiveRoute(child.to || '')
                      ? 'text-primary-600 bg-primary-50 font-medium'
                      : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                  ]"
                  @click="closeMenu"
                >
                  {{ child.label }}
                </NuxtLink>
              </div>
            </div>
          </nav>

          <!-- Emergency Contact Section -->
          <div class="mt-8 pt-6 border-t border-gray-200">
            <h3 class="text-sm font-semibold text-gray-900 mb-3">
              Emergency Contact
            </h3>
            <UButton
              to="tel:+1234567890"
              icon="i-lucide-phone"
              color="error"
              variant="soft"
              size="sm"
              class="w-full justify-center touch-target"
              @click="closeMenu"
            >
              Call Emergency Line
            </UButton>
          </div>
        </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
interface NavItem {
  label: string
  to: string
  icon: string
  children?: Array<{
    label: string
    to?: string
    description?: string
  }>
}

const route = useRoute()

// Mobile menu state (self-contained)
const isMenuOpen = ref(false)

// Secondary navigation items for hamburger menu (additional pages)
const secondaryNavItems: NavItem[] = [
  {
    label: 'Manage Booking',
    to: '/manage-booking',
    icon: 'i-lucide-settings'
  },
  {
    label: 'Feedback',
    to: '/feedback',
    icon: 'i-lucide-star'
  },
  {
    label: 'Location & Directions',
    to: '/location',
    icon: 'i-lucide-map-pin'
  }
]

// Check if route is active
const isActiveRoute = (to: string): boolean => {
  if (!to) return false
  if (to === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(to)
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
  
  // Provide haptic feedback on supported devices
  if (import.meta.client && 'vibrate' in navigator) {
    navigator.vibrate(10)
  }
  
  // Prevent body scroll when menu is open
  if (import.meta.client) {
    document.body.style.overflow = isMenuOpen.value ? 'hidden' : ''
  }
}

const closeMenu = () => {
  isMenuOpen.value = false
  
  // Restore body scroll
  if (import.meta.client) {
    document.body.style.overflow = ''
  }
}

// Close menu when route changes
watch(() => route.path, () => {
  closeMenu()
})

// Close menu on escape key
onMounted(() => {
  const handleEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && isMenuOpen.value) {
      closeMenu()
    }
  }

  const handleResize = () => {
    // Close menu if screen becomes desktop size
    if (window.innerWidth >= 768 && isMenuOpen.value) {
      closeMenu()
    }
  }

  document.addEventListener('keydown', handleEscape)
  window.addEventListener('resize', handleResize)

  onUnmounted(() => {
    document.removeEventListener('keydown', handleEscape)
    window.removeEventListener('resize', handleResize)
    // Ensure body scroll is restored
    if (import.meta.client) {
      document.body.style.overflow = ''
    }
  })
})
</script>

<style scoped>
.mobile-menu-panel {
  /* Safe area handling for devices with notches */
  padding-top: env(safe-area-inset-top);
}

.safe-area-pt {
  padding-top: max(24px, env(safe-area-inset-top));
}

/* Touch feedback for menu items */
.mobile-nav-item:active {
  transform: scale(0.98);
}

/* Smooth backdrop blur effect */
.mobile-menu-panel {
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .mobile-menu-panel {
    border-left: 2px solid #000;
  }

  .mobile-nav-item {
    border: 1px solid transparent;
  }

  .mobile-nav-item.text-primary-600 {
    border-color: currentColor;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .mobile-nav-item {
    transition: none;
  }

  .mobile-nav-item:active {
    transform: none;
  }
}

/* Focus management for accessibility */
.mobile-nav-item:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 2px;
}
</style>