import React, { useEffect, useRef } from 'react';
import { Animated, Text, StyleSheet, View } from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import { AlertCircle, CheckCircle2 } from 'lucide-react-native';

export const ByteaToast = ({ visible, message, type = 'error', onHide }) => {
  const { theme, isGlassActive } = useTheme();
  
  // BML 3.0: Slide Y + Fade [cite: 250]
  const slideY = useRef(new Animated.Value(-100)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(slideY, { toValue: Platform.OS === 'ios' ? 60 : 40, duration: 250, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true })
      ]).start();

      // Desaparece automaticamente após 3 segundos
      const timer = setTimeout(() => {
        Animated.parallel([
          Animated.timing(slideY, { toValue: -100, duration: 350, useNativeDriver: true }),
          Animated.timing(opacity, { toValue: 0, duration: 350, useNativeDriver: true })
        ]).start(() => onHide && onHide());
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [visible]);

  if (!visible) return null;

  const colorMap = {
    error: theme.colors.error,
    success: theme.colors.success,
    warning: theme.colors.warning
  };

  const activeColor = colorMap[type];

  return (
    <Animated.View style={[
      styles.container, 
      { 
        backgroundColor: isGlassActive ? 'rgba(20,20,20,0.85)' : theme.surface,
        borderColor: activeColor,
        opacity, 
        transform: [{ translateY: slideY }] 
      }
    ]}>
      {type === 'error' ? <AlertCircle color={activeColor} size={20} /> : <CheckCircle2 color={activeColor} size={20} />}
      <Text style={[styles.message, { color: theme.text }]}>{message}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 24, // Grid oficial BSP [cite: 269]
    right: 24,
    zIndex: 9999,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
    // Sombra para profundidade do BML [cite: 250]
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 6
  },
  message: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1
  }
});