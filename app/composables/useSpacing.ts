/**
 * Spacing composable for Frank's Livery
 * Provides utilities for consistent spacing and layout
 */

export interface SpacingConfig {
  section: string
  component: string
  element: string
  tight: string
}

export interface ResponsiveSpacing {
  mobile: string
  tablet: string
  desktop: string
}

export const useSpacing = () => {
  // Base spacing scale (4px base unit)
  const scale = {
    0: 'var(--space-0)',
    1: 'var(--space-1)',    // 4px
    2: 'var(--space-2)',    // 8px
    3: 'var(--space-3)',    // 12px
    4: 'var(--space-4)',    // 16px
    5: 'var(--space-5)',    // 20px
    6: 'var(--space-6)',    // 24px
    8: 'var(--space-8)',    // 32px
    10: 'var(--space-10)',  // 40px
    12: 'var(--space-12)',  // 48px
    16: 'var(--space-16)',  // 64px
    20: 'var(--space-20)',  // 80px
    24: 'var(--space-24)',  // 96px
    32: 'var(--space-32)'   // 128px
  }

  // Semantic spacing for different component types
  const semantic: SpacingConfig = {
    section: 'var(--space-section)',     // Large sections
    component: 'var(--space-component)', // Between components
    element: 'var(--space-element)',     // Between elements
    tight: 'var(--space-tight)'         // Tight spacing
  }

  // Responsive spacing patterns
  const responsive = {
    section: {
      mobile: 'var(--space-12)',   // 48px
      tablet: 'var(--space-16)',   // 64px
      desktop: 'var(--space-24)'   // 96px
    },
    component: {
      mobile: 'var(--space-6)',    // 24px
      tablet: 'var(--space-8)',    // 32px
      desktop: 'var(--space-12)'   // 48px
    },
    element: {
      mobile: 'var(--space-3)',    // 12px
      tablet: 'var(--space-4)',    // 16px
      desktop: 'var(--space-6)'    // 24px
    }
  }

  // Utility functions
  const getScale = (size: keyof typeof scale) => {
    return scale[size]
  }

  const getSemantic = (type: keyof SpacingConfig) => {
    return semantic[type]
  }

  const getResponsive = (type: keyof typeof responsive): ResponsiveSpacing => {
    return responsive[type]
  }

  // Generate responsive spacing styles
  const getResponsiveStyles = (type: keyof typeof responsive, property: 'margin' | 'padding' = 'margin') => {
    const spacing = responsive[type]
    return {
      [property]: spacing.mobile,
      '@media (min-width: 640px)': {
        [property]: spacing.tablet
      },
      '@media (min-width: 1024px)': {
        [property]: spacing.desktop
      }
    }
  }

  // Generate spacing classes
  const getSpacingClass = (property: 'margin' | 'padding', direction?: 'top' | 'bottom' | 'left' | 'right' | 'x' | 'y', size?: keyof typeof scale) => {
    const prefix = property === 'margin' ? 'm' : 'p'
    const directionMap = {
      top: 't',
      bottom: 'b',
      left: 'l',
      right: 'r',
      x: 'x',
      y: 'y'
    }
    
    let className = prefix
    if (direction) {
      className += directionMap[direction]
    }
    if (size !== undefined) {
      className += `-${size}`
    }
    
    return className
  }

  // Mobile-optimized spacing utilities
  const getMobileSpacing = (base: keyof typeof scale, increase: number = 1) => {
    const baseValue = parseInt(String(base))
    const mobileValue = Math.max(baseValue - increase, 1)
    return {
      mobile: scale[mobileValue as keyof typeof scale] || scale[1],
      desktop: scale[base]
    }
  }

  // Touch-friendly spacing (minimum 44px for touch targets)
  const getTouchSpacing = () => {
    return {
      minHeight: '44px',
      minWidth: '44px',
      padding: 'var(--space-3) var(--space-4)' // 12px 16px
    }
  }

  // Content spacing for readability
  const getContentSpacing = (density: 'tight' | 'normal' | 'loose' = 'normal') => {
    const densityMap = {
      tight: {
        paragraph: 'var(--space-2)',
        heading: 'var(--space-4)',
        section: 'var(--space-8)'
      },
      normal: {
        paragraph: 'var(--space-4)',
        heading: 'var(--space-6)',
        section: 'var(--space-12)'
      },
      loose: {
        paragraph: 'var(--space-6)',
        heading: 'var(--space-8)',
        section: 'var(--space-16)'
      }
    }
    return densityMap[density]
  }

  // Grid and flexbox gap utilities
  const getGapSpacing = (size: keyof typeof scale) => {
    return {
      gap: scale[size]
    }
  }

  const getResponsiveGap = (mobile: keyof typeof scale, tablet?: keyof typeof scale, desktop?: keyof typeof scale) => {
    return {
      gap: scale[mobile],
      '@media (min-width: 640px)': tablet ? { gap: scale[tablet] } : {},
      '@media (min-width: 1024px)': desktop ? { gap: scale[desktop] } : {}
    }
  }

  // Layout spacing utilities
  const getLayoutSpacing = () => {
    return {
      container: {
        paddingLeft: 'var(--space-4)',
        paddingRight: 'var(--space-4)',
        '@media (min-width: 640px)': {
          paddingLeft: 'var(--space-6)',
          paddingRight: 'var(--space-6)'
        },
        '@media (min-width: 1024px)': {
          paddingLeft: 'var(--space-8)',
          paddingRight: 'var(--space-8)'
        }
      },
      section: getResponsiveStyles('section', 'padding'),
      component: getResponsiveStyles('component', 'margin')
    }
  }

  return {
    // Spacing scales
    scale,
    semantic,
    responsive,

    // Utility functions
    getScale,
    getSemantic,
    getResponsive,
    getResponsiveStyles,
    getSpacingClass,
    getMobileSpacing,
    getTouchSpacing,
    getContentSpacing,
    getGapSpacing,
    getResponsiveGap,
    getLayoutSpacing
  }
}