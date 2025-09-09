<template>
  <header class="responsive-header">
    <div class="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
      <!-- Left: Logo -->
      <NuxtLink to="/" class="flex items-center space-x-2">
        <UIcon name="i-lucide-waves" class="w-8 h-8 text-primary-600" />
        <div class="hidden sm:block">
          <h1 class="text-xl font-bold text-gray-900">Frank's Livery</h1>
          <p class="text-xs text-gray-500">Paddlesports Rentals</p>
        </div>
      </NuxtLink>

      <!-- Center: Desktop Navigation -->
      <nav
        class="hidden md:flex items-center space-x-6"
        role="navigation"
        aria-label="Main navigation"
      >
        <NuxtLink
          v-for="item in desktopNavItems"
          :key="item.to"
          :to="item.to"
          class="nav-link flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200"
          :class="
            isActiveRoute(item.to)
              ? 'text-primary-600 bg-primary-50'
              : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
          "
        >
          <UIcon :name="item.icon" class="w-4 h-4 mr-2" />
          {{ item.label }}
        </NuxtLink>
      </nav>

      <!-- Right: Actions -->
      <div class="flex items-center space-x-4">
        <!-- Emergency Contact (always visible) -->
        <UButton
          to="tel:+1234567890"
          icon="i-lucide-phone"
          variant="ghost"
          color="error"
          size="sm"
          class="mobile-button hidden sm:flex"
          aria-label="Emergency contact"
        >
          <span class="hidden lg:inline">Emergency</span>
        </UButton>

        <!-- Book Now CTA -->
        <UButton
          to="/booking"
          variant="solid"
          color="primary"
          size="sm"
          class="mobile-button"
        >
          <UIcon name="i-lucide-calendar" class="w-4 h-4 sm:mr-2" />
          <span class="hidden sm:inline">Book Now</span>
        </UButton>

        <!-- Mobile Menu Toggle -->
        <MobileHamburgerMenu />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
// No imports needed - using Nuxt auto-imports

// Composables
const route = useRoute();

// Desktop navigation items (simplified to existing routes)
const desktopNavItems = [
  {
    label: "Services",
    icon: "i-lucide-waves",
    to: "/services",
  },
  {
    label: "Location",
    icon: "i-lucide-map-pin",
    to: "/location",
  },
  {
    label: "Contact",
    icon: "i-lucide-phone",
    to: "/contact",
  },
  {
    label: "Feedback",
    icon: "i-lucide-star",
    to: "/feedback",
  },
];

// Check if route is active
const isActiveRoute = (to: string): boolean => {
  if (to === "/") {
    return route.path === "/";
  }
  return route.path.startsWith(to);
};
</script>

<style scoped>
.responsive-header {
  border-bottom: 1px solid #e5e7eb;
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  position: sticky;
  top: 0;
  z-index: 50;
  transition: all 0.2s ease-in-out;
  width: 100%;
}

/* Navigation link styles */
.nav-link {
  min-height: 44px;
  display: flex;
  align-items: center;
  text-decoration: none;
}

.nav-link:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 2px;
}

/* Mobile-specific adjustments */
@media (max-width: 767px) {
  .responsive-header .flex {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}

/* Tablet adjustments */
@media (min-width: 768px) and (max-width: 1023px) {
  .responsive-header .flex {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
}

/* Desktop adjustments */
@media (min-width: 1024px) {
  .responsive-header .flex {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .responsive-header {
    border-bottom-width: 2px;
    background-color: white;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .responsive-header,
  .nav-link {
    transition: none;
  }
}

/* Safe area support for devices with notches */
.responsive-header {
  padding-top: env(safe-area-inset-top);
}
</style>
