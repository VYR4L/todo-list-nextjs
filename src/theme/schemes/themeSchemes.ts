/**
 * Theme Scheme Definitions
 * 7 Design Systems: Minimalist, Neubrutalism, Aurora, Glassmorphism, Claymorphism, Bauhaus, Organic Flow
 */

import { IThemeSchemeDefinition } from '@/types';

/**
 * MINIMALIST SCHEME
 * Clean, simple, lots of white space, subtle shadows
 */
export const minimalistScheme: IThemeSchemeDefinition = {
  name: 'Minimalist',
  description: 'Clean and simple design with subtle elements',
  tokens: {
    light: {
      primary: '#2D3748',
      secondary: '#718096',
      background: '#FFFFFF',
      surface: '#F7FAFC',
      error: '#FC8181',
      success: '#68D391',
      warning: '#F6AD55',
      info: '#63B3ED',
      text: {
        primary: '#1A202C',
        secondary: '#718096',
        disabled: '#CBD5E0',
      },
      elevation: {
        low: '0 1px 3px rgba(0, 0, 0, 0.05)',
        medium: '0 4px 6px rgba(0, 0, 0, 0.07)',
        high: '0 10px 15px rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        small: 4,
        medium: 8,
        large: 12,
      },
      borderWidth: 1,
      borderColor: '#E2E8F0',
    },
    dark: {
      primary: '#E2E8F0',
      secondary: '#A0AEC0',
      background: '#1A202C',
      surface: '#2D3748',
      error: '#FC8181',
      success: '#68D391',
      warning: '#F6AD55',
      info: '#63B3ED',
      text: {
        primary: '#F7FAFC',
        secondary: '#CBD5E0',
        disabled: '#4A5568',
      },
      elevation: {
        low: '0 1px 3px rgba(0, 0, 0, 0.3)',
        medium: '0 4px 6px rgba(0, 0, 0, 0.4)',
        high: '0 10px 15px rgba(0, 0, 0, 0.5)',
      },
      borderRadius: {
        small: 4,
        medium: 8,
        large: 12,
      },
      borderWidth: 1,
      borderColor: '#4A5568',
    },
  },
};

/**
 * NEUBRUTALISM SCHEME
 * Bold borders, solid shadows, high contrast
 */
export const neubrutalismScheme: IThemeSchemeDefinition = {
  name: 'Neubrutalism',
  description: 'Bold, brutalist design with thick borders and solid shadows',
  tokens: {
    light: {
      primary: '#FFD700',
      secondary: '#FF6347',
      background: '#FFFFFF',
      surface: '#F0F0F0',
      error: '#FF0000',
      success: '#00FF00',
      warning: '#FFA500',
      info: '#00BFFF',
      text: {
        primary: '#000000',
        secondary: '#333333',
        disabled: '#999999',
      },
      elevation: {
        low: '4px 4px 0px #000000',
        medium: '8px 8px 0px #000000',
        high: '12px 12px 0px #000000',
      },
      borderRadius: {
        small: 0,
        medium: 0,
        large: 0,
      },
      borderWidth: 4,
      borderColor: '#000000',
    },
    dark: {
      primary: '#FFD700',
      secondary: '#FF6347',
      background: '#1A1A1A',
      surface: '#2A2A2A',
      error: '#FF3333',
      success: '#00FF00',
      warning: '#FFA500',
      info: '#00BFFF',
      text: {
        primary: '#FFFFFF',
        secondary: '#CCCCCC',
        disabled: '#666666',
      },
      elevation: {
        low: '4px 4px 0px #FFFFFF',
        medium: '8px 8px 0px #FFFFFF',
        high: '12px 12px 0px #FFFFFF',
      },
      borderRadius: {
        small: 0,
        medium: 0,
        large: 0,
      },
      borderWidth: 4,
      borderColor: '#FFFFFF',
    },
  },
};

/**
 * AURORA SCHEME
 * Gradient-rich, vibrant colors, cosmic feel
 */
export const auroraScheme: IThemeSchemeDefinition = {
  name: 'Aurora',
  description: 'Vibrant gradients inspired by aurora borealis',
  tokens: {
    light: {
      primary: '#667EEA',
      secondary: '#F093FB',
      background: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
      surface: '#FFFFFF',
      error: '#FF6B9D',
      success: '#00F2C3',
      warning: '#FFD93D',
      info: '#4FC3F7',
      text: {
        primary: '#1A1F36',
        secondary: '#4B5563',
        disabled: '#9CA3AF',
      },
      elevation: {
        low: '0 4px 20px rgba(102, 126, 234, 0.15)',
        medium: '0 8px 30px rgba(102, 126, 234, 0.25)',
        high: '0 12px 40px rgba(102, 126, 234, 0.35)',
      },
      borderRadius: {
        small: 8,
        medium: 16,
        large: 24,
      },
      borderWidth: 0,
      borderColor: 'transparent',
    },
    dark: {
      primary: '#8B5CF6',
      secondary: '#EC4899',
      background: 'linear-gradient(135deg, #1E3A8A 0%, #581C87 100%)',
      surface: '#1F2937',
      error: '#F87171',
      success: '#34D399',
      warning: '#FBBF24',
      info: '#60A5FA',
      text: {
        primary: '#F9FAFB',
        secondary: '#D1D5DB',
        disabled: '#6B7280',
      },
      elevation: {
        low: '0 4px 20px rgba(139, 92, 246, 0.2)',
        medium: '0 8px 30px rgba(139, 92, 246, 0.3)',
        high: '0 12px 40px rgba(139, 92, 246, 0.4)',
      },
      borderRadius: {
        small: 8,
        medium: 16,
        large: 24,
      },
      borderWidth: 0,
      borderColor: 'transparent',
    },
  },
};

