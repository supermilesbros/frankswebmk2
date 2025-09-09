/**
 * Service Worker for Frank's Livery PWA
 * Provides offline functionality and caching strategies
 */

import { precacheAndRoute, cleanupOutdatedCaches } from 'workbox-precaching'
import { registerRoute } from 'workbox-routing'
import { StaleWhileRevalidate, CacheFirst, NetworkFirst } from 'workbox-strategies'
import { CacheableResponsePlugin } from 'workbox-cacheable-response'
import { ExpirationPlugin } from 'workbox-expiration'

declare let self: ServiceWorkerGlobalScope

// Precache all static assets
precacheAndRoute(self.__WB_MANIFEST)

// Clean up old caches
cleanupOutdatedCaches()

// Cache strategy for static assets (images, fonts, etc.)
registerRoute(
  ({ request }) => 
    request.destination === 'image' ||
    request.destination === 'font' ||
    request.destination === 'style',
  new CacheFirst({
    cacheName: 'static-assets',
    plugins: [
      new CacheableResponsePlugin({
        statuses: [0, 200]
      }),
      new ExpirationPlugin({
        maxEntries: 100,
        maxAgeSeconds: 30 * 24 * 60 * 60 // 30 days
      })
    ]
  })
)

// Cache strategy for API calls (network first for fresh data)
registerRoute(
  ({ url }) => url.pathname.startsWith('/api/'),
  new NetworkFirst({
    cacheName: 'api-cache',
    plugins: [
      new CacheableResponsePlugin({
        statuses: [0, 200]
      }),
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 24 * 60 * 60 // 1 day
      })
    ]
  })
)

// Cache strategy for pages (stale while revalidate for good UX)
registerRoute(
  ({ request }) => request.mode === 'navigate',
  new StaleWhileRevalidate({
    cacheName: 'pages-cache',
    plugins: [
      new CacheableResponsePlugin({
        statuses: [0, 200]
      })
    ]
  })
)

// Cache strategy for external resources (maps, analytics, etc.)
registerRoute(
  ({ url }) => 
    url.origin === 'https://maps.googleapis.com' ||
    url.origin === 'https://fonts.googleapis.com' ||
    url.origin === 'https://fonts.gstatic.com',
  new StaleWhileRevalidate({
    cacheName: 'external-resources',
    plugins: [
      new CacheableResponsePlugin({
        statuses: [0, 200]
      }),
      new ExpirationPlugin({
        maxEntries: 30,
        maxAgeSeconds: 7 * 24 * 60 * 60 // 7 days
      })
    ]
  })
)

// Handle offline fallback
const OFFLINE_PAGE = '/offline'
const FALLBACK_IMAGE = '/icon-192x192.png'

// Cache the offline page during install
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('offline-cache').then((cache) => {
      return cache.addAll([OFFLINE_PAGE, FALLBACK_IMAGE])
    })
  )
})

// Serve offline page when network fails
self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() => {
        return caches.match(OFFLINE_PAGE)
      })
    )
  }
})

// Background sync for booking requests
self.addEventListener('sync', (event) => {
  if (event.tag === 'booking-sync') {
    event.waitUntil(syncBookingRequests())
  }
})

// Handle booking sync when back online
async function syncBookingRequests() {
  try {
    // Get pending booking requests from IndexedDB
    const pendingBookings = await getPendingBookings()
    
    for (const booking of pendingBookings) {
      try {
        const response = await fetch('/api/bookings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(booking)
        })
        
        if (response.ok) {
          await removePendingBooking(booking.id)
          // Notify user of successful sync
          self.registration.showNotification('Booking Confirmed', {
            body: 'Your booking request has been submitted successfully!',
            icon: '/icon-192x192.png',
            badge: '/icon-192x192.png'
          })
        }
      } catch (error) {
        console.error('Failed to sync booking:', error)
      }
    }
  } catch (error) {
    console.error('Background sync failed:', error)
  }
}

// IndexedDB helpers for offline booking storage
async function getPendingBookings() {
  // Implementation would use IndexedDB to retrieve pending bookings
  return []
}

async function removePendingBooking(id: string) {
  // Implementation would remove the booking from IndexedDB
}

// Push notification handling
self.addEventListener('push', (event) => {
  if (event.data) {
    const data = event.data.json()
    
    const options = {
      body: data.body,
      icon: '/icon-192x192.png',
      badge: '/icon-192x192.png',
      vibrate: [200, 100, 200],
      data: data.data,
      actions: data.actions || []
    }
    
    event.waitUntil(
      self.registration.showNotification(data.title, options)
    )
  }
})

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  
  if (event.action === 'view-booking') {
    event.waitUntil(
      clients.openWindow('/bookings/' + event.notification.data.bookingId)
    )
  } else {
    event.waitUntil(
      clients.openWindow('/')
    )
  }
})

// Handle messages from the main thread
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting()
  }
})

// Notify clients when a new service worker is ready
self.addEventListener('activate', (event) => {
  event.waitUntil(
    clients.claim().then(() => {
      // Notify all clients that the new service worker is active
      return clients.matchAll().then((clients) => {
        clients.forEach((client) => {
          client.postMessage({
            type: 'SW_ACTIVATED',
            message: 'Service worker updated successfully!'
          })
        })
      })
    })
  )
})