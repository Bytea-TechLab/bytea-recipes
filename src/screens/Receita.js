import React, { useState } from 'react';
import { 
  StyleSheet, Text, View, ScrollView, TouchableOpacity, 
  SafeAreaView, Alert, Platform, StatusBar as RNStatusBar 
} from 'react-native';
import { Play, Trash2, Edit3, ChevronLeft } from 'lucide-react-native';
import { deleteReceita } from '../storage/receitasStorage';

const ReceitaScreen = ({ route, navigation }) => {
  const { receita } = route.params;
  const [escala, setEscala] = useState(1);

  const confirmarExclusao = () => {
    Alert.alert(
      "Excluir Receita",
      "Tem certeza?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Excluir", style: "destructive", onPress: async () => {
          await deleteReceita(receita.id);
          navigation.navigate('Home');
        }}
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* HEADER SEGURO */}
      <View style={styles.topActions}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()} 
          style={styles.actionBtn}
          hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
        >
          <ChevronLeft color="#FFF" size={28} />
        </TouchableOpacity>
        
        {receita.criadoPorUsuario && (
          <View style={{ flexDirection: 'row', gap: 15 }}>
            <TouchableOpacity 
              onPress={() => navigation.navigate('CriarReceita', { receitaParaEditar: receita })}
              style={styles.actionBtn}
            >
              <Edit3 color="#0A84FF" size={22} />
            </TouchableOpacity>
            <TouchableOpacity onPress={confirmarExclusao} style={styles.actionBtn}>
              <Trash2 color="#FF453A" size={22} />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>{receita.nome}</Text>
        
        <View style={styles.scaleContainer}>
          <Text style={styles.sectionLabel}>Ingredientes</Text>
          <View style={styles.buttonGroup}>
            {[1, 2, 3].map((f) => (
              <TouchableOpacity key={f} style={[styles.sBtn, escala === f && styles.sBtnActive]} onPress={() => setEscala(f)}>
                <Text style={[styles.sText, escala === f && styles.sTextActive]}>{f}x</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          {receita.ingredientes.map((ing, i) => (
            <View key={i} style={styles.row}>
              <Text style={styles.ingText}>{ing.nome}</Text>
              <Text style={styles.ingQty}>{(ing.quantidade * escala)} {ing.unidade}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.startButton}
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
  container: { flex: 1, backgroundColor: '#000' },
  topActions: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20,
    // Garante distância segura do relógio/notch
    paddingTop: Platform.OS === 'ios' ? 50 : RNStatusBar.currentHeight + 20, 
    paddingBottom: 15,
  },
  actionBtn: { width: 44, height: 44, backgroundColor: '#1C1C1E', borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 120 },
  title: { fontSize: 34, fontWeight: '800', color: '#FFF', marginBottom: 25, letterSpacing: -0.5 },
  sectionLabel: { color: '#8E8E93', fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1 },
  scaleContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  buttonGroup: { flexDirection: 'row', backgroundColor: '#1C1C1E', borderRadius: 10, padding: 2 },
  sBtn: { paddingHorizontal: 18, paddingVertical: 8, borderRadius: 8 },
  sBtnActive: { backgroundColor: '#3A3A3C' },
  sText: { color: '#8E8E93', fontWeight: '700' },
  sTextActive: { color: '#FFF' },
  card: { backgroundColor: '#1C1C1E', borderRadius: 16, padding: 20, borderWidth: 1, borderColor: '#38383A' },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 0.5, borderBottomColor: '#38383A' },
  ingText: { color: '#FFF', fontSize: 17 },
  ingQty: { color: '#0A84FF', fontSize: 17, fontWeight: '700' },
  footer: { position: 'absolute', bottom: 0, width: '100%', padding: 25, backgroundColor: 'rgba(0,0,0,0.9)' },
  startButton: { backgroundColor: '#0A84FF', flexDirection: 'row', height: 60, borderRadius: 18, justifyContent: 'center', alignItems: 'center', gap: 10 },
  startButtonText: { color: '#FFF', fontSize: 17, fontWeight: '800' }
});

export default ReceitaScreen;