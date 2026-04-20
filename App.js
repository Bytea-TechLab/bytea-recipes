import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';

// Contexto de Tema
import { ThemeProvider, useTheme } from './src/utils/ThemeContext';

// Import das Telas
import HomeScreen from './src/screens/Home';
import ReceitaScreen from './src/screens/Receita';
import ModoPreparoScreen from './src/screens/ModoPreparo';
import CriarReceitaScreen from './src/screens/CriarReceita';
import ConfiguracoesScreen from './src/screens/Configuracoes';
import CreditosScreen from './src/screens/Creditos'; // <--- ADICIONE ESTE IMPORT

const Stack = createStackNavigator();

function NavigationStack() {
  const { theme } = useTheme();

  return (
    <Stack.Navigator 
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: theme.background }
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Receita" component={ReceitaScreen} />
      <Stack.Screen name="ModoPreparo" component={ModoPreparoScreen} />
      <Stack.Screen name="CriarReceita" component={CriarReceitaScreen} />
      <Stack.Screen name="Configuracoes" component={ConfiguracoesScreen} />
      {/* ADICIONE A LINHA ABAIXO */}
      <Stack.Screen name="Creditos" component={CreditosScreen} /> 
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <NavigationStack />
      </NavigationContainer>
    </ThemeProvider>
  );
}