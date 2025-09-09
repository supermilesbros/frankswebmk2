/**
 * Composable for handling offline functionality and PWA features
 */

export const useOffline = () => {
  const isOnline = ref(true)
  const isInstallable = ref(false)
  const deferredPrompt = ref<any>(null)

  // Track online/offline status
  const updateOnlineStatus = () => {
    isOnline.value = navigator.onLine
  }

  // Handle PWA installation
  const handleInstallPrompt = (event: Event) => {
    // Prevent the mini-infobar from appearing on mobile
    event.preventDefault()
    // Stash the event so it can be triggered later
    deferredPrompt.value = event
    isInstallable.value = true
  }

  // Install PWA
  const installPWA = async () => {
    if (!deferredPrompt.value) return false

    try {
      // Show the install prompt
      deferredPrompt.value.prompt()
      
      // Wait for the user to respond to the prompt
      const { outcome } = await deferredPrompt.value.userChoice
      
      if (outcome === 'accepted') {
        console.log('PWA installation accepted')
        isInstallable.value = false
        deferredPrompt.value = null
        return true
      } else {
        console.log('PWA installation dismissed')
        return false
      }
    } catch (error) {
      console.error('Error installing PWA:', error)
      return false
    }
  }

  // Check if app is running as PWA
  const isPWA = computed(() => {
    if (process.client) {
      return window.matchMedia('(display-mode: standalone)').matches ||
             (window.navigator as any).standalone === true
    }
    return false
  })

  // Store data for offline use
  const storeOfflineData = async (key: string, data: any) => {
    if (process.client && 'indexedDB' in window) {
      try {
        const db = await openDB()
        const transaction = db.transaction(['offline-data'], 'readwrite')
        const store = transaction.objectStore('offline-data')
        await store.put({ id: key, data, timestamp: Date.now() })
      } catch (error) {
        console.error('Failed to store offline data:', error)
        // Fallback to localStorage
        localStorage.setItem(`offline-${key}`, JSON.stringify({
          data,
          timestamp: Date.now()
        }))
      }
    }
  }

  // Retrieve offline data
  const getOfflineData = async (key: string) => {
    if (process.client) {
      try {
        if ('indexedDB' in window) {
          const db = await openDB()
          const transaction = db.transaction(['offline-data'], 'readonly')
          const store = transaction.objectStore('offline-data')
          const result = await store.get(key)
          return result?.data
        }
      } catch (error) {
        console.error('Failed to get offline data from IndexedDB:', error)
      }
      
      // Fallback to localStorage
      try {
        const stored = localStorage.getItem(`offline-${key}`)
        if (stored) {
          const parsed = JSON.parse(stored)
          return parsed.data
        }
      } catch (error) {
        console.error('Failed to get offline data from localStorage:', error)
      }
    }
    return null
  }

  // Open IndexedDB
  const openDB = (): Promise<IDBDatabase> => {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('franks-livery-offline', 1)
      
      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result)
      
      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result
        if (!db.objectStoreNames.contains('offline-data')) {
          db.createObjectStore('offline-data', { keyPath: 'id' })
        }
        if (!db.objectStoreNames.contains('pending-bookings')) {
          db.createObjectStore('pending-bookings', { keyPath: 'id' })
        }
      }
    })
  }

  // Queue booking for offline submission
  const queueOfflineBooking = async (bookingData: any) => {
    if (process.client) {
      try {
        const db = await openDB()
        const transaction = db.transaction(['pending-bookings'], 'readwrite')
        const store = transaction.objectStore('pending-bookings')
        
        const booking = {
          ...bookingData,
          id: `offline-${Date.now()}`,
          timestamp: Date.now(),
          status: 'pending-sync'
        }
        
        await store.add(booking)
        
        // Register for background sync if available
        if ('serviceWorker' in navigator && 'sync' in window.ServiceWorkerRegistration.prototype) {
          const registration = await navigator.serviceWorker.ready
          await registration.sync.register('booking-sync')
        }
        
        return booking.id
      } catch (error) {
        console.error('Failed to queue offline booking:', error)
        throw error
      }
    }
  }

  // Get pending bookings
  const getPendingBookings = async () => {
    if (process.client && 'indexedDB' in window) {
      try {
        const db = await openDB()
        const transaction = db.transaction(['pending-bookings'], 'readonly')
        const store = transaction.objectStore('pending-bookings')
        const request = store.getAll()
        
        return new Promise((resolve, reject) => {
          request.onsuccess = () => resolve(request.result)
          request.onerror = () => reject(request.error)
        })
      } catch (error) {
        console.error('Failed to get pending bookings:', error)
        return []
      }
    }
    return []
  }

  // Setup event listeners
  onMounted(() => {
    if (process.client) {
      // Update online status
      updateOnlineStatus()
      window.addEventListener('online', updateOnlineStatus)
      window.addEventListener('offline', updateOnlineStatus)
      
      // Listen for PWA install prompt
      window.addEventListener('beforeinstallprompt', handleInstallPrompt)
      
      // Listen for app installed event
      window.addEventListener('appinstalled', () => {
        console.log('PWA was installed')
        isInstallable.value = false
        deferredPrompt.value = null
      })
    }
  })

  onUnmounted(() => {
    if (process.client) {
      window.removeEventListener('online', updateOnlineStatus)
      window.removeEventListener('offline', updateOnlineStatus)
      window.removeEventListener('beforeinstallprompt', handleInstallPrompt)
    }
  })

  return {
    isOnline: readonly(isOnline),
    isInstallable: readonly(isInstallable),
    isPWA,
    installPWA,
    storeOfflineData,
    getOfflineData,
    queueOfflineBooking,
    getPendingBookings
  }
}