<template>
  <UCard>
    <template #header>
      <div class="flex items-center gap-3">
        <UIcon
          name="i-lucide-star"
          class="w-5 h-5 text-yellow-500"
        />
        <h3 class="text-lg font-semibold">
          Share Your Experience
        </h3>
      </div>
    </template>

    <div class="space-y-6">
      <p class="text-gray-600">
        We'd love to hear about your experience with Frank's Livery. Your feedback helps us improve our services.
      </p>

      <UForm
        :schema="feedbackSchema"
        :state="formData"
        class="space-y-6"
        @submit="handleSubmit"
      >
        <!-- Rating -->
        <UFormGroup
          label="Overall Rating"
          name="rating"
          required
        >
          <div class="flex items-center gap-2">
            <button
              v-for="star in 5"
              :key="star"
              type="button"
              class="text-2xl transition-colors hover:text-yellow-400"
              :class="star <= formData.rating ? 'text-yellow-500' : 'text-gray-300'"
              @click="formData.rating = star"
            >
              ★
            </button>
            <span class="ml-2 text-sm text-gray-600">
              {{ getRatingLabel(formData.rating) }}
            </span>
          </div>
        </UFormGroup>

        <!-- Customer Info -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <UFormGroup
            label="Your Name"
            name="name"
            required
          >
            <UInput
              v-model="formData.name"
              placeholder="Enter your name"
            />
          </UFormGroup>

          <UFormGroup
            label="Email Address"
            name="email"
            required
          >
            <UInput
              v-model="formData.email"
              type="email"
              placeholder="your@email.com"
            />
          </UFormGroup>
        </div>

        <!-- Rental Details -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <UFormGroup
            label="Equipment Rented"
            name="equipment"
          >
            <USelect
              v-model="formData.equipment"
              :options="equipmentOptions"
              placeholder="Select equipment..."
            />
          </UFormGroup>

          <UFormGroup
            label="Rental Date"
            name="rentalDate"
          >
            <UInput
              v-model="formData.rentalDate"
              type="date"
              :max="maxDate"
            />
          </UFormGroup>
        </div>

        <!-- Specific Ratings -->
        <div class="space-y-4">
          <h4 class="font-medium text-gray-900">
            Rate Specific Aspects
          </h4>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              v-for="aspect in ratingAspects"
              :key="aspect.key"
              class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <span class="text-sm font-medium text-gray-700">
                {{ aspect.label }}
              </span>
              <div class="flex items-center gap-1">
                <button
                  v-for="star in 5"
                  :key="star"
                  type="button"
                  class="text-lg transition-colors hover:text-yellow-400"
                  :class="star <= formData.aspectRatings[aspect.key] ? 'text-yellow-500' : 'text-gray-300'"
                  @click="formData.aspectRatings[aspect.key] = star"
                >
                  ★
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Feedback Categories -->
        <UFormGroup
          label="What did you like most?"
          name="positives"
        >
          <div class="grid grid-cols-2 md:grid-cols-3 gap-2">
            <label
              v-for="positive in positiveOptions"
              :key="positive.value"
              class="flex items-center gap-2 p-2 rounded border cursor-pointer hover:bg-gray-50"
              :class="formData.positives.includes(positive.value) ? 'bg-green-50 border-green-200' : 'border-gray-200'"
            >
              <input
                v-model="formData.positives"
                type="checkbox"
                :value="positive.value"
                class="rounded"
              >
              <span class="text-sm">{{ positive.label }}</span>
            </label>
          </div>
        </UFormGroup>

        <!-- Written Feedback -->
        <UFormGroup
          label="Tell us about your experience"
          name="comments"
          required
        >
          <UTextarea
            v-model="formData.comments"
            placeholder="Share details about your experience, what went well, and any suggestions for improvement..."
            :rows="4"
          />
        </UFormGroup>

        <!-- Improvement Suggestions -->
        <UFormGroup
          label="How can we improve? (Optional)"
          name="suggestions"
        >
          <UTextarea
            v-model="formData.suggestions"
            placeholder="Any suggestions for how we can make your next experience even better..."
            :rows="3"
          />
        </UFormGroup>

        <!-- Recommendation -->
        <UFormGroup
          label="Would you recommend Frank's Livery to others?"
          name="wouldRecommend"
          required
        >
          <div class="flex gap-4">
            <URadio
              v-model="formData.wouldRecommend"
              value="yes"
              label="Yes, definitely"
            />
            <URadio
              v-model="formData.wouldRecommend"
              value="maybe"
              label="Maybe"
            />
            <URadio
              v-model="formData.wouldRecommend"
              value="no"
              label="No"
            />
          </div>
        </UFormGroup>

        <!-- Permission for testimonial -->
        <div class="flex items-start gap-3">
          <UCheckbox
            v-model="formData.allowTestimonial"
            name="allowTestimonial"
          />
          <div class="text-sm">
            <label
              for="allowTestimonial"
              class="font-medium text-gray-900 cursor-pointer"
            >
              Permission to use as testimonial
            </label>
            <p class="text-gray-600 mt-1">
              We may use your feedback (with your name) on our website and marketing materials
            </p>
          </div>
        </div>

        <!-- Submit Button -->
        <UButton
          type="submit"
          color="primary"
          size="lg"
          block
          :loading="loading"
        >
          <UIcon
            name="i-lucide-send"
            class="w-4 h-4 mr-2"
          />
          {{ loading ? 'Submitting...' : 'Submit Feedback' }}
        </UButton>
      </UForm>

      <!-- Success Message -->
      <div
        v-if="showSuccess"
        class="p-4 bg-green-50 border border-green-200 rounded-lg"
      >
        <div class="flex items-start gap-3">
          <UIcon
            name="i-lucide-check-circle"
            class="w-5 h-5 text-green-600 mt-0.5"
          />
          <div class="flex-1">
            <h4 class="font-medium text-green-900 mb-1">
              Thank you for your feedback!
            </h4>
            <p class="text-sm text-green-800">
              Your review helps us improve our services and helps other customers make informed decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  </UCard>
