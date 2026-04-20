import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Platform, StatusBar as RNStatusBar } from 'react-native';
import { ChevronLeft, ChevronRight, CheckCircle2, X } from 'lucide-react-native';
import { useTheme } from '../utils/ThemeContext';

const ModoPreparoScreen = ({ route, navigation }) => {
  const { passos, nome } = route.params;
  const { theme, isGlassActive } = useTheme();
  const [passoAtual, setPassoAtual] = useState(0);

  const progresso = ((passoAtual + 1) / passos.length) * 100;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.closeBtn, isGlassActive && { backgroundColor: theme.card }]}>
          <X color="#FFF" size={24} />
        </TouchableOpacity>
        <View style={styles.progressWrapper}>
          <View style={[styles.progressBase, { backgroundColor: isGlassActive ? theme.card : '#1C1C1E' }]}>
            <View style={[styles.progressBar, { width: `${progresso}%`, backgroundColor: theme.accent }]} />
          </View>
          <Text style={styles.stepCounter}>{passoAtual + 1}/{passos.length}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.recipeLabel}>{nome}</Text>
        <Text style={[styles.stepText, { color: theme.text }]}>{passos[passoAtual]}</Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.navBtn, { backgroundColor: isGlassActive ? theme.card : '#1C1C1E' }]} 
          onPress={() => passoAtual > 0 && setPassoAtual(passoAtual - 1)}
        >
          <ChevronLeft color={passoAtual === 0 ? "rgba(255,255,255,0.1)" : "#FFF"} size={32} />
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.actionBtn, { backgroundColor: passoAtual === passos.length - 1 ? '#32D74B' : theme.accent }]} 
          onPress={() => passoAtual < passos.length - 1 ? setPassoAtual(passoAtual + 1) : navigation.goBack()}
        >
          <Text style={styles.actionText}>{passoAtual === passos.length - 1 ? "CONCLUIR" : "PRÓXIMO"}</Text>
          {passoAtual === passos.length - 1 ? <CheckCircle2 color="#FFF" size={20} /> : <ChevronRight color="#FFF" size={20} />}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: Platform.OS === 'ios' ? 60 : RNStatusBar.currentHeight + 30, gap: 15 },
  closeBtn: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  progressWrapper: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  progressBase: { flex: 1, height: 6, borderRadius: 3, overflow: 'hidden' },
  progressBar: { height: '100%' },
  stepCounter: { color: 'rgba(255,255,255,0.4)', fontWeight: '700', fontSize: 13 },
  content: { flex: 1, justifyContent: 'center', paddingHorizontal: 30 },
  recipeLabel: { color: 'rgba(255,255,255,0.3)', fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 2, textAlign: 'center', marginBottom: 20 },
  stepText: { fontSize: 28, fontWeight: '700', textAlign: 'center', lineHeight: 40 },
  footer: { flexDirection: 'row', padding: 25, gap: 15, paddingBottom: 40 },
  navBtn: { width: 64, height: 64, borderRadius: 20, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  actionBtn: { flex: 1, height: 64, borderRadius: 20, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 },
  actionText: { color: '#FFF', fontSize: 18, fontWeight: '800' }
});

export default ModoPreparoScreen;