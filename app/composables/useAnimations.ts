/**
 * Composable for managing micro-animations and visual feedback
 */
export const useAnimations = () => {
  // Check if user prefers reduced motion
  const prefersReducedMotion = ref(false)

  // Animation state management
  const animationStates = reactive({
    heroLoaded: false,
    elementsVisible: false,
    buttonsReady: false
  })

  // Initialize motion preference detection
  const initMotionPreference = () => {
    if (process.client) {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      prefersReducedMotion.value = mediaQuery.matches
      
      mediaQuery.addEventListener('change', (e) => {
        prefersReducedMotion.value = e.matches
      })
    }
  }

  // Staggered animation for multiple elements
  const staggerElements = (elements: HTMLElement[], delay = 100) => {
    if (prefersReducedMotion.value) return

    elements.forEach((element, index) => {
      setTimeout(() => {
        element.classList.add('animate-fade-in-up')
      }, index * delay)
    })
  }

  // Intersection Observer for scroll-triggered animations
  const observeElement = (element: HTMLElement, callback: () => void) => {
    if (!process.client) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            callback()
            observer.unobserve(element)
          }
        })
      },
      { threshold: 0.1 }
    )

    observer.observe(element)
  }

  // Button interaction animations
  const animateButtonPress = (element: HTMLElement) => {
    if (prefersReducedMotion.value) return

    element.style.transform = 'scale(0.95)'
    setTimeout(() => {
      element.style.transform = ''
    }, 150)
  }

  // Loading animation utilities
  const createPulseAnimation = () => ({
    animation: prefersReducedMotion.value ? 'none' : 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
  })

  const createShimmerAnimation = () => ({
    background: prefersReducedMotion.value 
      ? '#e5e7eb' 
      : 'linear-gradient(90deg, #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%)',
    backgroundSize: prefersReducedMotion.value ? 'auto' : '200% 100%',
    animation: prefersReducedMotion.value ? 'none' : 'shimmer 2s infinite'
  })

  // Hero entrance animation sequence
  const playHeroEntranceAnimation = () => {
    if (prefersReducedMotion.value) {
      animationStates.heroLoaded = true
      animationStates.elementsVisible = true
      animationStates.buttonsReady = true
      return
    }

    // Sequence the animations
    setTimeout(() => {
      animationStates.heroLoaded = true
    }, 300)

    setTimeout(() => {
      animationStates.elementsVisible = true
    }, 600)

    setTimeout(() => {
      animationStates.buttonsReady = true
    }, 900)
  }

  // Touch feedback for mobile devices
  const addTouchFeedback = (element: HTMLElement) => {
    if (!process.client) return

    let touchStartTime = 0

    element.addEventListener('touchstart', () => {
      touchStartTime = Date.now()
      element.classList.add('touch-active')
    })

    element.addEventListener('touchend', () => {
      const touchDuration = Date.now() - touchStartTime
      
      // Only show feedback for quick taps (not scrolls)
      if (touchDuration < 200) {
        element.classList.add('touch-feedback')
        setTimeout(() => {
          element.classList.remove('touch-feedback')
        }, 200)
      }
      
      element.classList.remove('touch-active')
    })

    element.addEventListener('touchcancel', () => {
      element.classList.remove('touch-active')
    })
  }

  // Initialize on mount
  onMounted(() => {
    initMotionPreference()
  })

  return {
    prefersReducedMotion: readonly(prefersReducedMotion),
    animationStates: readonly(animationStates),
    staggerElements,
    observeElement,
    animateButtonPress,
    createPulseAnimation,
    createShimmerAnimation,
    playHeroEntranceAnimation,
    addTouchFeedback
  }
}