</template>

<script setup lang="ts">
import { z } from 'zod'

// Composables
const { submitInquiry } = useInquiry()
const toast = useToast()

// Form schema
const feedbackSchema = z.object({
  rating: z.number().min(1, 'Please provide a rating').max(5),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  equipment: z.string().optional(),
  rentalDate: z.string().optional(),
  comments: z.string().min(10, 'Please provide detailed feedback'),
  suggestions: z.string().optional(),
  wouldRecommend: z.string().min(1, 'Please let us know if you would recommend us'),
  allowTestimonial: z.boolean().optional()
})

// Reactive data
const loading = ref(false)
const showSuccess = ref(false)

const formData = ref({
  rating: 0,
  name: '',
  email: '',
  equipment: '',
  rentalDate: '',
  aspectRatings: {
    equipment: 0,
    staff: 0,
    location: 0,
    value: 0,
    cleanliness: 0
  },
  positives: [] as string[],
  comments: '',
  suggestions: '',
  wouldRecommend: '',
  allowTestimonial: false
})

// Options
const equipmentOptions = [
  { label: 'Kayak - Single', value: 'kayak-single' },
  { label: 'Kayak - Tandem', value: 'kayak-tandem' },
  { label: 'Kayak - Fishing', value: 'kayak-fishing' },
  { label: 'Canoe - Family', value: 'canoe-family' },
  { label: 'Canoe - Expedition', value: 'canoe-expedition' },
  { label: 'Paddleboard - All-Around', value: 'sup-allround' },
  { label: 'Paddleboard - Yoga', value: 'sup-yoga' },
  { label: 'Boat - Fishing', value: 'boat-fishing' },
  { label: 'Boat - Pontoon', value: 'boat-pontoon' },
  { label: 'Multiple Items', value: 'multiple' }
]

