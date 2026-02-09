/**
 * MUI Theme Configuration Generator
 * Converts theme tokens to MUI ThemeOptions
 */

import { ThemeOptions } from '@mui/material/styles';
import { IThemeTokens, TThemeScheme } from '@/types';
import { themeSchemes } from './schemes/themeSchemes';

/**
 * Creates MUI ThemeOptions from theme tokens
 */
export function createMuiThemeOptions(
  scheme: TThemeScheme,
  mode: 'light' | 'dark'
): ThemeOptions {
  const schemeDefinition = themeSchemes[scheme];
  const tokens = schemeDefinition.tokens[mode];

  const themeOptions: ThemeOptions = {
    palette: {
      mode,
      primary: {
        main: tokens.primary,
      },
      secondary: {
        main: tokens.secondary,
      },
      error: {
        main: tokens.error,
      },
      warning: {
        main: tokens.warning,
      },
      info: {
        main: tokens.info,
      },
      success: {
        main: tokens.success,
      },
      background: {
        default: typeof tokens.background === 'string' && !tokens.background.startsWith('linear-gradient')
          ? tokens.background
          : mode === 'light' ? '#FFFFFF' : '#121212',
        paper: tokens.surface,
      },
      text: {
        primary: tokens.text.primary,
        secondary: tokens.text.secondary,
        disabled: tokens.text.disabled,
      },
    },
    shape: {
      borderRadius: tokens.borderRadius.medium,
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: {
        fontWeight: 700,
      },
      h2: {
        fontWeight: 700,
      },
      h3: {
        fontWeight: 600,
      },
      h4: {
        fontWeight: 600,
      },
      h5: {
        fontWeight: 500,
      },
      h6: {
        fontWeight: 500,
      },
      button: {
        textTransform: 'none',
        fontWeight: 500,
      },
    },
    components: getComponentOverrides(scheme, tokens),
  };

  return themeOptions;
}

/**
 * Get component-specific style overrides based on theme scheme
 */
function getComponentOverrides(
  scheme: TThemeScheme,
  tokens: IThemeTokens
): ThemeOptions['components'] {
  const baseComponents: ThemeOptions['components'] = {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          scrollbarWidth: 'thin',
          scrollbarColor: `${tokens.text.disabled} ${tokens.surface}`,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: tokens.borderRadius.small,
          padding: '10px 20px',
          fontWeight: 500,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: tokens.borderRadius.medium,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  };

  // Scheme-specific overrides
  switch (scheme) {
    case 'neubrutalism':
      return {
        ...baseComponents,
        MuiButton: {
          styleOverrides: {
            root: {
              borderRadius: 0,
              border: `${tokens.borderWidth}px solid ${tokens.borderColor}`,
              boxShadow: '4px 4px 0px currentColor',
              transition: 'all 0.2s',
              '&:hover': {
                transform: 'translate(2px, 2px)',
                boxShadow: '2px 2px 0px currentColor',
              },
              '&:active': {
                transform: 'translate(4px, 4px)',
                boxShadow: 'none',
              },
            },
          },
        },
        MuiCard: {
          styleOverrides: {
            root: {
              borderRadius: 0,
              border: `${tokens.borderWidth}px solid ${tokens.borderColor}`,
              boxShadow: tokens.elevation.medium,
            },
          },
        },
        MuiPaper: {
          styleOverrides: {
            root: {
              borderRadius: 0,
              border: `${tokens.borderWidth}px solid ${tokens.borderColor}`,
              backgroundImage: 'none',
            },
          },
        },
      };

    case 'glassmorphism':
      return {
        ...baseComponents,
        MuiPaper: {
          styleOverrides: {
            root: {
              backdropFilter: tokens.backdropFilter,
              backgroundColor: tokens.surface,
              border: `1px solid ${tokens.borderColor}`,
              boxShadow: tokens.boxShadow?.outer,
              backgroundImage: 'none',
            },
          },
        },
        MuiCard: {
          styleOverrides: {
            root: {
              backdropFilter: tokens.backdropFilter,
              backgroundColor: tokens.surface,
              border: `1px solid ${tokens.borderColor}`,
              boxShadow: tokens.boxShadow?.outer,
            },
          },
        },
        MuiAppBar: {
          styleOverrides: {
            root: {
              backdropFilter: tokens.backdropFilter,
              backgroundColor: tokens.surface,
              boxShadow: 'none',
              borderBottom: `1px solid ${tokens.borderColor}`,
            },
          },
        },
      };

    case 'claymorphism':
      return {
        ...baseComponents,
        MuiButton: {
          styleOverrides: {
            root: {
              borderRadius: tokens.borderRadius.large,
              boxShadow: tokens.boxShadow?.outer,
              border: 'none',
              '&:hover': {
                boxShadow: tokens.elevation.low,
              },
            },
          },
        },
        MuiCard: {
          styleOverrides: {
            root: {
              borderRadius: tokens.borderRadius.large,
              boxShadow: tokens.boxShadow?.outer,
              border: 'none',
            },
          },
        },
        MuiPaper: {
          styleOverrides: {
            root: {
              borderRadius: tokens.borderRadius.large,
              boxShadow: tokens.boxShadow?.outer,
              border: 'none',
              backgroundImage: 'none',
            },
          },
        },
      };

    case 'bauhaus':
      return {
        ...baseComponents,
        MuiButton: {
          styleOverrides: {
            root: {
              borderRadius: 0,
              border: `${tokens.borderWidth}px solid ${tokens.borderColor}`,
              boxShadow: 'none',
            },
          },
        },
        MuiCard: {
          styleOverrides: {
            root: {
              borderRadius: 0,
              border: `${tokens.borderWidth}px solid ${tokens.borderColor}`,
              boxShadow: 'none',
            },
          },
        },
        MuiPaper: {
          styleOverrides: {
            root: {
              borderRadius: 0,
              border: `${tokens.borderWidth}px solid ${tokens.borderColor}`,
              boxShadow: 'none',
              backgroundImage: 'none',
            },
          },
        },
      };

    case 'organic-flow':
      return {
        ...baseComponents,
        MuiButton: {
          styleOverrides: {
            root: {
              borderRadius: tokens.borderRadius.large,
              padding: '12px 28px',
            },
          },
        },
        MuiCard: {
          styleOverrides: {
            root: {
              borderRadius: tokens.borderRadius.large,
            },
          },
        },
        MuiPaper: {
          styleOverrides: {
            root: {
              borderRadius: tokens.borderRadius.large,
              backgroundImage: 'none',
            },
          },
        },
      };

    default:
      return baseComponents;
  }
}
