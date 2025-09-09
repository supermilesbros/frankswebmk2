<template>
  <div class="mobile-first-homepage">
    <!-- Simplified Hero Section -->
    <section class="hero-section relative bg-gradient-to-br from-primary-600 to-blue-700 text-white py-20">
      <UContainer>
        <div class="text-center max-w-4xl mx-auto">
          <h1 class="text-4xl md:text-6xl font-bold mb-6">
            Frank's Livery
          </h1>
          <h2 class="text-xl md:text-2xl font-semibold mb-6 text-primary-100">
            Paddlesports Adventures
          </h2>
          <p class="text-lg md:text-xl mb-8 text-gray-100 max-w-2xl mx-auto">
            Your go-to destination for kayak, canoe, and paddleboard rentals. Experience the beauty of local waterways with quality equipment and expert guidance.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <UButton
              to="/booking"
              size="xl"
              color="primary"
              icon="i-lucide-calendar"
            >
              Book Your Adventure
            </UButton>
            <UButton
              to="/services"
              size="xl"
              variant="outline"
              color="neutral"
              icon="i-lucide-waves"
            >
              View Equipment
            </UButton>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Quick Services Section -->
    <section class="py-16 bg-gray-50">
      <UContainer>
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">
            Choose Your Adventure
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            From peaceful solo paddles to family adventures, we have the perfect
            equipment for every water enthusiast.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <UCard
            v-for="service in services"
            :key="service.name"
            class="hover:shadow-lg transition-shadow duration-300"
          >
            <template #header>
              <div class="flex items-center justify-center w-16 h-16 mx-auto bg-primary-100 rounded-full">
                <UIcon :name="service.icon" class="w-8 h-8 text-primary-600" />
              </div>
            </template>

            <div class="text-center space-y-4 p-6">
              <h3 class="text-xl font-semibold text-gray-900">
                {{ service.name }}
              </h3>
              <p class="text-gray-600">
                {{ service.description }}
              </p>
              <p class="text-lg font-bold text-primary-600">
                {{ service.price }}
              </p>

              <UButton
                :to="service.link"
                variant="outline"
                color="primary"
                class="w-full"
                size="sm"
              >
                Learn More
              </UButton>
            </div>
          </UCard>
        </div>
      </UContainer>
    </section>

    <!-- Location & Contact CTA -->
    <section class="py-16 bg-gray-50">
      <UContainer>
        <div class="text-center">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">
            Ready to Get on the Water?
          </h2>
          <p class="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Visit us at our waterfront location or call to check availability and make reservations.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <UButton
              to="/location"
              size="lg"
              color="primary"
              icon="i-lucide-map-pin"
            >
              Find Us
            </UButton>

            <UButton
              to="tel:+15551234567"
              size="lg"
              variant="outline"
              color="primary"
              icon="i-lucide-phone"
            >
              Call Now
            </UButton>
          </div>
        </div>
      </UContainer>
    </section>
  </div>
</template>

<script setup>
// SEO Meta
useSeoMeta({
  title: "Frank's Livery - Paddlesports Rentals",
  description: "Rent kayaks, canoes, and paddleboards at Frank's Livery. Quality equipment, expert guidance, and beautiful waterways await your next adventure."
})

// Service offerings data
const services = [
  {
    name: "Kayaks",
    description: "Single and tandem kayaks perfect for exploring calm waters and gentle rapids.",
    price: "From $25/day",
    icon: "i-lucide-waves",
    link: "/services"
  },
  {
    name: "Canoes",
    description: "Spacious canoes ideal for families and groups seeking a relaxing paddle.",
    price: "From $35/day",
    icon: "i-lucide-waves",
    link: "/services"
  },
  {
    name: "Paddleboards",
    description: "Stand-up paddleboards for a unique perspective on the water.",
    price: "From $30/day",
    icon: "i-lucide-waves",
    link: "/services"
  },
  {
    name: "Boats",
    description: "Motorboats for fishing trips and recreational cruising.",
    price: "From $75/day",
    icon: "i-lucide-ship",
    link: "/services"
  }
]
</script>

<style scoped>
.mobile-first-homepage {
  /* Ensure proper spacing for mobile navigation */
  padding-bottom: 5rem; /* pb-20 equivalent */
}

/* Remove bottom padding on medium screens and up */
@media (min-width: 768px) {
  .mobile-first-homepage {
    padding-bottom: 0;
  }
}

/* Custom mobile-optimized styles */
@media (max-width: 640px) {
  :deep(.mobile-button) {
    min-height: 48px;
    font-size: 1rem;
  }
}
</style>
