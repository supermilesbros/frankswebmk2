<template>
  <div>
    <UContainer class="py-8">
      <!-- Page Header -->
      <div class="text-center mb-8">
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Find Us & Launch Points
        </h1>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Discover Frank's Livery location and the best launch points for your paddlesports adventure. 
          Get directions, contact information, and explore popular spots on the water.
        </p>
      </div>

      <!-- Interactive Map Section -->
      <div class="mb-12">
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div class="mb-6">
            <h2 class="text-2xl font-semibold text-gray-900 mb-2">
              Interactive Map
            </h2>
            <p class="text-gray-600">
              Explore our location and nearby launch points. Click on markers for more information and quick actions.
            </p>
          </div>
          
          <InteractiveMap />
        </div>
      </div>

      <!-- Quick Info Grid -->
      <div class="grid md:grid-cols-2 gap-8 mb-12">
        <!-- Main Location Info -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div class="flex items-start space-x-4">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <UIcon name="i-lucide-map-pin" class="w-6 h-6 text-primary-600" />
              </div>
            </div>
            <div class="flex-1">
              <h3 class="text-xl font-semibold text-gray-900 mb-2">
                Frank's Livery Location
              </h3>
              <div class="space-y-2 text-gray-600">
                <p>123 River Road</p>
                <p>Watertown, MA 02472</p>
                <div class="flex items-center space-x-4 pt-2">
                  <UButton
                    size="sm"
                    icon="i-lucide-navigation"
                    @click="getDirectionsToLivery"
                  >
                    Get Directions
                  </UButton>
                  <UButton
                    size="sm"
                    variant="outline"
                    icon="i-lucide-phone"
                    @click="callLivery"
                  >
                    (555) 123-4567
                  </UButton>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- GPS Integration -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div class="flex items-start space-x-4">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <UIcon name="i-lucide-navigation-2" class="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div class="flex-1">
              <h3 class="text-xl font-semibold text-gray-900 mb-2">
                GPS Navigation
              </h3>
              <p class="text-gray-600 mb-4">
                Use your device's GPS to navigate directly to our location or any launch point.
              </p>
              <div class="space-y-2">
                <UButton
                  size="sm"
                  variant="outline"
                  icon="i-lucide-smartphone"
                  @click="shareLocation"
                >
                  Share Location
                </UButton>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Launch Points Info -->
      <div class="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-8">
        <div class="text-center mb-8">
          <h2 class="text-2xl font-semibold text-gray-900 mb-4">
            Popular Launch Points
          </h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            We've marked the best launch points and popular spots for different skill levels. 
            Each location offers unique experiences and varying difficulty levels.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <div class="bg-white rounded-lg p-6 shadow-sm">
            <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <UIcon name="i-lucide-anchor" class="w-5 h-5 text-green-600" />
            </div>
            <h3 class="font-semibold text-gray-900 mb-2">Charles River Launch</h3>
            <p class="text-sm text-gray-600 mb-3">
              Perfect for beginners with easy water access and calm conditions.
            </p>
            <UBadge color="primary" variant="soft" size="xs" class="!bg-green-100 !text-green-800 !border-green-200">
              Beginner Friendly
            </UBadge>
          </div>

          <div class="bg-white rounded-lg p-6 shadow-sm">
            <div class="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
              <UIcon name="i-lucide-camera" class="w-5 h-5 text-amber-600" />
            </div>
            <h3 class="font-semibold text-gray-900 mb-2">Watertown Dam Area</h3>
            <p class="text-sm text-gray-600 mb-3">
              Scenic location popular for photography and fishing activities.
            </p>
            <UBadge color="primary" variant="soft" size="xs" class="!bg-amber-100 !text-amber-800 !border-amber-200">
              Scenic Spot
            </UBadge>
          </div>

          <div class="bg-white rounded-lg p-6 shadow-sm">
            <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <UIcon name="i-lucide-car" class="w-5 h-5 text-blue-600" />
            </div>
            <h3 class="font-semibold text-gray-900 mb-2">Arsenal Park Launch</h3>
            <p class="text-sm text-gray-600 mb-3">
              Protected launch area with convenient parking and facilities.
            </p>
            <UBadge color="primary" variant="soft" size="xs" class="!bg-blue-100 !text-blue-800 !border-blue-200">
              Parking Available
            </UBadge>
          </div>
        </div>
      </div>
    </UContainer>
  </div>
</template>

<script setup lang="ts">
const { liveryLocation, getDirections, callLocation } = useMap()

// SEO Meta
useSeoMeta({
  title: 'Location & Directions - Frank\'s Livery',
  description: 'Find Frank\'s Livery location, get directions, and discover the best launch points for your paddlesports adventure. Interactive map with GPS navigation.',
  ogTitle: 'Location & Directions - Frank\'s Livery',
  ogDescription: 'Find Frank\'s Livery location, get directions, and discover the best launch points for your paddlesports adventure.',
  ogType: 'website'
})

const getDirectionsToLivery = () => {
  getDirections(liveryLocation)
}

const callLivery = () => {
  if (liveryLocation.phone) {
    callLocation(liveryLocation.phone)
  }
}

const shareLocation = async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Frank\'s Livery Location',
        text: 'Check out Frank\'s Livery for paddlesports rentals!',
        url: `https://www.google.com/maps/search/?api=1&query=${liveryLocation.lat},${liveryLocation.lng}`
      })
    } catch (error) {
      console.log('Error sharing:', error)
    }
  } else {
    // Fallback: copy to clipboard
    const url = `https://www.google.com/maps/search/?api=1&query=${liveryLocation.lat},${liveryLocation.lng}`
    await navigator.clipboard.writeText(url)
    // You could show a toast notification here
  }
}
</script>