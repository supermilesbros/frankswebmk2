import type { Service, ServiceCategory, SkillLevel, ServiceFilter } from '~/types/service'

/**
 * Validates if a service object has all required fields
 */
export function validateService(service: Partial<Service>): service is Service {
  return !!(
    service.id &&
    service.name &&
    service.category &&
    service.description &&
    service.shortDescription &&
    service.images &&
    Array.isArray(service.images) &&
    service.pricing &&
    service.specifications &&
    service.availability &&
    service.features &&
    Array.isArray(service.features)
  )
}

/**
 * Validates service category
 */
export function isValidServiceCategory(category: string): category is ServiceCategory {
  return ['kayak', 'canoe', 'paddleboard', 'boat'].includes(category)
}

/**
 * Validates skill level
 */
export function isValidSkillLevel(skillLevel: string): skillLevel is SkillLevel {
  return ['beginner', 'intermediate', 'advanced', 'all'].includes(skillLevel)
}

/**
 * Validates pricing object has at least one pricing option
 */
export function validatePricing(pricing: any): boolean {
  return !!(
    pricing &&
    typeof pricing === 'object' &&
    (pricing.hourly || pricing.halfDay || pricing.fullDay || pricing.weekly)
  )
}

/**
 * Validates service specifications
 */
export function validateSpecifications(specs: any): boolean {
  return !!(
    specs &&
    typeof specs === 'object' &&
    typeof specs.capacity === 'number' &&
    specs.capacity > 0 &&
    isValidSkillLevel(specs.skillLevel)
  )
}

/**
 * Validates service availability
 */
export function validateAvailability(availability: any): boolean {
  return !!(
    availability &&
    typeof availability === 'object' &&
    typeof availability.seasonal === 'boolean'
  )
}

/**
 * Gets the minimum price for a service
 */
export function getMinPrice(service: Service): number {
  const prices = [
    service.pricing.hourly,
    service.pricing.halfDay,
    service.pricing.fullDay,
    service.pricing.weekly
  ].filter(price => price !== undefined) as number[]
  
  return prices.length > 0 ? Math.min(...prices) : 0
}

/**
 * Gets the maximum price for a service
 */
export function getMaxPrice(service: Service): number {
  const prices = [
    service.pricing.hourly,
    service.pricing.halfDay,
    service.pricing.fullDay,
    service.pricing.weekly
  ].filter(price => price !== undefined) as number[]
  
  return prices.length > 0 ? Math.max(...prices) : 0
}

/**
 * Filters services based on provided criteria
 */
export function filterServices(services: Service[], filter: ServiceFilter): Service[] {
  return services.filter(service => {
    // Category filter
    if (filter.category && service.category !== filter.category) {
      return false
    }

    // Skill level filter
    if (filter.skillLevel && service.specifications.skillLevel !== 'all' && service.specifications.skillLevel !== filter.skillLevel) {
      return false
    }

    // Price range filter
    if (filter.priceRange) {
      const minPrice = getMinPrice(service)
      const maxPrice = getMaxPrice(service)
      
      if (maxPrice < filter.priceRange.min || minPrice > filter.priceRange.max) {
        return false
      }
    }

    // Capacity filter
    if (filter.capacity) {
      if (service.specifications.capacity < filter.capacity.min || service.specifications.capacity > filter.capacity.max) {
        return false
      }
    }

    return true
  })
}

/**
 * Sorts services based on provided criteria
 */
export function sortServices(services: Service[], sort: { field: string; direction: 'asc' | 'desc' }): Service[] {
  return [...services].sort((a, b) => {
    let aValue: any
    let bValue: any

    switch (sort.field) {
      case 'name':
        aValue = a.name.toLowerCase()
        bValue = b.name.toLowerCase()
        break
      case 'price':
        aValue = getMinPrice(a)
        bValue = getMinPrice(b)
        break
      case 'capacity':
        aValue = a.specifications.capacity
        bValue = b.specifications.capacity
        break
      case 'popularity':
        aValue = a.popular ? 1 : 0
        bValue = b.popular ? 1 : 0
        break
      default:
        return 0
    }

    if (aValue < bValue) {
      return sort.direction === 'asc' ? -1 : 1
    }
    if (aValue > bValue) {
      return sort.direction === 'asc' ? 1 : -1
    }
    return 0
  })
}