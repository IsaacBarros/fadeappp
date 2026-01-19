export const Colors = {
  // Cores principais - baseado em Finanze
  primary: '#B4FF39', // Verde limão neon
  primaryDark: '#9AE030',
  secondary: '#FF9F5A',
  accent: '#6C63FF',
  
  // Backgrounds
  background: '#2b2b2b',
  surface: '#404040',
  card: '#B4FF39', // Cards em verde limão
  cardDark: '#252525',
  
  // Textos
  textPrimary: '#FFFFFF',
  textOnPrimary: '#000000', // Texto preto em fundo verde
  textSecondary: '#999999',
  textTertiary: '#666666',
  
  // Estados
  success: '#B4FF39',
  warning: '#FFC107',
  error: '#FF5252',
  
  // Bordas
  border: '#333333',
  borderLight: '#444444',
};

// Tema de Alto Contraste para Acessibilidade
export const HighContrastColors = {
  // Cores principais com máximo contraste
  primary: '#FFFF00', // Amarelo puro
  primaryDark: '#FFD700',
  secondary: '#FF6600',
  accent: '#00BFFF',
  
  // Backgrounds
  background: '#000000', // Preto puro
  surface: '#1A1A1A',
  card: '#FFFFFF', // Branco puro para cards
  cardDark: '#0A0A0A',
  
  // Textos
  textPrimary: '#FFFFFF', // Branco puro
  textOnPrimary: '#000000', // Preto puro
  textSecondary: '#FFFFFF',
  textTertiary: '#FFFFFF',
  
  // Estados
  success: '#00FF00', // Verde puro
  warning: '#FFFF00', // Amarelo puro
  error: '#FF0000', // Vermelho puro
  
  // Bordas
  border: '#FFFFFF',
  borderLight: '#CCCCCC',
};

export const getColors = (isHighContrast: boolean) => {
  return isHighContrast ? HighContrastColors : Colors;
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 9999,
};

export const Typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  bodyBold: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  caption: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  small: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 18,
  },
};

export const Shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  green: {
    shadowColor: '#B4FF39',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
};
