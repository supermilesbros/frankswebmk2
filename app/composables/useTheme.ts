/**
 * Theme composable for Frank's Livery water/nature themed design system
 * Provides utilities for consistent theming across components
 */

export interface ThemeColors {
  primary: string
  secondary: string
  accent: string
  water: string
  nature: string
  sun: string
  safety: string
  weather: string
}

export interface ThemeConfig {
  colors: ThemeColors
  isDark: boolean
  isOutdoorMode: boolean
}

export const useTheme = () => {
  const colorMode = useColorMode()

  // Water/nature themed color palette
  const colors = computed<ThemeColors>(() => ({
    primary: 'var(--ui-primary)',
    secondary: 'var(--ui-secondary)',
    accent: 'var(--ui-accent)',
    water: 'var(--ui-water)',
    nature: 'var(--ui-nature)',
    sun: 'var(--ui-sun)',
    safety: 'var(--ui-safety)',
    weather: 'var(--ui-weather)'
  }))

  // Theme state
  const isDark = computed(() => colorMode.value === 'dark')
  const isLight = computed(() => colorMode.value === 'light')

  // Outdoor visibility mode (enhanced contrast for bright conditions)
  const isOutdoorMode = ref(false)

  // Theme configuration
  const themeConfig = computed<ThemeConfig>(() => ({
    colors: colors.value,
    isDark: isDark.value,
    isOutdoorMode: isOutdoorMode.value
  }))

  // Theme utilities
  const getThemeClass = (variant: keyof ThemeColors) => {
    return `theme-${variant}`
  }

  const getTextClass = (variant: keyof ThemeColors) => {
    return `text-${variant}`
  }

  // Toggle functions
  const toggleColorMode = () => {
    colorMode.preference = isDark.value ? 'light' : 'dark'
  }

  const toggleOutdoorMode = () => {
    isOutdoorMode.value = !isOutdoorMode.value
    // Apply outdoor contrast class to body
    if (process.client) {
      document.body.classList.toggle('outdoor-contrast', isOutdoorMode.value)
    }
  }

  // Set specific color mode (useful for outdoor conditions)
  const setColorMode = (mode: 'light' | 'dark' | 'auto') => {
    colorMode.preference = mode
  }

  // Detect bright ambient light and suggest light mode
  const detectAmbientLight = () => {
    if (process.client && 'AmbientLightSensor' in window) {
      try {
        // @ts-ignore - AmbientLightSensor is experimental
        const sensor = new AmbientLightSensor()
        sensor.addEventListener('reading', () => {
          // If very bright (outdoor conditions), suggest light mode
          if (sensor.illuminance > 1000) {
            setColorMode('light')
            isOutdoorMode.value = true
          }
        })
        sensor.start()
      } catch (error) {
        // Ambient light sensor not supported
        console.log('Ambient light sensor not supported')
      }
    }
  }

  // Initialize outdoor mode detection
  onMounted(() => {
    detectAmbientLight()
  })

  return {
    // State
    colors,
    isDark,
    isLight,
    isOutdoorMode,
    themeConfig,
    colorMode,

    // Utilities
    getThemeClass,
    getTextClass,

    // Actions
    toggleColorMode,
    toggleOutdoorMode,
    setColorMode,
    detectAmbientLight
  }
}