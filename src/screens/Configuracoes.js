import React from 'react';
import { StyleSheet, Text, View, Switch, TouchableOpacity, SafeAreaView } from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import { ChevronLeft, Box, Palette, Zap } from 'lucide-react-native';

const ConfiguracoesScreen = ({ navigation }) => {
  const { isGlassActive, setIsGlassActive, currentTheme, setCurrentTheme } = useTheme();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft color="#FFF" size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ajustes</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>EXPERIÊNCIA VISUAL</Text>
        
        <View style={styles.row}>
          <View style={styles.rowInfo}>
            <Zap color="#0A84FF" size={20} />
            <Text style={styles.rowText}>Efeito Liquid Glass</Text>
          </View>
          <Switch 
            value={isGlassActive} 
            onValueChange={setIsGlassActive}
            trackColor={{ false: '#3A3A3C', true: '#32D74B' }}
          />
        </View>

        <Text style={[styles.sectionLabel, { marginTop: 30 }]}>TEMA DO APP</Text>
        
        {['dark', 'midnight'].map((t) => (
          <TouchableOpacity 
            key={t} 
            style={[styles.themeOption, currentTheme === t && styles.activeTheme]}
            onPress={() => setCurrentTheme(t)}
          >
            <View style={styles.rowInfo}>
              <Palette color={currentTheme === t ? "#FFF" : "#8E8E93"} size={20} />
              <Text style={[styles.rowText, currentTheme === t && { color: '#FFF' }]}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </Text>
            </View>
            {currentTheme === t && <Box color="#32D74B" size={20} />}
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  headerTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  section: { padding: 20 },
  sectionLabel: { color: '#8E8E93', fontSize: 12, fontWeight: '800', marginBottom: 15, letterSpacing: 1 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1C1C1E', padding: 16, borderRadius: 12, marginBottom: 10 },
  themeOption: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1C1C1E', padding: 16, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: 'transparent' },
  activeTheme: { borderColor: '#32D74B' },
  rowInfo: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
});

export default ConfiguracoesScreen;