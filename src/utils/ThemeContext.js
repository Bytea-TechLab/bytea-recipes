import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isGlassActive, setIsGlassActive] = useState(true);
  const [currentTheme, setCurrentTheme] = useState('dark'); // 'dark', 'midnight', 'slate'

  // Temas expandíveis
  const themes = {
    dark: {
      background: '#000000',
      card: '#1C1C1E',
      primary: '#0A84FF',
      border: '#38383A',
      text: '#FFFFFF',
    },
    midnight: {
      background: '#050505',
      card: '#121214',
      primary: '#5E5CE6',
      border: '#2C2C2E',
      text: '#F2F2F7',
    }
  };

  return (
    <ThemeContext.Provider value={{ 
      isGlassActive, 
      setIsGlassActive, 
      theme: themes[currentTheme],
      currentTheme,
      setCurrentTheme 
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);