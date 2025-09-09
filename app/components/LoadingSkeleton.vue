<template>
  <div 
    class="loading-skeleton"
    :class="[
      `skeleton-${variant}`,
      { 'skeleton-animated': !prefersReducedMotion }
    ]"
    :style="skeletonStyles"
  >
    <!-- Hero Skeleton -->
    <template v-if="variant === 'hero'">
      <div class="skeleton-hero-content">
        <div class="skeleton-title" />
        <div class="skeleton-subtitle" />
        <div class="skeleton-description" />
        <div class="skeleton-buttons">
          <div class="skeleton-button skeleton-button-primary" />
          <div class="skeleton-button skeleton-button-secondary" />
        </div>
      </div>
    </template>

    <!-- Card Skeleton -->
    <template v-else-if="variant === 'card'">
      <div class="skeleton-card-header" />
      <div class="skeleton-card-content">
        <div class="skeleton-card-title" />
        <div class="skeleton-card-text" />
        <div class="skeleton-card-text short" />
      </div>
    </template>

    <!-- Text Skeleton -->
    <template v-else-if="variant === 'text'">
      <div class="skeleton-text-line" />
      <div class="skeleton-text-line" />
      <div class="skeleton-text-line short" />
    </template>

    <!-- Button Skeleton -->
    <template v-else-if="variant === 'button'">
      <div class="skeleton-button-shape" />
    </template>

    <!-- Custom Content Slot -->
    <template v-else>
      <slot />
    </template>
  </div>
</template>

<script setup lang="ts">
interface Props {
  variant?: 'hero' | 'card' | 'text' | 'button' | 'custom'
  width?: string
  height?: string
  rounded?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'custom',
  rounded: true
})

const { prefersReducedMotion, createShimmerAnimation } = useAnimations()

const skeletonStyles = computed(() => ({
  width: props.width || 'auto',
  height: props.height || 'auto',
  ...createShimmerAnimation()
}))
</script>

<style scoped>
.loading-skeleton {
  border-radius: 0.5rem;
  overflow: hidden;
}

.skeleton-animated {
  animation: shimmer 2s infinite;
}

/* Hero Skeleton */
.skeleton-hero-content {
  padding: 3rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  max-width: 48rem;
  margin: 0 auto;
}

.skeleton-title {
  width: 20rem;
  height: 3rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 0.5rem;
}

.skeleton-subtitle {
  width: 16rem;
  height: 2rem;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 0.5rem;
}

.skeleton-description {
  width: 100%;
  max-width: 32rem;
  height: 4rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 0.5rem;
}

.skeleton-buttons {
  display: flex;
  gap: 1rem;
  flex-direction: column;
}

.skeleton-button {
  width: 12rem;
  height: 3.5rem;
  border-radius: 0.75rem;
}

.skeleton-button-primary {
  background: rgba(14, 165, 233, 0.3);
}

.skeleton-button-secondary {
  background: rgba(255, 255, 255, 0.2);
  border: 2px solid rgba(255, 255, 255, 0.3);
}

/* Card Skeleton */
.skeleton-card-header {
  width: 100%;
  height: 12rem;
  background: #e5e7eb;
  margin-bottom: 1rem;
}

.skeleton-card-content {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.skeleton-card-title {
  width: 70%;
  height: 1.5rem;
  background: #d1d5db;
  border-radius: 0.25rem;
}

.skeleton-card-text {
  width: 100%;
  height: 1rem;
  background: #e5e7eb;
  border-radius: 0.25rem;
}

.skeleton-card-text.short {
  width: 60%;
}

/* Text Skeleton */
.skeleton-text-line {
  width: 100%;
  height: 1rem;
  background: #e5e7eb;
  border-radius: 0.25rem;
  margin-bottom: 0.5rem;
}

.skeleton-text-line.short {
  width: 75%;
}

/* Button Skeleton */
.skeleton-button-shape {
  width: 8rem;
  height: 2.5rem;
  background: #e5e7eb;
  border-radius: 0.5rem;
}

/* Responsive Design */
@media (min-width: 640px) {
  .skeleton-buttons {
    flex-direction: row;
  }
  
  .skeleton-hero-content {
    padding: 4rem 2rem;
    align-items: flex-start;
    text-align: left;
  }
}

/* Animation Keyframes */
@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .skeleton-animated {
    animation: none;
  }
}
</style>