import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, ScrollView, TextInput, 
  TouchableOpacity, Platform, StatusBar as RNStatusBar, 
  KeyboardAvoidingView, Alert 
} from 'react-native';
import { Plus, Trash2, Save, X, Utensils, ListOrdered, Type } from 'lucide-react-native';
import { useTheme } from '../utils/ThemeContext';
import { saveReceita, updateReceita } from '../storage/receitasStorage';

const CriarReceitaScreen = ({ route, navigation }) => {
  const { theme, isGlassActive } = useTheme();
  const receitaParaEditar = route.params?.receitaParaEditar;

  const [nome, setNome] = useState('');
  const [ingredientes, setIngredientes] = useState([{ nome: '', quantidade: '', unidade: '' }]);
  const [passos, setPassos] = useState(['']);

  useEffect(() => {
    if (receitaParaEditar) {
      setNome(receitaParaEditar.nome);
      setIngredientes(receitaParaEditar.ingredientes);
      setPassos(receitaParaEditar.passos);
    }
  }, [receitaParaEditar]);

  const handleSalvar = async () => {
    if (!nome.trim()) {
      Alert.alert("Quase lá!", "Sua receita precisa de um nome.");
      return;
    }
    const dados = {
      id: receitaParaEditar ? receitaParaEditar.id : Date.now().toString(),
      nome: nome.trim(),
      ingredientes: ingredientes.filter(i => i.nome.trim() !== ''),
      passos: passos.filter(p => p.trim() !== ''),
      criadoPorUsuario: true
    };
    const sucesso = receitaParaEditar ? await updateReceita(dados) : await saveReceita(dados);
    if (sucesso) navigation.popToTop();
  };

  const SectionHeader = ({ icon: Icon, title }) => (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionTitleRow}>
        <Icon color={theme.accent} size={18} />
        <Text style={styles.label}>{title}</Text>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1 }}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.headerBtn, isGlassActive && { backgroundColor: theme.card }]}>
            <X color="#FFF" size={26} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.text }]}>
            {receitaParaEditar ? "Editar Receita" : "Nova Receita"}
          </Text>
          <TouchableOpacity onPress={handleSalvar} style={[styles.headerBtn, { backgroundColor: theme.accent }]}>
            <Save color="#FFF" size={24} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          
          <SectionHeader icon={Type} title="IDENTIFICAÇÃO" />
          <TextInput 
            style={[styles.inputLarge, { backgroundColor: isGlassActive ? theme.card : '#1C1C1E', borderColor: theme.border, color: theme.text }]} 
            placeholder="Nome da sua obra-prima..." 
            placeholderTextColor="rgba(255,255,255,0.2)"
            value={nome}
            onChangeText={setNome}
          />

          <SectionHeader icon={Utensils} title="INGREDIENTES" />
          <View style={[styles.group, { backgroundColor: isGlassActive ? theme.card : '#1C1C1E', borderColor: theme.border }]}>
            {ingredientes.map((item, index) => (
              <View key={index} style={styles.row}>
                <TextInput 
                  style={[styles.inputMinimal, { flex: 3 }]} 
                  placeholder="Item" 
                  placeholderTextColor="rgba(255,255,255,0.2)"
                  value={item.nome} 
                  onChangeText={(v) => {
                    const n = [...ingredientes]; n[index].nome = v; setIngredientes(n);
                  }} 
                />
                <TextInput 
                  style={[styles.inputMinimal, { flex: 1, textAlign: 'center' }]} 
                  placeholder="Qtd" 
                  keyboardType="numeric"
                  placeholderTextColor="rgba(255,255,255,0.2)"
                  value={item.quantidade.toString()} 
                  onChangeText={(v) => {
                    const n = [...ingredientes]; n[index].quantidade = v; setIngredientes(n);
                  }} 
                />
                <TouchableOpacity onPress={() => setIngredientes(ingredientes.filter((_, i) => i !== index))}>
                  <Trash2 color="#FF453A" size={18} />
                </TouchableOpacity>
              </View>
            ))}
            <TouchableOpacity 
              style={[styles.addItemBtn, { marginTop: 10 }]} 
              onPress={() => setIngredientes([...ingredientes, { nome: '', quantidade: '', unidade: '' }])}
            >
              <Plus color={theme.accent} size={18} />
              <Text style={[styles.addItemText, { color: theme.accent }]}>Adicionar Ingrediente</Text>
            </TouchableOpacity>
          </View>

          <SectionHeader icon={ListOrdered} title="PASSO A PASSO" />
          {passos.map((passo, index) => (
            <View key={index} style={[styles.stepGroup, { backgroundColor: isGlassActive ? theme.card : '#1C1C1E', borderColor: theme.border }]}>
              <View style={styles.stepHeader}>
                <View style={[styles.stepNumber, { backgroundColor: theme.accent }]}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>
                <TouchableOpacity onPress={() => setPassos(passos.filter((_, i) => i !== index))}>
                  <Trash2 color="#FF453A" size={18} />
                </TouchableOpacity>
              </View>
              <TextInput 
                style={[styles.inputArea, { color: theme.text }]} 
                multiline 
                placeholder="Descreva este passo..."
                placeholderTextColor="rgba(255,255,255,0.2)"
                value={passo} 
                onChangeText={(v) => {
                  const n = [...passos]; n[index] = v; setPassos(n);
                }} 
              />
            </View>
          ))}
          
          <TouchableOpacity 
            style={[styles.addStepFull, { borderColor: theme.accent }]} 
            onPress={() => setPassos([...passos, ''])}
          >
            <Plus color={theme.accent} size={22} />
            <Text style={[styles.addStepFullText, { color: theme.accent }]}>Novo Passo</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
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
  headerTitle: { fontSize: 18, fontWeight: '800', letterSpacing: -0.5 },
  headerBtn: { 
    width: 44, 
    height: 44, 
    borderRadius: 14, 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderWidth: 1, 
    borderColor: 'rgba(255,255,255,0.1)' 
  },
  scroll: { paddingHorizontal: 24, paddingBottom: 50 },
  sectionHeader: { marginTop: 25, marginBottom: 12 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  label: { color: 'rgba(255,255,255,0.4)', fontSize: 11, fontWeight: '900', letterSpacing: 1.5 },
  inputLarge: { borderRadius: 18, padding: 20, fontSize: 18, fontWeight: '600', borderWidth: 1 },
  group: { borderRadius: 24, padding: 16, borderWidth: 1 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, gap: 12, borderBottomWidth: 0.5, borderBottomColor: 'rgba(255,255,255,0.05)' },
  inputMinimal: { color: '#FFF', fontSize: 16, paddingVertical: 8 },
  addItemBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 10 },
  addItemText: { fontWeight: '700', fontSize: 14 },
  stepGroup: { borderRadius: 20, padding: 16, borderWidth: 1, marginBottom: 12 },
  stepHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  stepNumber: { width: 24, height: 24, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  stepNumberText: { color: '#FFF', fontSize: 12, fontWeight: '900' },
  inputArea: { fontSize: 16, lineHeight: 22, minHeight: 60, textAlignVertical: 'top' },
  addStepFull: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: 10, 
    padding: 20, 
    borderRadius: 20, 
    borderStyle: 'dashed', 
    borderWidth: 2, 
    marginTop: 10 
  },
  addStepFullText: { fontWeight: '800', fontSize: 16 }
});

export default CriarReceitaScreen;