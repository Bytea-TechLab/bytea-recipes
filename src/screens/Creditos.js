import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  Platform, 
  StatusBar as RNStatusBar, 
  ScrollView, 
  Linking,
  Image 
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';

const CreditosScreen = ({ navigation }) => {
  const { theme, isGlassActive } = useTheme();

  // Fallback de segurança para o tema
  const safeTheme = theme || { 
    background: '#000', 
    text: '#FFF', 
    accent: '#0A84FF', 
    card: 'rgba(255,255,255,0.05)', 
    border: 'rgba(255,255,255,0.1)' 
  };

  const glassStyle = [
    styles.glassCard,
    isGlassActive ? 
      { backgroundColor: safeTheme.card, borderColor: safeTheme.border } : 
      { backgroundColor: '#1C1C1E', borderColor: '#2C2C2E' }
  ];

  return (
    <View style={[styles.container, { backgroundColor: safeTheme.background }]}>
      {/* HEADER RESPONSIVO */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()} 
          style={[styles.backBtn, isGlassActive && { backgroundColor: safeTheme.card }]}
        >
          <Text style={{ color: '#FFF', fontSize: 22, fontWeight: 'bold' }}>{'<'}</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: safeTheme.text }]}>Bytea TechLab</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        
        <View style={styles.heroSection}>
          {/* CONTAINER DA LOGO COM EFEITO SPOTLIGHT */}
          <View style={styles.brandBadge}>
            <View style={styles.logoSpotlight} />
            <Image 
              source={require('../../assets/logobytea.png')} 
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>
          
          <Text style={[styles.appName, { color: safeTheme.text }]}>Bytea Recipes</Text>
          <Text style={styles.versionText}>v1.2.0 • Build 2026.04</Text>
        </View>

        <Text style={styles.sectionLabel}>DESENVOLVEDOR</Text>
        <View style={glassStyle}>
          <Text style={[styles.devName, { color: safeTheme.text }]}>Mateus Felipe</Text>
          <Text style={styles.devSub}>Full Stack Developer & Designer</Text>
          
          <View style={styles.linksRow}>
            <TouchableOpacity 
              style={[styles.socialBtn, { borderColor: safeTheme.accent }]} 
              onPress={() => Linking.openURL('https://github.com/Bytea-TechLab')}
            >
              <Text style={{ color: safeTheme.accent, fontSize: 18, fontWeight: 'bold' }}>{'{ }'}</Text>
              <Text style={[styles.socialText, { color: safeTheme.accent }]}>Github</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={[styles.sectionLabel, { marginTop: 30 }]}>TECNOLOGIAS</Text>
        <View style={glassStyle}>
          {[
            'React Native + Expo SDK', 
            'Context API Theme Engine', 
            'Lucide Icons Integration'
          ].map((tech, i) => (
            <View key={i} style={styles.techRow}>
              <Text style={{ color: safeTheme.accent, fontSize: 14 }}>•</Text>
              <Text style={styles.techText}>{tech}</Text>
            </View>
          ))}
        </View>

        <View style={styles.footerInfo}>
          <Text style={styles.footerText}>Produzido em Sorocaba, SP</Text>
        </View>
        
        <Text style={styles.copyrightTag}>© Bytea Tech Lab 2026</Text>
      </ScrollView>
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
    paddingTop: Platform.OS === 'ios' ? 60 : RNStatusBar.currentHeight + 25, 
    paddingBottom: 20 
  },
  headerTitle: { fontSize: 18, fontWeight: '800', letterSpacing: 1 },
  backBtn: { 
    width: 44, height: 44, borderRadius: 14, 
    justifyContent: 'center', alignItems: 'center', 
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' 
  },
  scroll: { padding: 24, alignItems: 'center' },
  heroSection: { alignItems: 'center', marginBottom: 40 },
  
  // LOGO FIXA E RESPONSIVA
  brandBadge: { 
    width: 120, 
    height: 120, 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginBottom: 20,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    position: 'relative',
    overflow: 'hidden'
  },
  logoImage: {
    width: 85, 
    height: 85,
    zIndex: 2,
  },
  logoSpotlight: {
    position: 'absolute',
    width: 100,
    height: 100,
    backgroundColor: '#0A84FF',
    opacity: 0.12,
    borderRadius: 50,
    zIndex: 1,
  },

  appName: { fontSize: 28, fontWeight: '900', letterSpacing: -1 },
  versionText: { color: 'rgba(255,255,255,0.3)', fontSize: 12, fontWeight: '700', marginTop: 5 },
  sectionLabel: { 
    color: 'rgba(255,255,255,0.3)', fontSize: 10, 
    fontWeight: '900', letterSpacing: 2, marginBottom: 12, 
    alignSelf: 'flex-start', marginLeft: 10 
  },
  glassCard: { width: '100%', borderRadius: 28, padding: 24, borderWidth: 1, alignItems: 'center' },
  devName: { fontSize: 22, fontWeight: '800' },
  devSub: { color: 'rgba(255,255,255,0.5)', fontSize: 15, marginTop: 4 },
  linksRow: { width: '100%', marginTop: 25 },
  socialBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: 12, 
    width: '100%', 
    height: 58, 
    backgroundColor: 'rgba(10,132,255,0.08)', 
    borderRadius: 18,
    borderWidth: 1.5,
  },
  socialText: { fontSize: 16, fontWeight: '700' },
  techRow: { flexDirection: 'row', alignItems: 'center', gap: 12, width: '100%', paddingVertical: 10 },
  techText: { color: 'rgba(255,255,255,0.6)', fontSize: 15, fontWeight: '600' },
  footerInfo: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 50 },
  footerText: { color: 'rgba(255,255,255,0.4)', fontSize: 12, fontWeight: '600' },
  copyrightTag: { textAlign: 'center', color: 'rgba(255,255,255,0.15)', fontSize: 11, fontWeight: '700', marginTop: 15, letterSpacing: 1 }
});

export default CreditosScreen;