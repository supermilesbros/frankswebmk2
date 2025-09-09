export interface ContactInfo {
  phone: string
  email: string
  address: {
    street: string
    city: string
    state: string
    zip: string
    full: string
  }
  emergencyPhone?: string
  website?: string
  socialMedia?: {
    facebook?: string
    instagram?: string
    twitter?: string
  }
}

export interface OperatingHours {
  day: string
  hours: string
  isOpen: boolean
  isSeasonal?: boolean
}

export interface SeasonalInfo {
  season: string
  startDate: string
  endDate: string
  description: string
  specialHours?: OperatingHours[]
}

export const useContact = () => {
  const contactInfo: ContactInfo = {
    phone: '(555) 123-4567',
    email: 'info@frankslivery.com',
    address: {
      street: '123 River Road',
      city: 'Watertown',
      state: 'MA',
      zip: '02472',
      full: '123 River Road, Watertown, MA 02472'
    },
    emergencyPhone: '(555) 911-HELP',
    website: 'https://frankslivery.com',
    socialMedia: {
      facebook: 'https://facebook.com/frankslivery',
      instagram: 'https://instagram.com/frankslivery'
    }
  }

  // Regular season operating hours (April - October)
  const regularHours: OperatingHours[] = [
    { day: 'Monday', hours: '9:00 AM - 6:00 PM', isOpen: true },
    { day: 'Tuesday', hours: '9:00 AM - 6:00 PM', isOpen: true },
    { day: 'Wednesday', hours: '9:00 AM - 6:00 PM', isOpen: true },
    { day: 'Thursday', hours: '9:00 AM - 6:00 PM', isOpen: true },
    { day: 'Friday', hours: '9:00 AM - 7:00 PM', isOpen: true },
    { day: 'Saturday', hours: '8:00 AM - 7:00 PM', isOpen: true },
    { day: 'Sunday', hours: '8:00 AM - 6:00 PM', isOpen: true }
  ]

  // Off-season hours (November - March)
  const offSeasonHours: OperatingHours[] = [
    { day: 'Monday', hours: 'Closed', isOpen: false, isSeasonal: true },
    { day: 'Tuesday', hours: 'Closed', isOpen: false, isSeasonal: true },
    { day: 'Wednesday', hours: 'Closed', isOpen: false, isSeasonal: true },
    { day: 'Thursday', hours: 'Closed', isOpen: false, isSeasonal: true },
    { day: 'Friday', hours: '10:00 AM - 4:00 PM', isOpen: true, isSeasonal: true },
    { day: 'Saturday', hours: '10:00 AM - 4:00 PM', isOpen: true, isSeasonal: true },
    { day: 'Sunday', hours: '10:00 AM - 4:00 PM', isOpen: true, isSeasonal: true }
  ]

  const seasonalInfo: SeasonalInfo[] = [
    {
      season: 'Peak Season',
      startDate: '2024-04-01',
      endDate: '2024-10-31',
      description: 'Full operations with extended hours and all equipment available.'
    },
    {
      season: 'Off Season',
      startDate: '2024-11-01',
      endDate: '2024-03-31',
      description: 'Limited operations. Equipment maintenance and indoor activities only.',
      specialHours: offSeasonHours
    }
  ]

  const getCurrentSeason = () => {
    const now = new Date()
    const currentMonth = now.getMonth() + 1 // 1-12
    
    // Peak season: April (4) to October (10)
    if (currentMonth >= 4 && currentMonth <= 10) {
      return seasonalInfo[0] // Peak Season
    } else {
      return seasonalInfo[1] // Off Season
    }
  }

const getCurrentHours = () => {
    const currentSeason = getCurrentSeason()
    return currentSeason?.season === 'Peak Season' ? regularHours : offSeasonHours
  }

  const isCurrentlyOpen = () => {
    const now = new Date()
    const currentDay = now.toLocaleDateString('en-US', { weekday: 'long' })
    const currentHours = getCurrentHours()
    const todayHours = currentHours.find(h => h.day === currentDay)
    
    if (!todayHours || !todayHours.isOpen) {
      return false
    }

    // Simple check - in a real app, you'd parse the hours and check current time
    const currentHour = now.getHours()
    return currentHour >= 8 && currentHour < 19 // Rough approximation
  }

  const formatPhoneForCall = (phone: string) => {
    return phone.replace(/[^\d+]/g, '')
  }

  const callPhone = (phone: string) => {
    window.location.href = `tel:${formatPhoneForCall(phone)}`
  }

  const sendEmail = (email: string, subject?: string) => {
    const mailtoUrl = `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
    window.location.href = mailtoUrl
  }

  const openDirections = () => {
    const { address } = contactInfo
    const query = encodeURIComponent(address.full)
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${query}`
    window.open(mapsUrl, '_blank')
  }

  return {
    contactInfo,
    regularHours,
    offSeasonHours,
    seasonalInfo,
    getCurrentSeason,
    getCurrentHours,
    isCurrentlyOpen,
    callPhone,
    sendEmail,
    openDirections,
    formatPhoneForCall
  }
}