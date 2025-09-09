<template>
  <section class="hero-section relative overflow-hidden">
    <!-- Background Image with Progressive Loading -->
    <div class="hero-background">
      <!-- Low-quality placeholder for immediate loading -->
      <div
        class="hero-bg-placeholder absolute inset-0 bg-gradient-to-br from-primary-100 to-secondary-100"
        :class="{ 'opacity-0': imageLoaded }"
      />

      <!-- High-quality background image -->
      <picture class="hero-bg-picture">
        <source
          media="(min-width: 768px)"
          :srcset="desktopImage"
        >
        <img
          ref="heroImage"
          :src="mobileImage"
          :alt="imageAlt"
          class="hero-bg-image"
          :class="{ 'opacity-100': imageLoaded }"
          @load="handleImageLoad"
          @error="handleImageError"
        >
      </picture>

      <!-- Overlay for text readability -->
      <div class="hero-overlay absolute inset-0 bg-black/30" />
    </div>

    <!-- Hero Content -->
    <UContainer class="hero-content relative z-10">
      <div class="hero-inner">
        <!-- Main Heading with Animation -->
        <div
          class="hero-text-content"
          :class="{
            'animate-fade-in-up': showContent && !prefersReducedMotion,
            'opacity-0': !showContent && !prefersReducedMotion
          }"
        >
          <h1 class="hero-title">
            <span class="hero-title-main">{{ title }}</span>
            <span class="hero-title-sub">{{ subtitle }}</span>
          </h1>

          <p class="hero-description">
            {{ description }}
          </p>
        </div>

        <!-- Call-to-Action Buttons with Staggered Animation -->
        <div
          class="hero-actions"
          :class="{
            'animate-fade-in-up animation-delay-300': showButtons && !prefersReducedMotion,
            'opacity-0': !showButtons && !prefersReducedMotion
          }"
        >
          <UButton
            ref="primaryButton"
            :to="primaryCta.to"
            size="xl"
            color="primary"
            class="hero-button hero-button-primary"
            :icon="primaryCta.icon"
            @click="handleCTAClick('primary', $event)"
          >
            {{ primaryCta.text }}
          </UButton>

          <UButton
            ref="secondaryButton"
            :to="secondaryCta.to"
            size="xl"
            variant="outline"
            color="primary"
            class="hero-button hero-button-secondary !bg-white/10 !border-white/30 !text-white hover:!bg-white/20"
            :icon="secondaryCta.icon"
            @click="handleCTAClick('secondary', $event)"
          >
            {{ secondaryCta.text }}
          </UButton>
        </div>

        <!-- Trust Indicators with Delayed Animation -->
        <div
          class="hero-trust-indicators"
          :class="{
            'animate-fade-in-up animation-delay-600': showTrustIndicators && !prefersReducedMotion,
            'opacity-0': !showTrustIndicators && !prefersReducedMotion
          }"
        >
          <div class="trust-item">
            <UIcon
              name="i-lucide-star"
              class="trust-icon animate-pulse-slow"
            />
            <span class="trust-text">5-Star Rated</span>
          </div>
          <div class="trust-item">
            <UIcon
              name="i-lucide-shield-check"
              class="trust-icon animate-pulse-slow"
            />
            <span class="trust-text">Fully Insured</span>
          </div>
          <div class="trust-item">
            <UIcon
              name="i-lucide-clock"
              class="trust-icon animate-pulse-slow"
            />
            <span class="trust-text">20+ Years Experience</span>
          </div>
        </div>
      </div>
    </UContainer>

    <!-- Enhanced Loading Skeleton -->
    <LoadingSkeleton
      v-if="!imageLoaded && !imageError"
      variant="hero"
      class="hero-loading-skeleton absolute inset-0 z-20"
    />
  </section>
</template>

<script setup lang="ts">
interface CTAButton {
  text: string
  to: string
  icon: string
}

