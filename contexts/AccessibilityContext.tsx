import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

interface AccessibilityContextData {
  isHighContrast: boolean;
  toggleHighContrast: () => Promise<void>;
}

const AccessibilityContext = createContext<AccessibilityContextData>({} as AccessibilityContextData);

const STORAGE_KEY = '@cortaai:highContrast';

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [isHighContrast, setIsHighContrast] = useState(false);

  useEffect(() => {
    loadPreference();
  }, []);

  const loadPreference = async () => {
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEY);
      if (value !== null) {
        setIsHighContrast(JSON.parse(value));
      }
    } catch (error) {
      console.error('Error loading high contrast preference:', error);
    }
  };

  const toggleHighContrast = async () => {
    try {
      const newValue = !isHighContrast;
      setIsHighContrast(newValue);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newValue));
    } catch (error) {
      console.error('Error saving high contrast preference:', error);
    }
  };

  return (
    <AccessibilityContext.Provider value={{ isHighContrast, toggleHighContrast }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
}