const ratingAspects = [
  { key: 'equipment', label: 'Equipment Quality' },
  { key: 'staff', label: 'Staff Service' },
  { key: 'location', label: 'Location/Facility' },
  { key: 'value', label: 'Value for Money' },
  { key: 'cleanliness', label: 'Cleanliness' }
]

const positiveOptions = [
  { label: 'Friendly Staff', value: 'staff' },
  { label: 'Clean Equipment', value: 'cleanliness' },
  { label: 'Great Location', value: 'location' },
  { label: 'Fair Pricing', value: 'pricing' },
  { label: 'Easy Booking', value: 'booking' },
  { label: 'Good Instructions', value: 'instructions' },
  { label: 'Flexible Service', value: 'flexibility' },
  { label: 'Safety Focus', value: 'safety' }
]

// Computed
const maxDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

// Methods
const getRatingLabel = (rating: number): string => {
  const labels = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent']
  return labels[rating] || ''
}

const handleSubmit = async () => {
  loading.value = true
  showSuccess.value = false

  try {
    // Prepare feedback data as an inquiry
    const feedbackMessage = generateFeedbackMessage()
    
    const inquiryData = {
      name: formData.value.name,
      email: formData.value.email,
      phone: '',
      subject: 'feedback',
      message: feedbackMessage,
      preferredContact: 'email'
    }

    const response = await submitInquiry(inquiryData)

    if (response.status === 'sent') {
      showSuccess.value = true
      
      toast.add({
        title: 'Feedback Submitted!',
        description: 'Thank you for taking the time to share your experience.',
        color: 'green',
        timeout: 5000
      })

      // Reset form after delay
      setTimeout(() => {
        resetForm()
        showSuccess.value = false
      }, 5000)
    } else {
      throw new Error(response.message)
    }
  } catch (error) {
    toast.add({
      title: 'Submission Failed',
      description: 'There was an error submitting your feedback. Please try again.',
      color: 'red',
      timeout: 5000
    })
  } finally {
    loading.value = false
  }
}

const generateFeedbackMessage = (): string => {
  const { rating, equipment, rentalDate, aspectRatings, positives, comments, suggestions, wouldRecommend, allowTestimonial } = formData.value

  let message = `CUSTOMER FEEDBACK\n\n`
  message += `Overall Rating: ${rating}/5 stars (${getRatingLabel(rating)})\n`
  
  if (equipment) message += `Equipment Rented: ${equipment}\n`
  if (rentalDate) message += `Rental Date: ${rentalDate}\n`
  
  message += `\nDetailed Ratings:\n`
  Object.entries(aspectRatings).forEach(([key, value]) => {
    if (value > 0) {
      const aspect = ratingAspects.find(a => a.key === key)
      message += `- ${aspect?.label}: ${value}/5 stars\n`
    }
  })

  if (positives.length > 0) {
    message += `\nWhat they liked most:\n`
    positives.forEach(positive => {
      const option = positiveOptions.find(p => p.value === positive)
      message += `- ${option?.label}\n`
    })
  }

  message += `\nDetailed Comments:\n${comments}\n`
  
  if (suggestions) {
    message += `\nSuggestions for Improvement:\n${suggestions}\n`
  }

  message += `\nWould Recommend: ${wouldRecommend}\n`
  message += `Permission for Testimonial: ${allowTestimonial ? 'Yes' : 'No'}\n`

  return message
}

const resetForm = () => {
  formData.value = {
    rating: 0,
    name: '',
    email: '',
    equipment: '',
    rentalDate: '',
    aspectRatings: {
      equipment: 0,
      staff: 0,
      location: 0,
      value: 0,
      cleanliness: 0
    },
    positives: [],
    comments: '',
    suggestions: '',
    wouldRecommend: '',
    allowTestimonial: false
  }
}
</script>