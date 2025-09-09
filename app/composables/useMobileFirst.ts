/**
 * Mobile-first utilities composable
 * Provides reactive viewport detection and mobile-optimized utilities
 */
export const useMobileFirst = () => {
  // Reactive viewport detection
  const viewport = reactive({
    width: 0,
    height: 0,
    isMobile: false,
    isTablet: false,
    isDesktop: false
  })

  // Breakpoint definitions (mobile-first)
  const breakpoints = {
    xs: 475,
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536
  }

  // Update viewport information
  const updateViewport = () => {
    if (process.client) {
      viewport.width = window.innerWidth
      viewport.height = window.innerHeight
      viewport.isMobile = viewport.width < breakpoints.md
      viewport.isTablet = viewport.width >= breakpoints.md && viewport.width < breakpoints.lg
      viewport.isDesktop = viewport.width >= breakpoints.lg
    }
  }

  // Touch detection
  const isTouchDevice = computed(() => {
    if (process.client) {
      return 'ontouchstart' in window || navigator.maxTouchPoints > 0
    }
    return false
  })

  // PWA detection
  const isPWA = computed(() => {
    if (process.client) {
      return window.matchMedia('(display-mode: standalone)').matches ||
             (window.navigator as any).standalone === true
    }
    return false
  })

  // Network information (if available)
  const networkInfo = computed(() => {
    if (process.client && 'connection' in navigator) {
      const connection = (navigator as any).connection
      return {
        effectiveType: connection?.effectiveType || 'unknown',
        downlink: connection?.downlink || 0,
        rtt: connection?.rtt || 0,
        saveData: connection?.saveData || false
      }
    }
    return null
  })

  // Mobile-optimized image loading
  const getMobileOptimizedImageSrc = (baseSrc: string, options: {
    width?: number
    quality?: number
    format?: 'webp' | 'jpg' | 'png'
  } = {}) => {
    const { width = viewport.width, quality = 80, format = 'webp' } = options
    
    // In a real implementation, this would integrate with an image optimization service
    // For now, return the base source with query parameters
    const params = new URLSearchParams({
      w: width.toString(),
      q: quality.toString(),
      f: format
    })
    
    return `${baseSrc}?${params.toString()}`
  }

  // Touch-optimized event handlers
  const createTouchHandler = (callback: () => void) => {
    let touchStartTime = 0
    
    return {
      onTouchStart: () => {
        touchStartTime = Date.now()
      },
      onTouchEnd: (event: TouchEvent) => {
        const touchDuration = Date.now() - touchStartTime
        // Prevent accidental taps (too quick) and long presses
        if (touchDuration > 50 && touchDuration < 500) {
          event.preventDefault()
          callback()
        }
      },
      onClick: (event: MouseEvent) => {
        // Only handle click if not a touch device
        if (!isTouchDevice.value) {
          callback()
        }
      }
    }
  }

  // Responsive text sizing
  const getResponsiveTextClass = (size: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl') => {
    const sizeMap = {
      xs: 'text-xs sm:text-sm',
      sm: 'text-sm sm:text-base',
      base: 'text-base sm:text-lg',
      lg: 'text-lg sm:text-xl',
      xl: 'text-xl sm:text-2xl',
      '2xl': 'text-2xl sm:text-3xl',
      '3xl': 'text-3xl sm:text-4xl'
    }
    return sizeMap[size] || sizeMap.base
  }

  // Initialize viewport tracking
  onMounted(() => {
    updateViewport()
    window.addEventListener('resize', updateViewport)
    window.addEventListener('orientationchange', updateViewport)
  })

  onUnmounted(() => {
    if (process.client) {
      window.removeEventListener('resize', updateViewport)
      window.removeEventListener('orientationchange', updateViewport)
    }
  })

  return {
    viewport: readonly(viewport),
    breakpoints,
    isTouchDevice,
    isPWA,
    networkInfo,
    getMobileOptimizedImageSrc,
    createTouchHandler,
    getResponsiveTextClass,
    
    // Utility functions
    isBreakpoint: (bp: keyof typeof breakpoints) => viewport.width >= breakpoints[bp],
    isBelowBreakpoint: (bp: keyof typeof breakpoints) => viewport.width < breakpoints[bp]
  }
}

// Type definitions
export interface MobileFirstOptions {
  touchOptimized?: boolean
  lazyLoad?: boolean
  progressiveEnhancement?: boolean
}

export interface NetworkConnection {
  effectiveType: '2g' | '3g' | '4g' | 'slow-2g' | 'unknown'
  downlink: number
  rtt: number
  saveData: boolean
}