/**
 * Theme configuration and utilities for Frank's Livery
 * Water/nature themed design system
 */

export const themeConfig = {
  // Color palette based on water and nature themes
  colors: {
    // Primary water theme (sky blue)
    primary: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      200: '#bae6fd',
      300: '#7dd3fc',
      400: '#38bdf8',
      500: '#0ea5e9', // Main primary
      600: '#0284c7',
      700: '#0369a1',
      800: '#075985',
      900: '#0c4a6e',
      950: '#082f49'
    },
    
    // Secondary nature theme (emerald green)
    secondary: {
      50: '#ecfdf5',
      100: '#d1fae5',
      200: '#a7f3d0',
      300: '#6ee7b7',
      400: '#34d399',
      500: '#059669', // Main secondary
      600: '#047857',
      700: '#065f46',
      800: '#064e3b',
      900: '#022c22',
      950: '#021c15'
    },
    
    // Accent sun/adventure theme (amber)
    accent: {
      50: '#fffbeb',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbbf24',
      500: '#f59e0b', // Main accent
      600: '#d97706',
      700: '#b45309',
      800: '#92400e',
      900: '#78350f',
      950: '#451a03'
    }
  },

  // Semantic color mappings for outdoor/water activities
  semantic: {
    water: '#0ea5e9',
    nature: '#059669',
    sun: '#f59e0b',
    safety: '#ef4444',
    weather: '#3b82f6',
    success: '#059669',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#0ea5e9'
  },

  // Typography scale optimized for mobile readability
  typography: {
    fontFamily: {
      sans: ['Inter', 'Public Sans', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      display: ['Inter', 'Public Sans', 'system-ui', 'sans-serif']
    },
    fontSize: {
      xs: '0.75rem',    // 12px
      sm: '0.875rem',   // 14px
      base: '1rem',     // 16px
      lg: '1.125rem',   // 18px
      xl: '1.25rem',    // 20px
      '2xl': '1.5rem',  // 24px
      '3xl': '1.875rem', // 30px
      '4xl': '2.25rem', // 36px
      '5xl': '3rem'     // 48px
    },
    fontWeight: {
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800'
    },
    lineHeight: {
      tight: '1.25',
      snug: '1.375',
      normal: '1.5',
      relaxed: '1.625',
      loose: '2'
    },
    letterSpacing: {
      tighter: '-0.05em',
      tight: '-0.025em',
      normal: '0',
      wide: '0.025em',
      wider: '0.05em'
    }
  },

  // Spacing system using consistent 4px base unit
  spacing: {
    0: '0',
    1: '0.25rem',   // 4px
    2: '0.5rem',    // 8px
    3: '0.75rem',   // 12px
    4: '1rem',      // 16px
    5: '1.25rem',   // 20px
    6: '1.5rem',    // 24px
    8: '2rem',      // 32px
    10: '2.5rem',   // 40px
    12: '3rem',     // 48px
    16: '4rem',     // 64px
    20: '5rem',     // 80px
    24: '6rem',     // 96px
    32: '8rem'      // 128px
  },

  // Semantic spacing for components
  semanticSpacing: {
    section: '4rem',      // Between major sections
    component: '2rem',    // Between components
    element: '1rem',      // Between elements
    tight: '0.5rem'       // Tight spacing
  },

  // Border radius for consistent component styling
  borderRadius: {
    none: '0',
    sm: '0.125rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    full: '9999px'
  },

  // Shadows for depth and elevation
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
  },

  // Breakpoints for responsive design
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px'
  },

  // Animation durations
  animation: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms'
  }
}

// Utility functions for theme usage
export const getColorValue = (colorPath: string) => {
  const parts = colorPath.split('.')
  let value: unknown = themeConfig.colors
  
  for (const part of parts) {
    value = value?.[part]
  }
  
  return value || colorPath
}

export const getSemanticColor = (semantic: keyof typeof themeConfig.semantic) => {
  return themeConfig.semantic[semantic]
}

// CSS custom property generators
export const generateCSSVariables = () => {
  const variables: Record<string, string> = {}
  
  // Generate color variables
  Object.entries(themeConfig.colors).forEach(([colorName, shades]) => {
    if (typeof shades === 'object') {
      Object.entries(shades).forEach(([shade, value]) => {
        variables[`--color-${colorName}-${shade}`] = value
      })
    }
  })
  
  // Generate semantic variables
  Object.entries(themeConfig.semantic).forEach(([name, value]) => {
    variables[`--color-${name}`] = value
  })
  
  return variables
}

export default themeConfig