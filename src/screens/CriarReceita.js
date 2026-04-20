import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, ScrollView, TextInput, 
  TouchableOpacity, SafeAreaView, KeyboardAvoidingView, 
  Platform, Alert, StatusBar as RNStatusBar 
} from 'react-native';
import { Plus, Trash2, Save, X } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { saveReceita, updateReceita } from '../storage/receitasStorage';

const CriarReceitaScreen = ({ route, navigation }) => {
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
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert("Erro", "Dê um nome à receita.");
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
    if (sucesso) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      navigation.popToTop();
    }
  };

  const removerPasso = (index) => {
    if (passos.length > 1) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      const novosPassos = passos.filter((_, i) => i !== index);
      setPassos(novosPassos);
    } else {
      Alert.alert("Aviso", "A receita precisa de pelo menos um passo.");
    }
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
          
          <View style={styles.header}>
            <TouchableOpacity 
              onPress={() => navigation.goBack()} 
              style={styles.headerBtn}
              hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
            >
              <X color="#FFF" size={26} />
            </TouchableOpacity>
            
            <Text style={styles.headerTitle}>{receitaParaEditar ? "Editar" : "Nova Receita"}</Text>
            
            <TouchableOpacity 
              onPress={handleSalvar} 
              style={styles.headerBtn}
              hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
            >
              <Save color="#0A84FF" size={26} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
            <Text style={styles.label}>NOME</Text>
            <TextInput
              style={styles.inputPrincipal}
              placeholder="Ex: Pizza"
              placeholderTextColor="#48484A"
              value={nome}
              onChangeText={setNome}
            />

            <View style={styles.sectionHeader}>
              <Text style={styles.label}>INGREDIENTES</Text>
              <TouchableOpacity onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                setIngredientes([...ingredientes, { nome: '', quantidade: '', unidade: '' }]);
              }}>
                <Plus color="#0A84FF" size={22} />
              </TouchableOpacity>
            </View>

            {ingredientes.map((item, index) => (
              <View key={index} style={styles.row}>
                <TextInput style={[styles.input, { flex: 3 }]} placeholder="Item" placeholderTextColor="#48484A" value={item.nome} onChangeText={(v) => {
                  const n = [...ingredientes]; n[index].nome = v; setIngredientes(n);
                }} />
                <TextInput style={[styles.input, { flex: 1 }]} placeholder="Qtd" keyboardType="numeric" placeholderTextColor="#48484A" value={item.quantidade.toString()} onChangeText={(v) => {
                  const n = [...ingredientes]; n[index].quantidade = v; setIngredientes(n);
                }} />
                <TouchableOpacity onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setIngredientes(ingredientes.filter((_, i) => i !== index));
                }}><Trash2 color="#FF453A" size={20} /></TouchableOpacity>
              </View>
            ))}

            <View style={styles.sectionHeader}>
              <Text style={styles.label}>PASSOS</Text>
              <TouchableOpacity onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                setPassos([...passos, '']);
              }}>
                <Plus color="#0A84FF" size={22} />
              </TouchableOpacity>
            </View>

            {passos.map((passo, index) => (
              <View key={index} style={styles.row}>
                <View style={styles.stepBadge}><Text style={styles.stepText}>{index + 1}</Text></View>
                <TextInput 
                  style={[styles.input, { flex: 1 }]} 
                  multiline 
                  placeholder="O que fazer?"
                  placeholderTextColor="#48484A"
                  value={passo} 
                  onChangeText={(v) => {
                    const n = [...passos]; n[index] = v; setPassos(n);
                  }} 
                />
                <TouchableOpacity onPress={() => removerPasso(index)}>
                  <Trash2 color="#FF453A" size={20} />
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    paddingTop: Platform.OS === 'ios' ? 20 : RNStatusBar.currentHeight + 25, 
    paddingBottom: 20,
    borderBottomWidth: 0.5, 
    borderBottomColor: '#1C1C1E' 
  },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: '700' },
  headerBtn: { 
    width: 44, 
    height: 44, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#1C1C1E', 
    borderRadius: 12
  },
  scrollContent: { padding: 20, paddingBottom: 50 },
  label: { color: '#8E8E93', fontSize: 11, fontWeight: '800', marginBottom: 10, letterSpacing: 1.5 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 30, marginBottom: 15 },
  inputPrincipal: { backgroundColor: '#1C1C1E', color: '#FFF', borderRadius: 12, padding: 18, fontSize: 18, borderWidth: 1, borderColor: '#38383A' },
  input: { backgroundColor: '#1C1C1E', color: '#FFF', borderRadius: 8, padding: 12, fontSize: 16, borderWidth: 1, borderColor: '#38383A' },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, gap: 10 },
  stepBadge: { backgroundColor: '#0A84FF', width: 26, height: 26, borderRadius: 13, justifyContent: 'center', alignItems: 'center' },
  stepText: { color: '#FFF', fontSize: 13, fontWeight: 'bold' }
});

export default CriarReceitaScreen;