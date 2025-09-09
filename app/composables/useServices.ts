import type { Service, ServiceCategory, ServiceFilter, ServiceSort } from '~/types/service'
import { mockServices } from '~/data/services'
import { filterServices, sortServices, validateService } from '~/utils/serviceValidation'

export const useServices = () => {
  const services = ref<Service[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  /**
   * Load all services
   */
  const loadServices = async (): Promise<void> => {
    loading.value = true
    error.value = null

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 100))
      
      // Validate all services
      const validServices = mockServices.filter(service => {
        const isValid = validateService(service)
        if (!isValid) {
          console.warn('Invalid service data:', service)
        }
        return isValid
      })

      services.value = validServices
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to load services'
      console.error('Error loading services:', err)
    } finally {
      loading.value = false
    }
  }

  /**
   * Get services by category
   */
  const getServicesByCategory = (category: ServiceCategory): Service[] => {
    return services.value.filter(service => service.category === category)
  }

  /**
   * Get a single service by ID
   */
  const getServiceById = (id: string): Service | undefined => {
    return services.value.find(service => service.id === id)
  }

  /**
   * Get featured services
   */
  const getFeaturedServices = (): Service[] => {
    return services.value.filter(service => service.featured)
  }

  /**
   * Get popular services
   */
  const getPopularServices = (): Service[] => {
    return services.value.filter(service => service.popular)
  }

  /**
   * Filter and sort services
   */
  const getFilteredServices = (filter: ServiceFilter, sort?: ServiceSort): Service[] => {
    let filteredServices = filterServices(services.value, filter)
    
    if (sort) {
      filteredServices = sortServices(filteredServices, sort)
    }
    
    return filteredServices
  }

  /**
   * Get all unique categories
   */
  const getCategories = (): ServiceCategory[] => {
    const categories = new Set(services.value.map(service => service.category))
    return Array.from(categories)
  }

  /**
   * Get category display names
   */
  const getCategoryDisplayName = (category: ServiceCategory): string => {
    const displayNames: Record<ServiceCategory, string> = {
      kayak: 'Kayaks',
      canoe: 'Canoes',
      paddleboard: 'Paddleboards',
      boat: 'Boats'
    }
    return displayNames[category]
  }

  /**
   * Search services by name or description
   */
  const searchServices = (query: string): Service[] => {
    if (!query.trim()) {
      return services.value
    }

    const searchTerm = query.toLowerCase().trim()
    return services.value.filter(service => 
      service.name.toLowerCase().includes(searchTerm) ||
      service.description.toLowerCase().includes(searchTerm) ||
      service.shortDescription.toLowerCase().includes(searchTerm) ||
      service.features.some(feature => feature.toLowerCase().includes(searchTerm))
    )
  }

  // Initialize services on composable creation
  onMounted(() => {
    if (services.value.length === 0) {
      loadServices()
    }
  })

  return {
    services: readonly(services),
    loading: readonly(loading),
    error: readonly(error),
    loadServices,
    getServicesByCategory,
    getServiceById,
    getFeaturedServices,
    getPopularServices,
    getFilteredServices,
    getCategories,
    getCategoryDisplayName,
    searchServices
  }
}