/**
 * GLASSMORPHISM SCHEME
 * Frosted glass effect, blur, transparency
 */
export const glassmorphismScheme: IThemeSchemeDefinition = {
  name: 'Glassmorphism',
  description: 'Frosted glass effect with backdrop blur',
  tokens: {
    light: {
      primary: '#6366F1',
      secondary: '#8B5CF6',
      background: 'linear-gradient(135deg, #E0E7FF 0%, #EDE9FE 100%)',
      surface: 'rgba(255, 255, 255, 0.7)',
      error: '#EF4444',
      success: '#10B981',
      warning: '#F59E0B',
      info: '#3B82F6',
      text: {
        primary: '#111827',
        secondary: '#6B7280',
        disabled: '#9CA3AF',
      },
      elevation: {
        low: '0 4px 6px rgba(0, 0, 0, 0.05)',
        medium: '0 8px 16px rgba(0, 0, 0, 0.1)',
        high: '0 16px 32px rgba(0, 0, 0, 0.15)',
      },
      borderRadius: {
        small: 12,
        medium: 16,
        large: 24,
      },
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.3)',
      backdropFilter: 'blur(20px) saturate(180%)',
      boxShadow: {
        inner: 'inset 0 1px 1px rgba(255, 255, 255, 0.5)',
        outer: '0 8px 32px rgba(99, 102, 241, 0.15)',
      },
    },
    dark: {
      primary: '#818CF8',
      secondary: '#A78BFA',
      background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
      surface: 'rgba(30, 41, 59, 0.7)',
      error: '#F87171',
      success: '#34D399',
      warning: '#FBBF24',
      info: '#60A5FA',
      text: {
        primary: '#F9FAFB',
        secondary: '#D1D5DB',
        disabled: '#6B7280',
      },
      elevation: {
        low: '0 4px 6px rgba(0, 0, 0, 0.3)',
        medium: '0 8px 16px rgba(0, 0, 0, 0.4)',
        high: '0 16px 32px rgba(0, 0, 0, 0.5)',
      },
      borderRadius: {
        small: 12,
        medium: 16,
        large: 24,
      },
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(20px) saturate(180%)',
      boxShadow: {
        inner: 'inset 0 1px 1px rgba(255, 255, 255, 0.1)',
        outer: '0 8px 32px rgba(129, 140, 248, 0.2)',
      },
    },
  },
};

/**
 * CLAYMORPHISM SCHEME
 * Soft, clay-like appearance with inner shadows
 */
export const claymorphismScheme: IThemeSchemeDefinition = {
  name: 'Claymorphism',
  description: 'Soft, clay-like design with inner shadows',
  tokens: {
    light: {
      primary: '#FF6B6B',
      secondary: '#4ECDC4',
      background: '#F0E6D2',
      surface: '#FAF4E8',
      error: '#E63946',
      success: '#06D6A0',
      warning: '#FFB703',
      info: '#48CAE4',
      text: {
        primary: '#2D3142',
        secondary: '#5F6C7B',
        disabled: '#95A3B3',
      },
      elevation: {
        low: 'inset 2px 2px 4px rgba(0, 0, 0, 0.1), inset -2px -2px 4px rgba(255, 255, 255, 0.7)',
        medium: 'inset 4px 4px 8px rgba(0, 0, 0, 0.15), inset -4px -4px 8px rgba(255, 255, 255, 0.7)',
        high: 'inset 6px 6px 12px rgba(0, 0, 0, 0.2), inset -6px -6px 12px rgba(255, 255, 255, 0.7)',
      },
      borderRadius: {
        small: 16,
        medium: 24,
        large: 32,
      },
      borderWidth: 0,
      borderColor: 'transparent',
      boxShadow: {
        inner: 'inset 4px 4px 8px rgba(0, 0, 0, 0.15), inset -4px -4px 8px rgba(255, 255, 255, 0.7)',
        outer: '8px 8px 16px rgba(0, 0, 0, 0.1), -8px -8px 16px rgba(255, 255, 255, 0.5)',
      },
    },
    dark: {
      primary: '#FF8787',
      secondary: '#67E8F9',
      background: '#2B2D42',
      surface: '#3A3D52',
      error: '#FF6B6B',
      success: '#2DD4BF',
      warning: '#FCD34D',
      info: '#7DD3FC',
      text: {
        primary: '#EDF2F4',
        secondary: '#CBD5E1',
        disabled: '#64748B',
      },
      elevation: {
        low: 'inset 2px 2px 4px rgba(0, 0, 0, 0.4), inset -2px -2px 4px rgba(255, 255, 255, 0.05)',
        medium: 'inset 4px 4px 8px rgba(0, 0, 0, 0.5), inset -4px -4px 8px rgba(255, 255, 255, 0.05)',
        high: 'inset 6px 6px 12px rgba(0, 0, 0, 0.6), inset -6px -6px 12px rgba(255, 255, 255, 0.05)',
      },
      borderRadius: {
        small: 16,
        medium: 24,
        large: 32,
      },
      borderWidth: 0,
      borderColor: 'transparent',
      boxShadow: {
        inner: 'inset 4px 4px 8px rgba(0, 0, 0, 0.5), inset -4px -4px 8px rgba(255, 255, 255, 0.05)',
        outer: '8px 8px 16px rgba(0, 0, 0, 0.3), -8px -8px 16px rgba(255, 255, 255, 0.02)',
      },
    },
  },
};

