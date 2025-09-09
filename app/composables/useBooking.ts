import type { BookingRequest, BookingFormData, BookingConfirmation, AvailabilityCheck } from '~/types/booking'
import type { Service } from '~/types/service'

export const useBooking = () => {
  const bookings = ref<BookingRequest[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  /**
   * Check availability for a service on specific dates
   */
  const checkAvailability = async (serviceId: string, startDate: string, endDate: string): Promise<AvailabilityCheck> => {
    loading.value = true
    error.value = null

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))

      // Mock availability logic - in real app this would check actual inventory
      const isWeekend = new Date(startDate).getDay() === 0 || new Date(startDate).getDay() === 6
      const available = Math.random() > (isWeekend ? 0.3 : 0.1) // Higher chance of unavailability on weekends

      return {
        serviceId,
        date: startDate,
        available,
        maxQuantity: available ? Math.floor(Math.random() * 5) + 1 : 0,
        restrictions: available ? [] : ['Fully booked for selected dates']
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to check availability'
      throw err
    } finally {
      loading.value = false
    }
  }

  /**
   * Calculate pricing for a booking
   */
  const calculatePricing = (service: Service, duration: string, quantity: number, days: number = 1) => {
    const pricePerUnit = service.pricing[duration as keyof typeof service.pricing] || 0
    let subtotal = pricePerUnit * quantity

    // For multi-day rentals, apply daily rate
    if (days > 1 && duration !== 'weekly') {
      subtotal = subtotal * days
    }

    const taxRate = 0.085 // 8.5% tax
    const tax = subtotal * taxRate
    const total = subtotal + tax

    return {
      subtotal: Number(subtotal.toFixed(2)),
      tax: Number(tax.toFixed(2)),
      total: Number(total.toFixed(2))
    }
  }

  /**
   * Submit a booking request
   */
  const submitBooking = async (formData: BookingFormData): Promise<BookingConfirmation> => {
    loading.value = true
    error.value = null

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Generate booking ID and confirmation number
      const bookingId = `BK${Date.now()}`
      const confirmationNumber = `FL${Math.random().toString(36).substr(2, 8).toUpperCase()}`

      // Create booking request
      const booking: BookingRequest = {
        id: bookingId,
        serviceId: formData.serviceId,
        startDate: formData.startDate,
        endDate: formData.endDate,
        duration: formData.duration as any,
        quantity: formData.quantity,
        customerInfo: {
          name: formData.customerName,
          email: formData.customerEmail,
          phone: formData.customerPhone
        },
        specialRequests: formData.specialRequests,
        status: 'pending',
        createdAt: new Date().toISOString()
      }

      // Add to bookings array (in real app, this would be saved to database)
      bookings.value.push(booking)

      // Create confirmation
      const confirmation: BookingConfirmation = {
        bookingId,
        confirmationNumber,
        customerInfo: booking.customerInfo,
        serviceDetails: {
          serviceName: '', // Will be filled by calling component
          duration: booking.duration,
          quantity: booking.quantity,
          startDate: booking.startDate,
          endDate: booking.endDate
        },
        pricing: {
          subtotal: 0, // Will be calculated by calling component
          tax: 0,
          total: 0
        },
        status: 'pending',
        instructions: 'We will contact you within 24 hours to confirm your reservation and provide pickup instructions.'
      }

      return confirmation
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to submit booking'
      throw err
    } finally {
      loading.value = false
    }
  }

  /**
   * Get booking by ID
   */
  const getBookingById = (bookingId: string): BookingRequest | undefined => {
    return bookings.value.find(booking => booking.id === bookingId)
  }

  /**
   * Get bookings by customer email
   */
  const getBookingsByEmail = (email: string): BookingRequest[] => {
    return bookings.value.filter(booking => booking.customerInfo.email === email)
  }

  /**
   * Cancel a booking
   */
  const cancelBooking = async (bookingId: string): Promise<void> => {
    loading.value = true
    error.value = null

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      const booking = bookings.value.find(b => b.id === bookingId)
      if (booking) {
        booking.status = 'cancelled'
        booking.updatedAt = new Date().toISOString()
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to cancel booking'
      throw err
    } finally {
      loading.value = false
    }
  }

  /**
   * Calculate number of days between two dates
   */
  const calculateDays = (startDate: string, endDate: string): number => {
    const start = new Date(startDate)
    const end = new Date(endDate)
    const diffTime = Math.abs(end.getTime() - start.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return Math.max(1, diffDays) // Minimum 1 day
  }

  return {
    bookings: readonly(bookings),
    loading: readonly(loading),
    error: readonly(error),
    checkAvailability,
    calculatePricing,
    submitBooking,
    getBookingById,
    getBookingsByEmail,
    cancelBooking,
    calculateDays
  }
}