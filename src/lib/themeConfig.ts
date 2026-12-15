// Theme Configuration - Centralized theme settings
export const themeConfig = {
  // Background Configuration
  background: {
    primary: 'hsl(215, 77%, 22%)',
    gradient1: 'hsl(212, 84%, 32%)',
    gradient2: 'hsl(34, 96%, 42%)',
    position1: '20% 20%',
    position2: '80% 80%',
    size: '50%'
  },

  // Color Palette
  colors: {
    primary: {
      50: '#f0f6ff',
      100: '#dfedff',
      200: '#c4dcff',
      300: '#99c4ff',
      400: '#65a5fa',
      500: '#1268cf',
      600: '#1268cf',
      700: '#0b52ad',
      800: '#0b438c',
      900: '#0c3974',
      950: '#08254e',
    },
    secondary: {
      50: '#f7f9fc',
      100: '#edf2f8',
      200: '#dce6f1',
      300: '#bfd0e2',
      400: '#94abc5',
      500: '#6c87a8',
      600: '#526d8e',
      700: '#3e5878',
      800: '#2a4261',
      900: '#1a3150',
      950: '#0d1d35',
    },
    accent: {
      50: '#fff8eb',
      100: '#ffefcc',
      200: '#ffdb99',
      300: '#ffc45c',
      400: '#ffaa24',
      500: '#f89408',
      600: '#dc7100',
      700: '#b75000',
      800: '#943d00',
      900: '#783300',
      950: '#451a00',
    }
  },

  // Text Colors
  text: {
    primary: '#ffffff',
    secondary: 'rgba(255, 255, 255, 0.8)',
    muted: 'rgba(255, 255, 255, 0.6)',
    placeholder: 'rgba(255, 255, 255, 0.5)'
  },

  // Component Styles
  components: {
    card: {
      background: 'rgba(255, 255, 255, 0.05)',
      border: 'rgba(255, 255, 255, 0.1)',
      borderRadius: '12px',
      backdropFilter: 'blur(12px)',
      hover: {
        transform: 'translateY(-4px)',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
        borderColor: 'rgba(255, 255, 255, 0.2)'
      }
    },
    button: {
      primary: {
        background: 'linear-gradient(135deg, #1268cf 0%, #f89408 100%)',
        color: 'white',
        borderRadius: '8px',
        padding: '12px 24px',
        boxShadow: '0 4px 15px rgba(99, 102, 241, 0.3)',
        hover: {
          transform: 'translateY(-2px)',
          boxShadow: '0 8px 25px rgba(99, 102, 241, 0.4)'
        }
      },
      secondary: {
        background: 'rgba(255, 255, 255, 0.1)',
        color: 'white',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '8px',
        padding: '12px 24px',
        backdropFilter: 'blur(12px)',
        hover: {
          background: 'rgba(255, 255, 255, 0.15)',
          borderColor: 'rgba(255, 255, 255, 0.3)',
          transform: 'translateY(-2px)'
        }
      }
    },
    input: {
      background: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '8px',
      color: 'white',
      padding: '12px 16px',
      backdropFilter: 'blur(12px)',
      focus: {
        borderColor: '#1268cf',
        boxShadow: '0 0 0 3px rgba(99, 102, 241, 0.1)'
      }
    },
    badge: {
      background: 'rgba(255, 255, 255, 0.1)',
      color: 'white',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '20px',
      padding: '4px 12px',
      fontSize: '0.875rem',
      backdropFilter: 'blur(12px)'
    }
  },

  // Animation Configuration
  animations: {
    duration: {
      fast: '0.3s',
      normal: '0.5s',
      slow: '0.8s'
    },
    easing: {
      ease: 'ease',
      easeOut: 'ease-out',
      easeIn: 'ease-in',
      easeInOut: 'ease-in-out'
    },
    delays: {
      100: '0.1s',
      200: '0.2s',
      300: '0.3s',
      400: '0.4s',
      500: '0.5s',
      600: '0.6s',
      700: '0.7s',
      800: '0.8s'
    }
  },

  // Responsive Breakpoints
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px'
  },

  // Spacing
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem'
  },

  // Typography
  typography: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      serif: ['Georgia', 'serif'],
      mono: ['JetBrains Mono', 'monospace']
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '3.75rem'
    },
    fontWeight: {
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800'
    }
  },

  // Shadows
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
  }
};

// Theme utility functions
export const themeUtils = {
  // Generate CSS custom properties
  generateCSSVariables: () => {
    const variables: Record<string, string> = {};
    
    // Background variables
    variables['--theme-bg-primary'] = themeConfig.background.primary;
    variables['--theme-bg-gradient1'] = themeConfig.background.gradient1;
    variables['--theme-bg-gradient2'] = themeConfig.background.gradient2;
    
    // Color variables
    Object.entries(themeConfig.colors).forEach(([colorName, colorShades]) => {
      Object.entries(colorShades).forEach(([shade, value]) => {
        variables[`--theme-${colorName}-${shade}`] = value;
      });
    });
    
    // Text variables
    Object.entries(themeConfig.text).forEach(([textType, value]) => {
      variables[`--theme-text-${textType}`] = value;
    });
    
    return variables;
  },

  // Get theme class names
  getThemeClasses: (component: string, variant?: string) => {
    const classes: Record<string, string> = {
      card: 'theme-card',
      buttonPrimary: 'theme-btn-primary',
      buttonSecondary: 'theme-btn-secondary',
      input: 'theme-input',
      badge: 'theme-badge',
      textPrimary: 'theme-text-primary',
      textSecondary: 'theme-text-secondary',
      textMuted: 'theme-text-muted',
      gradientText: 'theme-gradient-text',
      divider: 'theme-divider',
      seamlessContainer: 'theme-seamless-container',
      darkBg: 'theme-dark-bg'
    };
    
    return variant ? `${classes[component]} ${classes[variant]}` : classes[component];
  },

  // Generate animation classes
  getAnimationClasses: (animation: string, delay?: number) => {
    const classes = [`animate-${animation}`];
    if (delay) {
      classes.push(`animate-delay-${delay}`);
    }
    return classes.join(' ');
  }
};

export default themeConfig;
