<template>
  <!-- Mobile Bottom Navigation (visible on mobile only) -->
  <nav
    class="mobile-bottom-nav fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-gray-200 safe-area-pb"
    role="navigation"
    aria-label="Mobile bottom navigation"
  >
    <div class="flex justify-around items-center py-2 px-2">
      <NuxtLink
        v-for="item in bottomNavItems"
        :key="item.to"
        :to="item.to"
        class="mobile-nav-tab flex flex-col items-center justify-center touch-target transition-all duration-200 ease-in-out rounded-lg"
        :class="[
          isActiveRoute(item.to) 
            ? 'text-primary-600 bg-primary-50' 
            : 'text-gray-500 hover:text-primary-500 hover:bg-gray-50 active:bg-gray-100'
        ]"
        :aria-label="`Navigate to ${item.label}`"
        :aria-current="isActiveRoute(item.to) ? 'page' : undefined"
        @click="handleNavClick"
      >
        <UIcon 
          :name="item.icon" 
          class="w-6 h-6 mb-1 transition-transform duration-200"
          :class="{ 'scale-110': isActiveRoute(item.to) }"
        />
        <span 
          class="text-xs font-medium leading-tight"
          :class="{ 'font-semibold': isActiveRoute(item.to) }"
        >
          {{ item.label }}
        </span>
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup lang="ts">
interface NavItem {
  label: string
  to: string
  icon: string
}

const route = useRoute()

// Bottom navigation items for mobile (primary navigation)
const bottomNavItems: NavItem[] = [
  {
    label: 'Home',
    to: '/',
    icon: 'i-lucide-home'
  },
  {
    label: 'Services',
    to: '/services',
    icon: 'i-lucide-waves'
  },
  {
    label: 'Book',
    to: '/booking',
    icon: 'i-lucide-calendar'
  },
  {
    label: 'Contact',
    to: '/contact',
    icon: 'i-lucide-phone'
  }
]

// Check if route is active (exact match for home, starts with for others)
const isActiveRoute = (to: string): boolean => {
  if (to === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(to)
}

// Handle navigation click with haptic feedback if available
const handleNavClick = () => {
  // Provide haptic feedback on supported devices
  if (process.client && 'vibrate' in navigator) {
    navigator.vibrate(10)
  }
}
</script>

<style scoped>
.mobile-bottom-nav {
  /* Ensure proper safe area handling for devices with home indicators */
  padding-bottom: env(safe-area-inset-bottom);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.mobile-nav-tab {
  /* Ensure minimum touch target size of 44px */
  min-height: 44px;
  min-width: 44px;
  padding: 8px 12px;
  position: relative;
}

/* Touch feedback animations */
.mobile-nav-tab:active {
  transform: scale(0.95);
}

/* Smooth transitions for all interactive states */
.mobile-nav-tab:hover .w-6,
.mobile-nav-tab:focus .w-6 {
  transform: scale(1.1);
}

/* Safe area bottom padding utility */
.safe-area-pb {
  padding-bottom: max(8px, env(safe-area-inset-bottom));
}

/* Mobile navigation spacing is handled in main.css */

/* High contrast mode support */
@media (prefers-contrast: high) {
  .mobile-bottom-nav {
    border-top-width: 2px;
  }
  
  .mobile-nav-tab {
    border: 1px solid transparent;
  }
  
  .mobile-nav-tab.text-primary-600 {
    border-color: currentColor;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .mobile-nav-tab,
  .mobile-nav-tab .w-6 {
    transition: none;
  }
  
  .mobile-nav-tab:active {
    transform: none;
  }
}
</style>