interface Props {
  title?: string
  subtitle?: string
  description?: string
  mobileImage?: string
  desktopImage?: string
  imageAlt?: string
  primaryCta?: CTAButton
  secondaryCta?: CTAButton
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Frank\'s Livery',
  subtitle: 'Paddlesports Adventures',
  description: 'Your go-to destination for kayak, canoe, and paddleboard rentals. Experience the beauty of local waterways with quality equipment and expert guidance.',
  mobileImage: '/hero-bg-mobile.jpg',
  desktopImage: '/hero-bg-desktop.jpg',
  imageAlt: 'Beautiful waterway with kayaks and canoes at Frank\'s Livery',
  primaryCta: () => ({
    text: 'Book Your Adventure',
    to: '/booking',
    icon: 'i-lucide-calendar'
  }),
  secondaryCta: () => ({
    text: 'View Equipment',
    to: '/rentals',
    icon: 'i-lucide-waves'
  })
})

// Animation state
const prefersReducedMotion = ref(false)

// Check for reduced motion preference
onMounted(() => {
  if (import.meta.client) {
    prefersReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }
})

// Reactive state for image loading
const imageLoaded = ref(false)
const imageError = ref(false)
const heroImage = ref<HTMLImageElement>()
const primaryButton = ref<HTMLElement>()
const secondaryButton = ref<HTMLElement>()

// Animation state
const showContent = ref(false)
const showButtons = ref(false)
const showTrustIndicators = ref(false)

// Handle image loading with animation sequence
const handleImageLoad = () => {
  imageLoaded.value = true

  // Start entrance animation sequence
  nextTick(() => {
    startContentAnimation()
  })
}

const handleImageError = () => {
  imageError.value = true
  imageLoaded.value = true // Show fallback

  // Still play animations even with fallback
  nextTick(() => {
    startContentAnimation()
  })
}

// Content animation sequence
const startContentAnimation = () => {
  if (prefersReducedMotion.value) {
    showContent.value = true
    showButtons.value = true
    showTrustIndicators.value = true
    return
  }

  // Staggered content appearance
  setTimeout(() => {
    showContent.value = true
  }, 200)

  setTimeout(() => {
    showButtons.value = true
  }, 600)

  setTimeout(() => {
    showTrustIndicators.value = true
  }, 1000)
}

// Enhanced CTA click handling with animation
const handleCTAClick = (type: 'primary' | 'secondary', _event: Event) => {
  // Track analytics
  trackCTAClick(type)

  // Add haptic feedback on supported devices
  if (import.meta.client && 'vibrate' in navigator) {
    navigator.vibrate(50)
  }
}

// Track CTA clicks for analytics
const trackCTAClick = (type: 'primary' | 'secondary') => {
  // Analytics tracking would go here
  console.log(`Hero CTA clicked: ${type}`)
}

// Initialize component
onMounted(() => {
  // Preload desktop image on larger screens
  if (import.meta.client && window.innerWidth >= 768) {
    const img = new Image()
    img.src = props.desktopImage
  }

  // If image is already cached, start animation immediately
  if (heroImage.value?.complete) {
    handleImageLoad()
  }
})
</script>

<style scoped>
.hero-section {
  min-height: 100vh;
  min-height: 100dvh; /* Dynamic viewport height for mobile */
  display: flex;
  align-items: center;
  position: relative;
}

