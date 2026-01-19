import { getColors } from '@/constants/theme';
import { useAccessibility } from '@/contexts/AccessibilityContext';

export function useTheme() {
  const { isHighContrast } = useAccessibility();
  const colors = getColors(isHighContrast);
  
  return {
    colors,
    isHighContrast,
  };
}
