import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

import { ThemeProvider, useTheme } from './src/utils/ThemeContext';

import HomeScreen from './src/screens/Home';
import ReceitaScreen from './src/screens/Receita';
import ModoPreparoScreen from './src/screens/ModoPreparo';
import CriarReceitaScreen from './src/screens/CriarReceita';
import ConfiguracoesScreen from './src/screens/Configuracoes';
import CreditosScreen from './src/screens/Creditos'; // <-- VERIFIQUE SE O CAMINHO E NOME ESTÃO IGUAIS AO ARQUIVO

const Stack = createStackNavigator();

const MyNavTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#000000',
    card: '#000000',
  },
};

function NavigationStack() {
  const { theme, isAdvancedAnimActive } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: '#000000' }}>
      <Stack.Navigator 
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: theme.background },
          ...TransitionPresets.SlideFromRightIOS,
          gestureEnabled: true,
          detachPreviousScreen: false,
          cardStyleInterpolator: ({ current, layouts }) => {
            return {
              cardStyle: {
                transform: [
                  {
                    translateX: current.progress.interpolate({
                      inputRange: [0, 1],
                      outputRange: [layouts.screen.width, 0],
                    }),
                  },
                  {
                    scale: isAdvancedAnimActive ? current.progress.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.92, 1],
                    }) : 1,
                  },
                ],
                opacity: current.progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 1],
                }),
              },
            };
          },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Receita" component={ReceitaScreen} />
        <Stack.Screen name="ModoPreparo" component={ModoPreparoScreen} />
        <Stack.Screen name="CriarReceita" component={CriarReceitaScreen} />
        <Stack.Screen name="Configuracoes" component={ConfiguracoesScreen} />
        <Stack.Screen name="Creditos" component={CreditosScreen} />
      </Stack.Navigator>
    </View>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <NavigationContainer theme={MyNavTheme}>
        <StatusBar style="light" />
        <NavigationStack />
      </NavigationContainer>
    </ThemeProvider>
  );
}