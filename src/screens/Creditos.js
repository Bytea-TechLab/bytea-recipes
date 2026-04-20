import React from 'react';
import { 
  StyleSheet, Text, View, TouchableOpacity, 
  Platform, StatusBar as RNStatusBar, ScrollView, Linking 
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import { ChevronLeft, Github, Globe, Code2, Heart, Cpu } from 'lucide-react-native';

const CreditosScreen = ({ navigation }) => {
  const { theme, isGlassActive } = useTheme();

  const glassStyle = [
    styles.glassCard,
    isGlassActive ? { backgroundColor: theme.card, borderColor: theme.border } : { backgroundColor: '#1C1C1E', borderColor: '#2C2C2E' }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()} 
          style={[styles.backBtn, isGlassActive && { backgroundColor: theme.card }]}
        >
          <ChevronLeft color="#FFF" size={28} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Bytea Lab</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.heroSection}>
          <View style={[styles.logoBadge, { backgroundColor: theme.accent }]}>
            <Code2 color="#FFF" size={40} />
          </View>
          <Text style={[styles.appName, { color: theme.text }]}>Bytea Recipes</Text>
          <Text style={styles.versionText}>v1.2.0 • Build 2026.04</Text>
        </View>

        <Text style={styles.sectionLabel}>DESENVOLVEDOR</Text>
        <View style={glassStyle}>
          <Text style={[styles.devName, { color: theme.text }]}>Mateus Felipe</Text>
          <Text style={styles.devSub}>Full Stack Developer & Designer</Text>
          
          <View style={styles.linksRow}>
            <TouchableOpacity style={styles.socialBtn} onPress={() => Linking.openURL('https://github.com')}>
              <Github color={theme.accent} size={20} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialBtn} onPress={() => Linking.openURL('https://byteatech.lab')}>
              <Globe color={theme.accent} size={20} />
            </TouchableOpacity>
          </View>
        </View>

        <Text style={[styles.sectionLabel, { marginTop: 30 }]}>TECNOLOGIAS</Text>
        <View style={glassStyle}>
          <View style={styles.techRow}>
            <Cpu color="rgba(255,255,255,0.3)" size={18} />
            <Text style={styles.techText}>React Native + Expo SDK</Text>
          </View>
          <View style={styles.techRow}>
            <Cpu color="rgba(255,255,255,0.3)" size={18} />
            <Text style={styles.techText}>Context API for Theme Engine</Text>
          </View>
          <View style={styles.techRow}>
            <Cpu color="rgba(255,255,255,0.3)" size={18} />
            <Text style={styles.techText}>Lucide Icons Integration</Text>
          </View>
        </View>

        <View style={styles.footerInfo}>
          <Text style={styles.footerText}>Produzido com</Text>
          <Heart color="#FF453A" size={14} fill="#FF453A" />
          <Text style={styles.footerText}>em Sorocaba, SP</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: Platform.OS === 'ios' ? 60 : RNStatusBar.currentHeight + 25, paddingBottom: 20 },
  headerTitle: { fontSize: 18, fontWeight: '800', letterSpacing: 1 },
  backBtn: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  scroll: { padding: 24, alignItems: 'center' },
  heroSection: { alignItems: 'center', marginBottom: 40 },
  logoBadge: { width: 80, height: 80, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginBottom: 15, elevation: 10, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 10 },
  appName: { fontSize: 26, fontWeight: '900', letterSpacing: -1 },
  versionText: { color: 'rgba(255,255,255,0.3)', fontSize: 12, fontWeight: '700', marginTop: 5 },
  sectionLabel: { color: 'rgba(255,255,255,0.3)', fontSize: 10, fontWeight: '900', letterSpacing: 2, marginBottom: 12, alignSelf: 'flex-start', marginLeft: 10 },
  glassCard: { width: '100%', borderRadius: 24, padding: 20, borderWidth: 1, alignItems: 'center' },
  devName: { fontSize: 20, fontWeight: '800' },
  devSub: { color: 'rgba(255,255,255,0.5)', fontSize: 14, marginTop: 4 },
  linksRow: { flexDirection: 'row', gap: 15, marginTop: 20 },
  socialBtn: { width: 45, height: 45, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  techRow: { flexDirection: 'row', alignItems: 'center', gap: 12, width: '100%', paddingVertical: 8 },
  techText: { color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: '600' },
  footerInfo: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 50, opacity: 0.4 },
  footerText: { color: '#FFF', fontSize: 12, fontWeight: '600' }
});

export default CreditosScreen;