/* Background Image Styling */
.hero-background {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.hero-bg-placeholder {
  transition: opacity 0.3s ease-in-out;
}

.hero-bg-picture {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.hero-bg-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  opacity: 0;
  transition: opacity 0.5s ease-in-out;
}

/* Content Layout */
.hero-content {
  width: 100%;
  padding: 2rem 1rem;
}

.hero-inner {
  max-width: 48rem;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

/* Typography */
.hero-title {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.hero-title-main {
  font-size: 2.5rem;
  font-weight: 800;
  line-height: 1.1;
  color: white;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.hero-title-sub {
  font-size: 1.875rem;
  font-weight: 600;
  color: #fbbf24; /* Amber for adventure theme */
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.hero-description {
  font-size: 1.125rem;
  line-height: 1.6;
  color: #f3f4f6;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  max-width: 42rem;
  margin: 0 auto;
}

/* Call-to-Action Buttons */
.hero-actions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
}

.hero-button {
  min-height: 3.5rem;
  padding: 0 2rem;
  font-weight: 600;
  border-radius: 0.75rem;
  transition: all 0.2s ease-in-out;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.hero-button:hover {
  transform: translateY(-1px);
  box-shadow: 0 8px 15px -3px rgba(0, 0, 0, 0.2);
}

.hero-button:active {
  transform: translateY(0);
}

.hero-button-primary {
  background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
}

.hero-button-secondary {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.3);
}

/* Trust Indicators */
.hero-trust-indicators {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 1rem;
}

.trust-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #f3f4f6;
  font-size: 0.875rem;
  font-weight: 500;
}

.trust-icon {
  width: 1rem;
  height: 1rem;
  color: #fbbf24;
}

.trust-text {
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

/* Loading Skeleton */
.hero-skeleton {
  background: linear-gradient(
    90deg,
    #e5e7eb 25%,
    #f3f4f6 50%,
    #e5e7eb 75%
  );
  background-size: 200% 100%;
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

/* Responsive Design */
@media (min-width: 640px) {
  .hero-content {
    padding: 3rem 1.5rem;
  }

  .hero-actions {
    flex-direction: row;
    justify-content: center;
  }

  .hero-button {
    min-width: 12rem;
  }
}

@media (min-width: 768px) {
  .hero-title-main {
    font-size: 3.5rem;
  }

  .hero-title-sub {
    font-size: 2.25rem;
  }

  .hero-description {
    font-size: 1.25rem;
  }

  .hero-inner {
    text-align: left;
    max-width: 56rem;
  }

  .hero-actions {
    justify-content: flex-start;
  }

  .hero-trust-indicators {
    justify-content: flex-start;
  }
}

@media (min-width: 1024px) {
  .hero-title-main {
    font-size: 4rem;
  }

  .hero-content {
    padding: 4rem 2rem;
  }
}

/* Touch Optimization */
@media (hover: none) and (pointer: coarse) {
  .hero-button {
    min-height: 3.75rem; /* 60px for better touch targets */
  }

  .hero-button:hover {
    transform: none; /* Disable hover effects on touch devices */
  }
}

/* Animation Classes */
.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out forwards;
}

.animation-delay-300 {
  animation-delay: 0.3s;
}

.animation-delay-600 {
  animation-delay: 0.6s;
}

.animate-pulse-slow {
  animation: pulseSlow 3s ease-in-out infinite;
}

/* Touch Feedback Classes */
.touch-active {
  transform: scale(0.98);
  transition: transform 0.1s ease-out;
}

.touch-feedback {
  background: rgba(255, 255, 255, 0.1) !important;
  transition: background 0.2s ease-out;
}

/* Loading Skeleton Positioning */
.hero-loading-skeleton {
  background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
}

/* Enhanced Button Interactions */
.hero-button {
  position: relative;
  overflow: hidden;
}

.hero-button::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: width 0.3s ease, height 0.3s ease;
}

.hero-button:active::before {
  width: 300px;
  height: 300px;
}

/* Hover Effects for Desktop */
@media (hover: hover) and (pointer: fine) {
  .hero-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 20px -5px rgba(0, 0, 0, 0.25);
  }

  .trust-item:hover .trust-icon {
    transform: scale(1.1);
    transition: transform 0.2s ease-out;
  }
}

/* Keyframe Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulseSlow {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

/* Focus States for Accessibility */
.hero-button:focus-visible {
  outline: 2px solid #fbbf24;
  outline-offset: 2px;
}

/* Reduced Motion Support */
@media (prefers-reduced-motion: reduce) {
  .hero-bg-image,
  .hero-bg-placeholder,
  .hero-button,
  .animate-fade-in-up,
  .animate-pulse-slow {
    animation: none !important;
    transition: none !important;
  }

  .hero-button:hover {
    transform: none;
  }

  .opacity-0 {
    opacity: 1 !important;
  }
}
</style>