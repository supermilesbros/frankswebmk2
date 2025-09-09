/**
 * Typography composable for Frank's Livery
 * Provides utilities for consistent typography and spacing
 */

export interface TypographyVariant {
  fontSize: string
  fontWeight: string
  lineHeight: string
  letterSpacing?: string
  color?: string
}

export interface SpacingScale {
  xs: string
  sm: string
  md: string
  lg: string
  xl: string
  '2xl': string
  '3xl': string
  '4xl': string
}

export const useTypography = () => {
  // Typography variants for different content types
  const variants = {
    // Hero section variants
    heroTitle: {
      fontSize: 'var(--text-3xl)',
      fontWeight: 'var(--font-bold)',
      lineHeight: 'var(--leading-tight)',
      letterSpacing: '-0.025em',
      color: 'var(--ui-text-primary)'
    },
    heroSubtitle: {
      fontSize: 'var(--text-lg)',
      fontWeight: 'var(--font-normal)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--ui-text-secondary)'
    },

    // Section variants
    sectionTitle: {
      fontSize: 'var(--text-2xl)',
      fontWeight: 'var(--font-bold)',
      lineHeight: 'var(--leading-tight)',
      color: 'var(--ui-text-primary)'
    },
    sectionSubtitle: {
      fontSize: 'var(--text-base)',
      fontWeight: 'var(--font-normal)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--ui-text-secondary)'
    },

    // Card variants
    cardTitle: {
      fontSize: 'var(--text-lg)',
      fontWeight: 'var(--font-semibold)',
      lineHeight: 'var(--leading-snug)',
      color: 'var(--ui-text-primary)'
    },
    cardDescription: {
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--font-normal)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--ui-text-secondary)'
    },

    // Navigation variants
    navLink: {
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--font-medium)',
      lineHeight: 'var(--leading-normal)',
      color: 'var(--ui-text-primary)'
    },

    // Button variants
    buttonText: {
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--font-medium)',
      lineHeight: 'var(--leading-normal)',
      letterSpacing: '0.025em'
    },

    // Form variants
    formLabel: {
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--font-medium)',
      lineHeight: 'var(--leading-normal)',
      color: 'var(--ui-text-primary)'
    },
    formInput: {
      fontSize: 'var(--text-base)',
      fontWeight: 'var(--font-normal)',
      lineHeight: 'var(--leading-normal)'
    },
    formHelp: {
      fontSize: 'var(--text-xs)',
      fontWeight: 'var(--font-normal)',
      lineHeight: 'var(--leading-normal)',
      color: 'var(--ui-text-muted)'
    },

    // Pricing variants
    priceAmount: {
      fontSize: 'var(--text-2xl)',
      fontWeight: 'var(--font-bold)',
      lineHeight: 'var(--leading-tight)',
      color: 'var(--ui-primary)'
    },
    pricePeriod: {
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--font-normal)',
      lineHeight: 'var(--leading-normal)',
      color: 'var(--ui-text-secondary)'
    },

    // Body text variants
    bodyLarge: {
      fontSize: 'var(--text-lg)',
      fontWeight: 'var(--font-normal)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--ui-text-primary)'
    },
    bodyNormal: {
      fontSize: 'var(--text-base)',
      fontWeight: 'var(--font-normal)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--ui-text-primary)'
    },
    bodySmall: {
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--font-normal)',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--ui-text-secondary)'
    },
    caption: {
      fontSize: 'var(--text-xs)',
      fontWeight: 'var(--font-normal)',
      lineHeight: 'var(--leading-normal)',
      color: 'var(--ui-text-muted)'
    }
  }

  // Spacing scale
  const spacing: SpacingScale = {
    xs: 'var(--space-2)',
    sm: 'var(--space-4)',
    md: 'var(--space-6)',
    lg: 'var(--space-8)',
    xl: 'var(--space-12)',
    '2xl': 'var(--space-16)',
    '3xl': 'var(--space-24)',
    '4xl': 'var(--space-32)'
  }

  // Utility functions
  const getVariant = (variantName: keyof typeof variants): TypographyVariant => {
    return variants[variantName]
  }

  const getVariantClass = (variantName: keyof typeof variants): string => {
    // Convert camelCase to kebab-case for CSS classes
    return variantName.replace(/([A-Z])/g, '-$1').toLowerCase()
  }

  const getSpacing = (size: keyof SpacingScale): string => {
    return spacing[size]
  }

  // Generate CSS styles object from variant
  const getVariantStyles = (variantName: keyof typeof variants) => {
    const variant = variants[variantName]
    return {
      fontSize: variant.fontSize,
      fontWeight: variant.fontWeight,
      lineHeight: variant.lineHeight,
      letterSpacing: variant.letterSpacing || 'normal',
      color: variant.color || 'inherit'
    }
  }

  // Responsive typography utilities
  const getResponsiveSize = (base: string, sm?: string, lg?: string) => {
    return {
      fontSize: base,
      '@media (min-width: 640px)': sm ? { fontSize: sm } : {},
      '@media (min-width: 1024px)': lg ? { fontSize: lg } : {}
    }
  }

  // Mobile-optimized line heights
  const getMobileLineHeight = (variant: keyof typeof variants) => {
    const baseVariant = variants[variant]
    // Increase line height slightly for mobile readability
    const mobileLineHeight = parseFloat(baseVariant.lineHeight.replace('var(--leading-', '').replace(')', ''))
    return `${Math.min(mobileLineHeight + 0.125, 2)}`
  }

  // Content spacing utilities
  const getContentSpacing = (density: 'tight' | 'normal' | 'loose' = 'normal') => {
    const spacingMap = {
      tight: 'var(--space-2)',
      normal: 'var(--space-4)',
      loose: 'var(--space-6)'
    }
    return spacingMap[density]
  }

  return {
    // Typography variants
    variants,
    
    // Spacing
    spacing,
    
    // Utility functions
    getVariant,
    getVariantClass,
    getVariantStyles,
    getSpacing,
    getResponsiveSize,
    getMobileLineHeight,
    getContentSpacing
  }
}