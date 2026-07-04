import React, { useState } from 'react';
import { TextInput, View, StyleSheet } from 'react-native';
import { useTheme } from '../utils/ThemeContext';

export const ByteaInput = ({ placeholder, value, onChangeText, keyboardType = 'default', isMultiline = false }) => {
  const { theme, isGlassActive } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[
      styles.container,
      { 
        backgroundColor: isGlassActive ? theme.card : theme.surface,
        borderColor: isFocused ? theme.accent : (isGlassActive ? theme.border : '#2C2C2E'),
      }
    ]}>
      <TextInput
        style={[styles.input, { color: theme.text, height: isMultiline ? 100 : 56 }]}
        placeholder={placeholder}
        placeholderTextColor="rgba(255,255,255,0.3)"
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        multiline={isMultiline}
        onFocus={() => setIsFocused(true)} // Focus Glow[cite: 6]
        onBlur={() => setIsFocused(false)}
        textAlignVertical={isMultiline ? 'top' : 'center'}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1.5,
    borderRadius: 16, // Proporcional ao botão de 20dp
    marginBottom: 16, // Grid 8dp[cite: 2]
    overflow: 'hidden',
  },
  input: {
    paddingHorizontal: 16, // Grid 8dp[cite: 2]
    fontSize: 16,
  }
});