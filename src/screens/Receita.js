import React, { useState } from 'react';
import { 
  StyleSheet, Text, View, ScrollView, TouchableOpacity, 
  SafeAreaView, Alert 
} from 'react-native';
import { Play, Trash2, Edit3, ChevronLeft } from 'lucide-react-native';
import { deleteReceita } from '../storage/receitasStorage';

const ReceitaScreen = ({ route, navigation }) => {
  const { receita } = route.params;
  const [escala, setEscala] = useState(1);

  const confirmarExclusao = () => {
    Alert.alert(
      "Excluir Receita",
      "Tem certeza que deseja apagar esta receita?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Excluir", 
          style: "destructive", 
          onPress: async () => {
            await deleteReceita(receita.id);
            navigation.navigate('Home');
          } 
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header de Ações */}
      <View style={styles.topActions}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft color="#FFF" size={28} />
        </TouchableOpacity>
        
        {receita.criadoPorUsuario && (
          <View style={styles.rightActions}>
            <TouchableOpacity onPress={() => navigation.navigate('CriarReceita', { receitaParaEditar: receita })}>
              <Edit3 color="#0A84FF" size={24} />
            </TouchableOpacity>
            <TouchableOpacity onPress={confirmarExclusao}>
              <Trash2 color="#FF453A" size={24} />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>{receita.nome}</Text>
        
        <View style={styles.scaleContainer}>
          <Text style={styles.sectionTitle}>Ingredientes</Text>
          <View style={styles.buttonGroup}>
            {[1, 2, 3].map((factor) => (
              <TouchableOpacity
                key={factor}
                style={[styles.scaleButton, escala === factor && styles.scaleButtonActive]}
                onPress={() => setEscala(factor)}
              >
                <Text style={[styles.scaleText, escala === factor && styles.scaleTextActive]}>{factor}x</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          {receita.ingredientes.map((ing, index) => (
            <View key={index} style={styles.ingredienteRow}>
              <Text style={styles.ingredienteText}>{ing.nome}</Text>
              <Text style={styles.ingredienteQuantidade}>
                {(ing.quantidade * escala)} {ing.unidade}
              </Text>
            </View>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Resumo do Preparo</Text>
        <View style={styles.card}>
          <Text style={styles.resumoText}>
            Esta receita possui {receita.passos.length} passos detalhados. Use o modo guiado para cozinhar com precisão.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.startButton}
          onPress={() => navigation.navigate('ModoPreparo', { passos: receita.passos, nome: receita.nome })}
        >
          <Play color="#FFFFFF" size={20} fill="#FFFFFF" />
          <Text style={styles.startButtonText}>INICIAR MODO COZINHAR</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  topActions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 15, paddingVertical: 10 },
  rightActions: { flexDirection: 'row', gap: 20 },
  scrollContent: { padding: 20, paddingBottom: 100 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#FFF', marginBottom: 20, letterSpacing: -0.5 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#8E8E93', textTransform: 'uppercase', marginBottom: 12, letterSpacing: 1 },
  scaleContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  buttonGroup: { flexDirection: 'row', backgroundColor: '#1C1C1E', borderRadius: 8, padding: 2 },
  scaleButton: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 6 },
  scaleButtonActive: { backgroundColor: '#3A3A3C' },
  scaleText: { color: '#8E8E93', fontWeight: '600' },
  scaleTextActive: { color: '#FFF' },
  card: { backgroundColor: '#1C1C1E', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#38383A' },
  ingredienteRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: '#38383A' },
  ingredienteText: { color: '#FFF', fontSize: 16 },
  ingredienteQuantidade: { color: '#0A84FF', fontSize: 16, fontWeight: '600' },
  resumoText: { color: '#8E8E93', lineHeight: 22, fontSize: 15 },
  footer: { position: 'absolute', bottom: 0, width: '100%', padding: 20, backgroundColor: 'rgba(0,0,0,0.85)' },
  startButton: { backgroundColor: '#0A84FF', flexDirection: 'row', height: 58, borderRadius: 16, justifyContent: 'center', alignItems: 'center', gap: 10 },
  startButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold', letterSpacing: 0.5 },
});

export default ReceitaScreen;