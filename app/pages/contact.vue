<template>
  <div>
    <UContainer class="py-8">
      <!-- Page Header -->
      <div class="text-center mb-8">
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Contact Us
        </h1>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Get in touch with Frank's Livery for reservations, questions, or assistance. 
          We're here to help make your paddlesports experience unforgettable.
        </p>
      </div>

      <!-- Main Contact Information -->
      <div class="mb-8">
        <ContactInfo />
      </div>

      <!-- Contact Form Section -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <InquiryForm
          title="Send Us a Message"
          description="Have a question or special request? Fill out the form below and we'll get back to you soon."
          @submit="handleInquirySubmit"
          @success="handleInquirySuccess"
        />
      </div>

      <!-- Quick Contact Actions -->
      <div class="grid md:grid-cols-3 gap-6">
        <div class="bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl p-6 text-center">
          <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <UIcon name="i-lucide-phone" class="w-6 h-6 text-primary-600" />
          </div>
          <h3 class="font-semibold text-gray-900 mb-2">Call Now</h3>
          <p class="text-sm text-gray-600 mb-4">
            Speak directly with our team for immediate assistance
          </p>
          <UButton
            block
            color="primary"
            @click="callPhone(contactInfo.phone)"
          >
            {{ contactInfo.phone }}
          </UButton>
        </div>

        <div class="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 text-center">
          <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <UIcon name="i-lucide-calendar" class="w-6 h-6 text-green-600" />
          </div>
          <h3 class="font-semibold text-gray-900 mb-2">Book Online</h3>
          <p class="text-sm text-gray-600 mb-4">
            Reserve your equipment and plan your adventure
          </p>
          <UButton
            block
            color="primary"
            class="!bg-green-600 hover:!bg-green-700 !border-green-600"
            @click="navigateTo('/booking')"
          >
            Make Reservation
          </UButton>
        </div>

        <div class="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 text-center">
          <div class="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <UIcon name="i-lucide-map-pin" class="w-6 h-6 text-amber-600" />
          </div>
          <h3 class="font-semibold text-gray-900 mb-2">Visit Us</h3>
          <p class="text-sm text-gray-600 mb-4">
            Come see our equipment and get expert advice
          </p>
          <UButton
            block
            color="primary"
            class="!bg-amber-600 hover:!bg-amber-700 !border-amber-600"
            @click="openDirections"
          >
            Get Directions
          </UButton>
        </div>
      </div>
    </UContainer>
  </div>
</template>

<script setup lang="ts">
// SEO Meta
useSeoMeta({
  title: 'Contact Frank\'s Livery - Get in Touch',
  description: 'Contact Frank\'s Livery for paddlesports rentals, reservations, and questions. Call, email, or visit us for expert advice and assistance.',
  ogTitle: 'Contact Frank\'s Livery - Get in Touch',
  ogDescription: 'Contact Frank\'s Livery for paddlesports rentals, reservations, and questions.',
  ogType: 'website'
})

// Composables
const { contactInfo, callPhone, openDirections } = useContact()
const { submitInquiry } = useInquiry()
const toast = useToast()

// Methods
const handleInquirySubmit = async (data: unknown) => {
  try {
    const response = await submitInquiry(data)
    
    if (response.status === 'sent') {
      // Success is handled by the InquiryForm component
      console.log('Inquiry submitted successfully:', response.id)
    } else {
      throw new Error(response.message)
    }
  } catch (error) {
    toast.add({
      title: 'Send Failed',
      description: 'There was an error sending your message. Please try again or call us directly.',
      color: 'red',
      timeout: 5000
    })
  }
}

const handleInquirySuccess = () => {
  // Additional actions after successful inquiry submission
  console.log('Inquiry form submitted successfully')
}
</script>