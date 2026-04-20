import React from 'react';
import { 
  StyleSheet, Text, View, Switch, TouchableOpacity, 
  Platform, StatusBar as RNStatusBar 
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import { ChevronLeft, Palette, Zap, Check, Info, Sparkles } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

const ConfiguracoesScreen = ({ navigation }) => {
  const { 
    isGlassActive, setIsGlassActive, 
    currentTheme, setCurrentTheme, 
    theme, 
    advancedAnimations, setAdvancedAnimations 
  } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
          style={styles.backBtn}
        >
          <ChevronLeft color="#FFF" size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ajustes</Text>
        <View style={{ width: 44 }} /> 
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionLabel}>EXPERIÊNCIA VISUAL</Text>
        
        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <Zap color="#0A84FF" size={20} />
            <Text style={styles.rowText}>Efeito Liquid Glass</Text>
          </View>
          <Switch 
            value={isGlassActive} 
            onValueChange={(v) => { Haptics.selectionAsync(); setIsGlassActive(v); }}
            trackColor={{ false: '#3A3A3C', true: '#32D74B' }}
          />
        </View>

        <View style={[styles.row, { marginTop: 12 }]}>
          <View style={styles.rowLeft}>
            <Sparkles color="#BF5AF2" size={20} />
            <Text style={styles.rowText}>Animações Fluídas</Text>
          </View>
          <Switch 
            value={advancedAnimations} 
            onValueChange={(v) => { 
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); 
              setAdvancedAnimations(v); 
            }}
            trackColor={{ false: '#3A3A3C', true: '#BF5AF2' }}
          />
        </View>

        <Text style={[styles.sectionLabel, { marginTop: 35 }]}>TEMA DO APP</Text>
        {['dark', 'midnight'].map((t) => (
          <TouchableOpacity 
            key={t} 
            style={[styles.themeOption, currentTheme === t && styles.activeTheme]} 
            onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); setCurrentTheme(t); }}
          >
            <View style={styles.rowLeft}>
              <Palette color={currentTheme === t ? "#FFF" : "#8E8E93"} size={20} />
              <Text style={[styles.rowText, currentTheme === t && { color: '#FFF' }]}>
                {t === 'dark' ? 'Dark Classic' : 'Midnight Blue'}
              </Text>
            </View>
            {currentTheme === t && <Check color="#32D74B" size={20} />}
          </TouchableOpacity>
        ))}

        <Text style={[styles.sectionLabel, { marginTop: 35 }]}>SOBRE</Text>
        <TouchableOpacity 
          style={styles.row} 
          onPress={() => { Haptics.selectionAsync(); navigation.navigate('Creditos'); }}
        >
          <View style={styles.rowLeft}>
            <Info color="#8E8E93" size={20} />
            <Text style={styles.rowText}>Créditos e Software</Text>
          </View>
          <ChevronLeft color="#48484A" size={20} style={{ transform: [{ rotate: '180deg' }] }} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    paddingTop: Platform.OS === 'ios' ? 55 : RNStatusBar.currentHeight + 25, 
    paddingBottom: 20 
  },
  backBtn: { width: 44, height: 44, backgroundColor: '#1C1C1E', borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#38383A' },
  headerTitle: { color: '#FFF', fontSize: 20, fontWeight: '800' },
  content: { paddingHorizontal: 20 },
  sectionLabel: { color: '#8E8E93', fontSize: 11, fontWeight: '900', marginBottom: 15, letterSpacing: 1.5 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1C1C1E', padding: 18, borderRadius: 16, borderWidth: 1, borderColor: '#38383A' },
  themeOption: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1C1C1E', padding: 18, borderRadius: 16, marginBottom: 12, borderWidth: 1, borderColor: '#38383A' },
  activeTheme: { borderColor: '#0A84FF' },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowText: { color: '#E5E5EA', fontSize: 16, fontWeight: '600' },
});

export default ConfiguracoesScreen;