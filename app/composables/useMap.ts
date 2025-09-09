import type { Ref } from 'vue'

export interface MapLocation {
  id: string
  name: string
  lat: number
  lng: number
  type: 'livery' | 'launch-point' | 'popular-spot'
  description?: string
  phone?: string
  address?: string
}

export interface MapConfig {
  center: [number, number]
  zoom: number
  locations: MapLocation[]
}

export const useMap = () => {
  // Frank's Livery location (example coordinates - should be updated with actual location)
  const liveryLocation: MapLocation = {
    id: 'franks-livery',
    name: "Frank's Livery",
    lat: 42.3601,
    lng: -71.0589,
    type: 'livery',
    description: 'Main rental location and headquarters',
    phone: '(555) 123-4567',
    address: '123 River Road, Watertown, MA'
  }

  // Popular launch points and spots
  const launchPoints: MapLocation[] = [
    {
      id: 'charles-river-launch',
      name: 'Charles River Launch',
      lat: 42.3611,
      lng: -71.0578,
      type: 'launch-point',
      description: 'Easy access launch point for beginners'
    },
    {
      id: 'watertown-dam',
      name: 'Watertown Dam Area',
      lat: 42.3621,
      lng: -71.0598,
      type: 'popular-spot',
      description: 'Scenic area popular for fishing and photography'
    },
    {
      id: 'arsenal-park-launch',
      name: 'Arsenal Park Launch',
      lat: 42.3591,
      lng: -71.0568,
      type: 'launch-point',
      description: 'Protected launch area with parking'
    }
  ]

  const defaultMapConfig: MapConfig = {
    center: [liveryLocation.lat, liveryLocation.lng],
    zoom: 14,
    locations: [liveryLocation, ...launchPoints]
  }

  const openInMaps = (location: MapLocation) => {
    const { lat, lng, name } = location
    
    // Detect if user is on mobile
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    
    if (isMobile) {
      // Try to open in native maps app
      const mapsUrl = `https://maps.google.com/maps?q=${lat},${lng}&z=15&t=m`
      window.open(mapsUrl, '_blank')
    } else {
      // Open in Google Maps web
      const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}&query_place_id=${encodeURIComponent(name)}`
      window.open(mapsUrl, '_blank')
    }
  }

  const getDirections = (location: MapLocation) => {
    const { lat, lng } = location
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
    window.open(directionsUrl, '_blank')
  }

  const callLocation = (phone: string) => {
    if (phone) {
      window.location.href = `tel:${phone.replace(/[^\d+]/g, '')}`
    }
  }

  return {
    defaultMapConfig,
    liveryLocation,
    launchPoints,
    openInMaps,
    getDirections,
    callLocation
  }
}