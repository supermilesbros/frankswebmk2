<template>
  <div>
    <!-- Page Header -->
    <UPageHeader
      title="Share Your Experience"
      description="Help us improve by sharing your feedback about your rental experience."
    >
      <template #headline>
        <UBadge
          color="yellow"
          variant="subtle"
          size="sm"
        >
          Customer Feedback
        </UBadge>
      </template>
    </UPageHeader>

    <!-- Main Content -->
    <UContainer class="py-8">
      <div class="max-w-4xl mx-auto">
        <!-- Introduction -->
        <div class="text-center mb-8">
          <div class="flex justify-center mb-4">
            <div class="flex text-3xl text-yellow-500">
              ★★★★★
            </div>
          </div>
          <h2 class="text-2xl font-semibold text-gray-900 mb-4">
            We Value Your Opinion
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Your feedback helps us maintain high standards and improve our services. 
            Whether you had an amazing experience or encountered issues, we want to hear from you.
          </p>
        </div>

        <!-- Feedback Form -->
        <div class="mb-12">
          <FeedbackForm />
        </div>

        <!-- Why Feedback Matters -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <UCard class="text-center">
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <UIcon
                name="i-lucide-trending-up"
                class="w-6 h-6 text-blue-600"
              />
            </div>
            <h3 class="font-semibold text-gray-900 mb-2">
              Continuous Improvement
            </h3>
            <p class="text-sm text-gray-600">
              Your feedback helps us identify areas for improvement and maintain our high service standards.
            </p>
          </UCard>

          <UCard class="text-center">
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <UIcon
                name="i-lucide-users"
                class="w-6 h-6 text-green-600"
              />
            </div>
            <h3 class="font-semibold text-gray-900 mb-2">
              Help Other Customers
            </h3>
            <p class="text-sm text-gray-600">
              Your reviews help future customers make informed decisions about their paddlesports adventures.
            </p>
          </UCard>

          <UCard class="text-center">
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <UIcon
                name="i-lucide-heart"
                class="w-6 h-6 text-purple-600"
              />
            </div>
            <h3 class="font-semibold text-gray-900 mb-2">
              Show Appreciation
            </h3>
            <p class="text-sm text-gray-600">
              Positive feedback motivates our team and helps us recognize outstanding service.
            </p>
          </UCard>
        </div>

        <!-- Recent Testimonials -->
        <div class="mb-12">
          <h3 class="text-xl font-semibold text-gray-900 mb-6 text-center">
            What Our Customers Say
          </h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <UCard
              v-for="testimonial in testimonials"
              :key="testimonial.id"
              class="relative"
            >
              <!-- Rating Stars -->
              <div class="flex items-center gap-2 mb-3">
                <div class="flex text-yellow-500">
                  <span
                    v-for="star in testimonial.rating"
                    :key="star"
                  >★</span>
                </div>
                <span class="text-sm text-gray-600">
                  {{ testimonial.rating }}/5
                </span>
              </div>

              <!-- Testimonial Text -->
              <blockquote class="text-gray-700 mb-4 italic">
                "{{ testimonial.text }}"
              </blockquote>

              <!-- Customer Info -->
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <span class="text-sm font-medium text-primary-700">
                    {{ testimonial.name.charAt(0) }}
                  </span>
                </div>
                <div>
                  <div class="font-medium text-gray-900 text-sm">
                    {{ testimonial.name }}
                  </div>
                  <div class="text-xs text-gray-500">
                    {{ testimonial.equipment }} • {{ testimonial.date }}
                  </div>
                </div>
              </div>
            </UCard>
          </div>
        </div>

        <!-- Alternative Contact Methods -->
        <UCard>
          <template #header>
            <h3 class="text-lg font-semibold">
              Other Ways to Share Feedback
            </h3>
          </template>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 class="font-medium text-gray-900 mb-3">
                Direct Contact
              </h4>
              <div class="space-y-3">
                <div class="flex items-center gap-3">
                  <UIcon
                    name="i-lucide-phone"
                    class="w-4 h-4 text-primary-600"
                  />
                  <div class="text-sm">
                    <div class="font-medium">
                      Call Us
                    </div>
                    <div class="text-gray-600">
                      (555) 123-4567
                    </div>
                  </div>
                </div>
                
                <div class="flex items-center gap-3">
                  <UIcon
                    name="i-lucide-mail"
                    class="w-4 h-4 text-primary-600"
                  />
                  <div class="text-sm">
                    <div class="font-medium">
                      Email Us
                    </div>
                    <div class="text-gray-600">
                      feedback@frankslivery.com
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 class="font-medium text-gray-900 mb-3">
                Online Reviews
              </h4>
              <div class="space-y-3">
                <div class="flex items-center gap-3">
                  <UIcon
                    name="i-lucide-star"
                    class="w-4 h-4 text-blue-600"
                  />
                  <div class="text-sm">
                    <div class="font-medium">
                      Google Reviews
                    </div>
                    <div class="text-gray-600">
                      Leave a public review on Google
                    </div>
                  </div>
                </div>
                
                <div class="flex items-center gap-3">
                  <UIcon
                    name="i-lucide-thumbs-up"
                    class="w-4 h-4 text-blue-600"
                  />
                  <div class="text-sm">
                    <div class="font-medium">
                      Facebook Reviews
                    </div>
                    <div class="text-gray-600">
                      Share your experience on Facebook
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </UCard>
      </div>
    </UContainer>
  </div>
</template>

<script setup lang="ts">
// Meta
definePageMeta({
  title: 'Customer Feedback - Frank\'s Livery',
  description: 'Share your experience and help us improve our paddlesports rental services.'
})

// Sample testimonials data
const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    rating: 5,
    text: 'Amazing experience! The staff was incredibly helpful and the kayaks were in perfect condition. Will definitely be back!',
    equipment: 'Tandem Kayak',
    date: 'March 2024'
  },
  {
    id: 2,
    name: 'Mike Chen',
    rating: 5,
    text: 'Great location and fair prices. The fishing kayak had everything I needed for a successful day on the water.',
    equipment: 'Fishing Kayak',
    date: 'February 2024'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    rating: 4,
    text: 'Wonderful family outing! The canoe was perfect for our group and the kids loved it. Very professional service.',
    equipment: 'Family Canoe',
    date: 'March 2024'
  },
  {
    id: 4,
    name: 'David Thompson',
    rating: 5,
    text: 'First time paddleboarding and the staff made sure I felt confident and safe. Equipment was top-notch!',
    equipment: 'Paddleboard',
    date: 'January 2024'
  },
  {
    id: 5,
    name: 'Lisa Park',
    rating: 5,
    text: 'Booked for our corporate team building event. Everything was organized perfectly and everyone had a blast!',
    equipment: 'Multiple Kayaks',
    date: 'February 2024'
  },
  {
    id: 6,
    name: 'Tom Wilson',
    rating: 4,
    text: 'Good value for money and convenient location. The pontoon boat was perfect for our family celebration.',
    equipment: 'Pontoon Boat',
    date: 'March 2024'
  }
]

// SEO
useSeoMeta({
  title: 'Customer Feedback - Frank\'s Livery',
  description: 'Share your paddlesports rental experience and help us improve our services. Read reviews from other customers.',
  ogTitle: 'Customer Feedback - Frank\'s Livery',
  ogDescription: 'Share your experience and read reviews from other customers.',
  ogType: 'website'
})
</script>