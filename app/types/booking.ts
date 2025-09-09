import type { RentalDuration } from './service'

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed'

export interface CustomerInfo {
  name: string
  email: string
  phone: string
}

export interface BookingRequest {
  id?: string
  serviceId: string
  startDate: string
  endDate: string
  duration: RentalDuration
  quantity: number
  customerInfo: CustomerInfo
  specialRequests?: string
  totalPrice?: number
  status?: BookingStatus
  createdAt?: string
  updatedAt?: string
}

export interface BookingFormData {
  serviceId: string
  startDate: string
  endDate: string
  duration: RentalDuration | ''
  quantity: number
  customerName: string
  customerEmail: string
  customerPhone: string
  specialRequests?: string
}

export interface BookingConfirmation {
  bookingId: string
  confirmationNumber: string
  customerInfo: CustomerInfo
  serviceDetails: {
    serviceName: string
    duration: RentalDuration
    quantity: number
    startDate: string
    endDate: string
  }
  pricing: {
    subtotal: number
    tax: number
    total: number
  }
  status: BookingStatus
  instructions?: string
}

export interface AvailabilityCheck {
  serviceId: string
  date: string
  available: boolean
  maxQuantity?: number
  restrictions?: string[]
}