import React from 'react';
import { 
  StyleSheet, Text, View, Switch, TouchableOpacity, 
  Platform, StatusBar as RNStatusBar, ScrollView, Alert 
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import { 
  ChevronLeft, Moon, Sun, Monitor, 
  Database, Trash2, ShieldCheck 
} from 'lucide-react-native';

const ConfiguracoesScreen = ({ navigation }) => {
  // Puxando tudo do nosso Contexto
  const { isGlassActive, setIsGlassActive, currentTheme, setCurrentTheme, theme } = useTheme();

  const handleLimparDados = () => {
    Alert.alert(
      "Limpar Receitas",
      "Isso apagará todas as suas receitas autorais. Confirmar?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Apagar Tudo", style: "destructive", onPress: () => console.log("Dados limpos") }
      ]
    );
  };

  const SettingRow = ({ icon: Icon, title, sub, children }) => (
    <View style={styles.settingRow}>
      <View style={styles.settingInfo}>
        <View style={[styles.iconBox, { backgroundColor: isGlassActive ? 'rgba(10,132,255,0.1)' : '#2C2C2E' }]}>
          <Icon color={theme.accent} size={20} />
        </View>
        <View>
          <Text style={[styles.settingTitle, { color: theme.text }]}>{title}</Text>
          <Text style={styles.settingSub}>{sub}</Text>
        </View>
      </View>
      {children}
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()} 
          style={[styles.backBtn, { backgroundColor: isGlassActive ? 'rgba(255,255,255,0.05)' : '#1C1C1E' }]}
        >
          <ChevronLeft color="#FFF" size={28} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Preferências</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.sectionTitle}>Interface</Text>
        <View style={[styles.group, isGlassActive ? styles.glassBorder : styles.solidBorder]}>
          <SettingRow icon={Monitor} title="Liquid Glass" sub="Efeito de desfoque profundo">
            <Switch 
              value={isGlassActive} 
              onValueChange={setIsGlassActive} 
              trackColor={{ false: '#3A3A3C', true: '#32D74B' }}
              thumbColor="#FFF"
            />
          </SettingRow>
        </View>

        <Text style={styles.sectionTitle}>Tema Visual</Text>
        <View style={styles.themeGrid}>
          {[
            { id: 'dark', label: 'Dark', icon: Moon },
            { id: 'midnight', label: 'Midnight', icon: Sun }
          ].map(t => (
            <TouchableOpacity 
              key={t.id} 
              style={[
                styles.themeCard, 
                isGlassActive ? styles.glassBorder : styles.solidBorder,
                currentTheme === t.id && { borderColor: theme.accent, backgroundColor: `${theme.accent}15` }
              ]}
              onPress={() => setCurrentTheme(t.id)}
            >
              <t.icon color={currentTheme === t.id ? theme.accent : '#48484A'} size={24} />
              <Text style={[styles.themeLabel, currentTheme === t.id && { color: '#FFF' }]}>{t.label}</Text>
              {currentTheme === t.id && <View style={[styles.checkDot, { backgroundColor: '#32D74B' }]} />}
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Dados</Text>
        <View style={[styles.group, isGlassActive ? styles.glassBorder : styles.solidBorder]}>
          <SettingRow icon={Database} title="Armazenamento Local" sub="Sincronizado com Bytea Storage">
            <Text style={styles.statusOk}>Ativo</Text>
          </SettingRow>
          
          <View style={styles.sep} />
          
          <TouchableOpacity style={styles.settingRow} onPress={handleLimparDados}>
            <View style={styles.settingInfo}>
              <View style={[styles.iconBox, { backgroundColor: 'rgba(255,69,58,0.1)' }]}>
                <Trash2 color="#FF453A" size={20} />
              </View>
              <Text style={[styles.settingTitle, { color: '#FF453A' }]}>Limpar todas as receitas</Text>
            </View>
          </TouchableOpacity>
        </View>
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
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight + 20 : 60, 
    paddingBottom: 20 
  },
  headerTitle: { fontSize: 22, fontWeight: '800' },
  backBtn: { width: 44, height: 44, borderRadius: 16, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  scroll: { padding: 20 },
  sectionTitle: { color: 'rgba(255,255,255,0.3)', fontSize: 11, fontWeight: '900', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 15, marginLeft: 10 },
  
  group: { backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: 24, padding: 16, marginBottom: 30 },
  glassBorder: { borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)' },
  solidBorder: { borderWidth: 1, borderColor: '#2C2C2E', backgroundColor: '#1C1C1E' },
  
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  settingInfo: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  iconBox: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  settingTitle: { fontSize: 16, fontWeight: '600' },
  settingSub: { color: 'rgba(255,255,255,0.4)', fontSize: 12 },
  statusOk: { color: '#32D74B', fontWeight: '800', fontSize: 12 },
  sep: { height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginVertical: 12 },
  
  themeGrid: { flexDirection: 'row', gap: 15, marginBottom: 30 },
  themeCard: { 
    flex: 1, 
    backgroundColor: 'rgba(255,255,255,0.04)', 
    padding: 20, 
    borderRadius: 24, 
    alignItems: 'center', 
    gap: 10, 
    borderWidth: 1, 
    position: 'relative' 
  },
  themeLabel: { color: '#48484A', fontSize: 14, fontWeight: '700' },
  checkDot: { position: 'absolute', top: 12, right: 12, width: 8, height: 8, borderRadius: 4 }
});

export default ConfiguracoesScreen;