import React, { createContext, useState, useContext } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isGlassActive, setIsGlassActive] = useState(true);
  const [currentTheme, setCurrentTheme] = useState('dark');

  // TOKENS OFICIAIS BYTEA TECH LAB (BDL 2.0)[cite: 2]
  const tokens = {
    colors: {
      primary: '#3D7BFF',
      secondary: '#756BFF',
      success: '#32D583',
      error: '#F04438',
      warning: '#F79009',
      darkBackground: '#0D1117',
      darkSurface: '#111827',
      lightBackground: '#F8FAFC',
      lightSurface: '#FFFFFF',
    },
    // Grid matemático de 8dp[cite: 2]
    spacing: {
      xs: 8, sm: 16, md: 24, lg: 32, xl: 40, xxl: 48, xxxl: 56
    },
    radius: {
      button: 20, card: 24, full: 999 // Valores exigidos pela Bytea UI
    }
  };

  const themes = {
    dark: {
      background: tokens.colors.darkBackground,
      surface: tokens.colors.darkSurface,
      card: 'rgba(255,255,255,0.04)', 
      text: '#F8FAFC',
      accent: tokens.colors.primary,
      border: 'rgba(255,255,255,0.08)',
      ...tokens
    },
    midnight: {
      background: '#050A15',
      surface: '#0A101E',
      card: 'rgba(61, 123, 255, 0.06)',
      text: '#F8FAFC',
      accent: tokens.colors.secondary,
      border: 'rgba(61, 123, 255, 0.12)',
      ...tokens
    }
  };

  return (
    <ThemeContext.Provider value={{ 
      isGlassActive, setIsGlassActive, 
      theme: themes[currentTheme], 
      currentTheme, setCurrentTheme 
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);