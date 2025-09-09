/**
 * Composable for PWA-specific functionality and utilities
 */

export const usePWA = () => {
  const isStandalone = ref(false)
  const isInstalled = ref(false)
  const canInstall = ref(false)
  const updateAvailable = ref(false)

  // Check if app is running in standalone mode
  const checkStandaloneMode = () => {
    if (process.client) {
      isStandalone.value = 
        window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as any).standalone === true ||
        document.referrer.includes('android-app://')
    }
  }

  // Check if app is installed
  const checkInstallStatus = () => {
    if (process.client) {
      // Check for various PWA installation indicators
      isInstalled.value = 
        isStandalone.value ||
        localStorage.getItem('pwa-installed') === 'true'
    }
  }

  // Handle PWA installation
  const handleInstall = async (deferredPrompt: any) => {
    if (!deferredPrompt) return false

    try {
      deferredPrompt.prompt()
      const { outcome } = await deferredPrompt.userChoice
      
      if (outcome === 'accepted') {
        localStorage.setItem('pwa-installed', 'true')
        isInstalled.value = true
        canInstall.value = false
        return true
      }
      return false
    } catch (error) {
      console.error('PWA installation failed:', error)
      return false
    }
  }

  // Add to home screen guidance for iOS
  const showIOSInstallGuide = () => {
    if (process.client) {
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
      const isInStandaloneMode = (window.navigator as any).standalone
      
      return isIOS && !isInStandaloneMode && !isInstalled.value
    }
    return false
  }

  // Get PWA display mode
  const getDisplayMode = () => {
    if (process.client) {
      if (window.matchMedia('(display-mode: standalone)').matches) {
        return 'standalone'
      }
      if (window.matchMedia('(display-mode: minimal-ui)').matches) {
        return 'minimal-ui'
      }
      if (window.matchMedia('(display-mode: fullscreen)').matches) {
        return 'fullscreen'
      }
      return 'browser'
    }
    return 'browser'
  }

  // Handle PWA shortcuts
  const handleShortcut = (shortcutName: string) => {
    const shortcuts = {
      'book': '/booking',
      'services': '/services',
      'contact': '/contact',
      'location': '/location'
    }

    const path = shortcuts[shortcutName as keyof typeof shortcuts]
    if (path) {
      navigateTo(path)
    }
  }

  // Check for app updates
  const checkForUpdates = async () => {
    if (process.client && 'serviceWorker' in navigator) {
      try {
        const registration = await navigator.serviceWorker.ready
        await registration.update()
        
        if (registration.waiting) {
          updateAvailable.value = true
        }
      } catch (error) {
        console.error('Error checking for updates:', error)
      }
    }
  }

  // Apply update
  const applyUpdate = async () => {
    if (process.client && 'serviceWorker' in navigator) {
      try {
        const registration = await navigator.serviceWorker.ready
        
        if (registration.waiting) {
          registration.waiting.postMessage({ type: 'SKIP_WAITING' })
          
          navigator.serviceWorker.addEventListener('controllerchange', () => {
            window.location.reload()
          })
        }
      } catch (error) {
        console.error('Error applying update:', error)
      }
    }
  }

  // Handle PWA-specific navigation
  const handlePWANavigation = (url: string) => {
    if (process.client && isStandalone.value) {
      // In PWA mode, use client-side navigation
      navigateTo(url)
    } else {
      // In browser mode, allow normal navigation
      window.location.href = url
    }
  }

  // Get safe area insets for PWA
  const getSafeAreaInsets = () => {
    if (process.client) {
      const style = getComputedStyle(document.documentElement)
      return {
        top: style.getPropertyValue('env(safe-area-inset-top)') || '0px',
        right: style.getPropertyValue('env(safe-area-inset-right)') || '0px',
        bottom: style.getPropertyValue('env(safe-area-inset-bottom)') || '0px',
        left: style.getPropertyValue('env(safe-area-inset-left)') || '0px'
      }
    }
    return { top: '0px', right: '0px', bottom: '0px', left: '0px' }
  }

  // Handle PWA theme color changes
  const updateThemeColor = (color: string) => {
    if (process.client) {
      const metaThemeColor = document.querySelector('meta[name="theme-color"]')
      if (metaThemeColor) {
        metaThemeColor.setAttribute('content', color)
      }
    }
  }

  // Handle PWA badge (for supported browsers)
  const setBadge = (count?: number) => {
    if (process.client && 'setAppBadge' in navigator) {
      try {
        if (count && count > 0) {
          (navigator as any).setAppBadge(count)
        } else {
          (navigator as any).clearAppBadge()
        }
      } catch (error) {
        console.error('Error setting app badge:', error)
      }
    }
  }

  // Clear PWA badge
  const clearBadge = () => {
    setBadge(0)
  }

  // Initialize PWA features
  onMounted(() => {
    if (process.client) {
      checkStandaloneMode()
      checkInstallStatus()
      
      // Listen for display mode changes
      window.matchMedia('(display-mode: standalone)').addEventListener('change', checkStandaloneMode)
      
      // Listen for app installed event
      window.addEventListener('appinstalled', () => {
        localStorage.setItem('pwa-installed', 'true')
        isInstalled.value = true
        canInstall.value = false
      })

      // Listen for beforeinstallprompt
      window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault()
        canInstall.value = true
      })

      // Check for updates periodically
      checkForUpdates()
      const updateInterval = setInterval(checkForUpdates, 30 * 60 * 1000) // Every 30 minutes

      onUnmounted(() => {
        clearInterval(updateInterval)
      })
    }
  })

  return {
    // State
    isStandalone: readonly(isStandalone),
    isInstalled: readonly(isInstalled),
    canInstall: readonly(canInstall),
    updateAvailable: readonly(updateAvailable),

    // Methods
    handleInstall,
    showIOSInstallGuide,
    getDisplayMode,
    handleShortcut,
    checkForUpdates,
    applyUpdate,
    handlePWANavigation,
    getSafeAreaInsets,
    updateThemeColor,
    setBadge,
    clearBadge
  }
}