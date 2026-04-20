import React, { createContext, useState, useContext } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isGlassActive, setIsGlassActive] = useState(true);
  const [currentTheme, setCurrentTheme] = useState('dark');

  // Definição dos perfis de cor do Bytea Tech Lab
  const themes = {
    dark: {
      background: '#000000',
      card: 'rgba(255,255,255,0.04)',
      text: '#FFFFFF',
      accent: '#0A84FF', // Azul vibrante
      border: 'rgba(255,255,255,0.08)'
    },
    midnight: {
      background: '#050A15', // Azul marinho profundo estilo iOS
      card: 'rgba(10, 132, 255, 0.06)',
      text: '#F2F2F7',
      accent: '#5E5CE6', // Roxo azulado elegante
      border: 'rgba(10, 132, 255, 0.12)'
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