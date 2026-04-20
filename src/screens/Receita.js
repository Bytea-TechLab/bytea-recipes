import React, { useState } from 'react';
import { 
  StyleSheet, Text, View, ScrollView, TouchableOpacity, 
  Alert, Platform, StatusBar as RNStatusBar 
} from 'react-native';
import { Play, Trash2, Edit3, ChevronLeft } from 'lucide-react-native';
import { useTheme } from '../utils/ThemeContext';
import { deleteReceita } from '../storage/receitasStorage';

const ReceitaScreen = ({ route, navigation }) => {
  const { receita } = route.params;
  const { theme, isGlassActive } = useTheme();
  const [escala, setEscala] = useState(1);

  const cardStyle = [
    styles.card,
    isGlassActive ? { backgroundColor: theme.card, borderColor: theme.border } : { backgroundColor: '#1C1C1E', borderColor: '#2C2C2E' }
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.topActions}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()} 
          style={[styles.actionBtn, isGlassActive && { backgroundColor: theme.card }]}
        >
          <ChevronLeft color="#FFF" size={28} />
        </TouchableOpacity>
        
        {receita.criadoPorUsuario && (
          <View style={{ flexDirection: 'row', gap: 15 }}>
            <TouchableOpacity 
              onPress={() => navigation.navigate('CriarReceita', { receitaParaEditar: receita })}
              style={[styles.actionBtn, isGlassActive && { backgroundColor: theme.card }]}
            >
              <Edit3 color={theme.accent} size={22} />
            </TouchableOpacity>
            <TouchableOpacity 
                onPress={() => Alert.alert("Excluir", "Deseja apagar?", [{text: "Não"}, {text: "Sim", onPress: () => {deleteReceita(receita.id); navigation.goBack()}}])}
                style={[styles.actionBtn, isGlassActive && { backgroundColor: theme.card }]}
            >
              <Trash2 color="#FF453A" size={22} />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.title, { color: theme.text }]}>{receita.nome}</Text>
        
        <View style={styles.scaleContainer}>
          <Text style={styles.sectionLabel}>Ingredientes</Text>
          <View style={[styles.buttonGroup, { backgroundColor: isGlassActive ? theme.card : '#1C1C1E' }]}>
            {[1, 2, 3].map((f) => (
              <TouchableOpacity key={f} style={[styles.sBtn, escala === f && { backgroundColor: theme.accent }]} onPress={() => setEscala(f)}>
                <Text style={[styles.sText, escala === f && { color: '#FFF' }]}>{f}x</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={cardStyle}>
          {receita.ingredientes.map((ing, i) => (
            <View key={i} style={[styles.row, { borderBottomColor: theme.border }]}>
              <Text style={[styles.ingText, { color: theme.text }]}>{ing.nome}</Text>
              <Text style={[styles.ingQty, { color: theme.accent }]}>{(ing.quantidade * escala)} {ing.unidade}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.startButton, { backgroundColor: theme.accent }]}
          onPress={() => navigation.navigate('ModoPreparo', { passos: receita.passos, nome: receita.nome })}
        >
          <Play color="#FFF" size={20} fill="#FFF" />
          <Text style={styles.startButtonText}>INICIAR MODO COZINHAR</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  topActions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: Platform.OS === 'ios' ? 50 : RNStatusBar.currentHeight + 20, paddingBottom: 15 },
  actionBtn: { width: 44, height: 44, backgroundColor: '#1C1C1E', borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 120 },
  title: { fontSize: 34, fontWeight: '800', marginBottom: 25, letterSpacing: -0.5 },
  sectionLabel: { color: 'rgba(255,255,255,0.4)', fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1 },
  scaleContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  buttonGroup: { flexDirection: 'row', borderRadius: 10, padding: 2 },
  sBtn: { paddingHorizontal: 18, paddingVertical: 8, borderRadius: 8 },
  sText: { color: 'rgba(255,255,255,0.4)', fontWeight: '700' },
  card: { borderRadius: 24, padding: 20, borderWidth: 1 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 0.5 },
  ingText: { fontSize: 17 },
  ingQty: { fontSize: 17, fontWeight: '700' },
  footer: { position: 'absolute', bottom: 0, width: '100%', padding: 25 },
  startButton: { flexDirection: 'row', height: 60, borderRadius: 20, justifyContent: 'center', alignItems: 'center', gap: 10 },
  startButtonText: { color: '#FFF', fontSize: 17, fontWeight: '800' }
});

export default ReceitaScreen;