/**
 * BAUHAUS SCHEME
 * Geometric, primary colors, no decorative elements
 */
export const bauhausScheme: IThemeSchemeDefinition = {
  name: 'Bauhaus',
  description: 'Geometric design with primary colors',
  tokens: {
    light: {
      primary: '#DD0000',
      secondary: '#0055AA',
      background: '#FAFAFA',
      surface: '#FFFFFF',
      error: '#CC0000',
      success: '#008800',
      warning: '#FFAA00',
      info: '#0088CC',
      text: {
        primary: '#000000',
        secondary: '#333333',
        disabled: '#AAAAAA',
      },
      elevation: {
        low: 'none',
        medium: 'none',
        high: 'none',
      },
      borderRadius: {
        small: 0,
        medium: 0,
        large: 0,
      },
      borderWidth: 2,
      borderColor: '#000000',
    },
    dark: {
      primary: '#FF3333',
      secondary: '#3388FF',
      background: '#1C1C1C',
      surface: '#2A2A2A',
      error: '#FF3333',
      success: '#33CC33',
      warning: '#FFCC33',
      info: '#33BBFF',
      text: {
        primary: '#FFFFFF',
        secondary: '#CCCCCC',
        disabled: '#666666',
      },
      elevation: {
        low: 'none',
        medium: 'none',
        high: 'none',
      },
      borderRadius: {
        small: 0,
        medium: 0,
        large: 0,
      },
      borderWidth: 2,
      borderColor: '#FFFFFF',
    },
  },
};

/**
 * ORGANIC FLOW SCHEME
 * Natural curves, earthy tones, fluid shapes
 */
export const organicFlowScheme: IThemeSchemeDefinition = {
  name: 'Organic Flow',
  description: 'Natural, flowing design with earthy tones',
  tokens: {
    light: {
      primary: '#6B8E23',
      secondary: '#D2691E',
      background: '#FFF8DC',
      surface: '#FFFAF0',
      error: '#CD5C5C',
      success: '#3CB371',
      warning: '#DAA520',
      info: '#4682B4',
      text: {
        primary: '#2F4F4F',
        secondary: '#696969',
        disabled: '#A9A9A9',
      },
      elevation: {
        low: '0 2px 8px rgba(107, 142, 35, 0.1)',
        medium: '0 4px 16px rgba(107, 142, 35, 0.15)',
        high: '0 8px 24px rgba(107, 142, 35, 0.2)',
      },
      borderRadius: {
        small: 20,
        medium: 32,
        large: 48,
      },
      borderWidth: 0,
      borderColor: 'transparent',
    },
    dark: {
      primary: '#9ACD32',
      secondary: '#F4A460',
      background: '#2F4F4F',
      surface: '#3A5A5A',
      error: '#F08080',
      success: '#66CDAA',
      warning: '#EEB700',
      info: '#87CEEB',
      text: {
        primary: '#F5F5DC',
        secondary: '#D3D3D3',
        disabled: '#808080',
      },
      elevation: {
        low: '0 2px 8px rgba(154, 205, 50, 0.15)',
        medium: '0 4px 16px rgba(154, 205, 50, 0.2)',
        high: '0 8px 24px rgba(154, 205, 50, 0.25)',
      },
      borderRadius: {
        small: 20,
        medium: 32,
        large: 48,
      },
      borderWidth: 0,
      borderColor: 'transparent',
    },
  },
};

/**
 * THEME SCHEME REGISTRY
 */
export const themeSchemes = {
  minimalist: minimalistScheme,
  neubrutalism: neubrutalismScheme,
  aurora: auroraScheme,
  glassmorphism: glassmorphismScheme,
  claymorphism: claymorphismScheme,
  bauhaus: bauhausScheme,
  'organic-flow': organicFlowScheme,
} as const;
