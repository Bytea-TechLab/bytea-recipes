import React from 'react';
import { 
  StyleSheet, Text, View, Switch, TouchableOpacity, 
  Platform, StatusBar as RNStatusBar, ScrollView, Alert 
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import { ChevronLeft, Moon, Sun, Monitor, Database, Trash2 } from 'lucide-react-native';

const ConfiguracoesScreen = ({ navigation }) => {
  const { isGlassActive, setIsGlassActive, currentTheme, setCurrentTheme, theme } = useTheme();

  const handleLimparDados = () => {
    // Aplicação do Bytea Tone Language (BTL) para confirmações críticas
    Alert.alert(
      "Excluir todas as receitas?",
      "Essa ação não poderá ser desfeita.",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Excluir", style: "destructive", onPress: () => console.log("Dados limpos") }
      ]
    );
  };

  const SettingRow = ({ icon: Icon, title, sub, children }) => (
    <View style={styles.settingRow}>
      <View style={styles.settingInfo}>
        <View style={[styles.iconBox, { backgroundColor: isGlassActive ? 'rgba(10,132,255,0.1)' : theme.surface }]}>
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
          style={[styles.backBtn, { backgroundColor: isGlassActive ? theme.card : theme.surface }]}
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
              trackColor={{ false: '#3A3A3C', true: theme.colors.success }}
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
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Dados</Text>
        <View style={[styles.group, isGlassActive ? styles.glassBorder : styles.solidBorder]}>
          <SettingRow icon={Database} title="Armazenamento Local" sub="Sincronizado com Bytea Storage">
            <Text style={[styles.statusOk, { color: theme.colors.success }]}>Ativo</Text>
          </SettingRow>
          <View style={styles.sep} />
          <TouchableOpacity style={styles.settingRow} onPress={handleLimparDados}>
            <View style={styles.settingInfo}>
              <View style={[styles.iconBox, { backgroundColor: `${theme.colors.error}15` }]}>
                <Trash2 color={theme.colors.error} size={20} />
              </View>
              <Text style={[styles.settingTitle, { color: theme.colors.error }]}>Excluir todas as receitas</Text>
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
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', 
    paddingHorizontal: 24, // BSP: Margens laterais de 24dp[cite: 4]
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight + 24 : 64, 
    paddingBottom: 24 
  },
  headerTitle: { fontSize: 22, fontWeight: '800' },
  backBtn: { width: 48, height: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  scroll: { padding: 24 }, // BSP: Padronização de 24dp[cite: 4]
  sectionTitle: { color: 'rgba(255,255,255,0.4)', fontSize: 12, fontWeight: '900', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 16, marginLeft: 8 },
  group: { borderRadius: 24, padding: 16, marginBottom: 32 }, // BSP: Distância macro de 32dp[cite: 4]
  glassBorder: { borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)', backgroundColor: 'rgba(255,255,255,0.04)' },
  solidBorder: { borderWidth: 1, borderColor: '#2C2C2E', backgroundColor: '#111827' },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  settingInfo: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  iconBox: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  settingTitle: { fontSize: 16, fontWeight: '600' },
  settingSub: { color: 'rgba(255,255,255,0.4)', fontSize: 13, marginTop: 2 },
  statusOk: { fontWeight: '800', fontSize: 13 },
  sep: { height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginVertical: 16 },
  themeGrid: { flexDirection: 'row', gap: 16, marginBottom: 32 },
  themeCard: { flex: 1, padding: 24, borderRadius: 24, alignItems: 'center', gap: 12, borderWidth: 1 }
});

export default ConfiguracoesScreen;