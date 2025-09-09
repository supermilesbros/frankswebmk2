export type ServiceCategory = 'kayak' | 'canoe' | 'paddleboard' | 'boat'
export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'all'
export type RentalDuration = 'hourly' | 'halfDay' | 'fullDay' | 'weekly'

export interface ServicePricing {
  hourly?: number
  halfDay?: number
  fullDay?: number
  weekly?: number
}

export interface ServiceSpecifications {
  capacity: number
  length?: string
  weight?: string
  skillLevel: SkillLevel
}

export interface ServiceAvailability {
  seasonal: boolean
  startDate?: string
  endDate?: string
}

export interface Service {
  id: string
  name: string
  category: ServiceCategory
  description: string
  shortDescription: string
  images: string[]
  pricing: ServicePricing
  specifications: ServiceSpecifications
  availability: ServiceAvailability
  features: string[]
  popular?: boolean
  featured?: boolean
}

export interface ServiceFilter {
  category?: ServiceCategory
  skillLevel?: SkillLevel
  priceRange?: {
    min: number
    max: number
  }
  capacity?: {
    min: number
    max: number
  }
}

export interface ServiceSort {
  field: 'name' | 'price' | 'capacity' | 'popularity'
  direction: 'asc' | 'desc'
}