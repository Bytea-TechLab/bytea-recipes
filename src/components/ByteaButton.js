import React, { useRef } from 'react';
import { Animated, TouchableWithoutFeedback, Text, StyleSheet, View } from 'react-native';
import { useTheme } from '../utils/ThemeContext';

export const ByteaButton = ({ title, onPress, variant = 'primary', icon: Icon }) => {
  const { theme } = useTheme();
  const scaleValue = useRef(new Animated.Value(1)).current;

  // Física de Compressão Tátil (BML 3.0)[cite: 3]
  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.97, // Redução exata exigida[cite: 3, 6]
      useNativeDriver: true,
      speed: 20,
      bounciness: 2 // Amortecimento sem recuo exagerado[cite: 3]
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1, // Retorno ao estado original[cite: 3]
      useNativeDriver: true,
      speed: 20,
      bounciness: 2
    }).start();
  };

  const backgroundColor = variant === 'danger' ? theme.colors.error : theme.accent;

  return (
    <TouchableWithoutFeedback onPressIn={handlePressIn} onPressOut={handlePressOut} onPress={onPress}>
      <Animated.View style={[styles.button, { backgroundColor, transform: [{ scale: scaleValue }] }]}>
        {Icon && <Icon color="#FFF" size={20} />}
        <Text style={styles.text}>{title}</Text>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 56, // Altura padrão corporativa
    borderRadius: 20, // Raio de curvatura BUI
    paddingHorizontal: 24, // Padding BUI[cite: 6]
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  text: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  }
});