/**
 * Typography scale and font settings
 * Clean sans-serif with clear hierarchy
 */
export const typography = {
  // Font sizes - Slightly larger for Gen Z
  fontSize: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
    xxxl: 28,
    giant: 36,
  },
  
  // Font weights - Clear but not heavy
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  
  // Line heights - Comfortable spacing
  lineHeight: {
    tight: 1.3,
    normal: 1.5,
    relaxed: 1.7,
  },
};
