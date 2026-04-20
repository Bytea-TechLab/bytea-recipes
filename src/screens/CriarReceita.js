import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, ScrollView, TextInput, 
  TouchableOpacity, SafeAreaView, KeyboardAvoidingView, 
  Platform, Alert 
} from 'react-native';
import { Plus, Trash2, Save, X } from 'lucide-react-native';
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

  const adicionarIngrediente = () => setIngredientes([...ingredientes, { nome: '', quantidade: '', unidade: '' }]);
  
  const atualizarIngrediente = (index, campo, valor) => {
    const novos = [...ingredientes];
    novos[index][campo] = valor;
    setIngredientes(novos);
  };

  const removerIngrediente = (index) => {
    if (ingredientes.length > 1) setIngredientes(ingredientes.filter((_, i) => i !== index));
  };

  const adicionarPasso = () => setPassos([...passos, '']);
  
  const atualizarPasso = (index, valor) => {
    const novos = [...passos];
    novos[index] = valor;
    setPassos(novos);
  };

  const removerPasso = (index) => {
    if (passos.length > 1) setPassos(passos.filter((_, i) => i !== index));
  };

  const handleSalvar = async () => {
    if (!nome.trim()) {
      Alert.alert("Erro", "A receita precisa de um nome.");
      return;
    }

    const receitaDados = {
      id: receitaParaEditar ? receitaParaEditar.id : Date.now().toString(),
      nome: nome.trim(),
      ingredientes: ingredientes.filter(i => i.nome.trim() !== ''),
      passos: passos.filter(p => p.trim() !== ''),
      criadoPorUsuario: true
    };

    const sucesso = receitaParaEditar 
      ? await updateReceita(receitaDados) 
      : await saveReceita(receitaDados);

    if (sucesso) {
      // Se editou, volta para a Home para resetar o stack (ou volta 2 telas)
      navigation.popToTop();
    } else {
      Alert.alert("Erro", "Não foi possível salvar a receita.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
                <X color="#FFF" size={24} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>{receitaParaEditar ? "Editar Receita" : "Nova Receita"}</Text>
            <View style={{ width: 24 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.label}>NOME DA RECEITA</Text>
          <TextInput
            style={styles.inputPrincipal}
            placeholder="Ex: Panqueca Americana"
            placeholderTextColor="#48484A"
            value={nome}
            onChangeText={setNome}
          />

          <View style={styles.sectionHeader}>
            <Text style={styles.label}>INGREDIENTES</Text>
            <TouchableOpacity onPress={adicionarIngrediente} style={styles.plusCircle}><Plus color="#FFF" size={18} /></TouchableOpacity>
          </View>

          {ingredientes.map((item, index) => (
            <View key={index} style={styles.row}>
              <TextInput
                style={[styles.input, { flex: 3 }]}
                placeholder="Item"
                placeholderTextColor="#48484A"
                value={item.nome}
                onChangeText={(v) => atualizarIngrediente(index, 'nome', v)}
              />
              <TextInput
                style={[styles.input, { flex: 1.2 }]}
                placeholder="Qtd"
                placeholderTextColor="#48484A"
                keyboardType="numeric"
                value={item.quantidade.toString()}
                onChangeText={(v) => atualizarIngrediente(index, 'quantidade', v)}
              />
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="Un"
                placeholderTextColor="#48484A"
                value={item.unidade}
                onChangeText={(v) => atualizarIngrediente(index, 'unidade', v)}
              />
              <TouchableOpacity onPress={() => removerIngrediente(index)} style={styles.trashBtn}><Trash2 color="#FF453A" size={18} /></TouchableOpacity>
            </View>
          ))}

          <View style={styles.sectionHeader}>
            <Text style={styles.label}>PASSO A PASSO</Text>
            <TouchableOpacity onPress={adicionarPasso} style={styles.plusCircle}><Plus color="#FFF" size={18} /></TouchableOpacity>
          </View>

          {passos.map((passo, index) => (
            <View key={index} style={styles.row}>
              <View style={styles.stepBadge}><Text style={styles.stepNumberText}>{index + 1}</Text></View>
              <TextInput
                style={[styles.input, { flex: 1, minHeight: 45 }]}
                placeholder="O que fazer?"
                placeholderTextColor="#48484A"
                multiline
                value={passo}
                onChangeText={(v) => atualizarPasso(index, v)}
              />
              <TouchableOpacity onPress={() => removerPasso(index)} style={styles.trashBtn}><Trash2 color="#FF453A" size={18} /></TouchableOpacity>
            </View>
          ))}
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.saveButton} onPress={handleSalvar}>
            <Save color="#FFF" size={20} />
            <Text style={styles.saveButtonText}>{receitaParaEditar ? "SALVAR ALTERAÇÕES" : "CRIAR RECEITA"}</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 0.5, borderBottomColor: '#38383A' },
  headerTitle: { color: '#FFF', fontSize: 17, fontWeight: '700' },
  scrollContent: { padding: 20, paddingBottom: 120 },
  label: { color: '#8E8E93', fontSize: 11, fontWeight: '800', marginBottom: 10, letterSpacing: 1.5 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 30, marginBottom: 15 },
  inputPrincipal: { backgroundColor: '#1C1C1E', color: '#FFF', borderRadius: 10, padding: 18, fontSize: 18, fontWeight: '600', borderWidth: 1, borderColor: '#38383A' },
  input: { backgroundColor: '#1C1C1E', color: '#FFF', borderRadius: 8, padding: 12, fontSize: 16, borderWidth: 1, borderColor: '#38383A' },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, gap: 8 },
  plusCircle: { backgroundColor: '#0A84FF', width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  stepBadge: { backgroundColor: '#3A3A3C', width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  stepNumberText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  trashBtn: { padding: 5 },
  footer: { position: 'absolute', bottom: 0, width: '100%', padding: 20, backgroundColor: 'rgba(0,0,0,0.95)' },
  saveButton: { backgroundColor: '#32D74B', flexDirection: 'row', height: 58, borderRadius: 16, justifyContent: 'center', alignItems: 'center', gap: 10 },
  saveButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold', letterSpacing: 0.5 },
});

export default CriarReceitaScreen;