import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../utils/ThemeContext';

export const ByteaCard = ({ children, style }) => {
  const { theme, isGlassActive } = useTheme();

  return (
    <View style={[
      styles.card, 
      { 
        backgroundColor: isGlassActive ? theme.card : theme.surface,
        borderColor: isGlassActive ? theme.border : 'transparent',
        borderWidth: isGlassActive ? 1 : 0
      },
      style
    ]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 24, // Exigência BUI para cards[cite: 6]
    padding: 24, // Métrica de espaçamento segura[cite: 4, 6]
    marginBottom: 16, // Múltiplo do grid de 8dp[cite: 2]
    overflow: 'hidden',
  }
});