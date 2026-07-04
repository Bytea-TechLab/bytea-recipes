import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, ScrollView, TouchableOpacity, 
  Platform, StatusBar as RNStatusBar, KeyboardAvoidingView, Alert 
} from 'react-native';
import { Plus, Trash2, X, Utensils, ListOrdered, Type } from 'lucide-react-native';
import { useTheme } from '../utils/ThemeContext';
import { saveReceita, updateReceita } from '../storage/receitasStorage';
import { ByteaInput } from '../components/ByteaInput';
import { ByteaButton } from '../components/ByteaButton';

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
      // BTL: Comunicação objetiva e humanizada, sem culpar o usuário[cite: 5]
      Alert.alert("Atenção", "Sua receita precisa de um nome antes de ser salva.");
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
      <Icon color={theme.accent} size={18} />
      <Text style={styles.label}>{title}</Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.headerBtn, { backgroundColor: isGlassActive ? theme.card : theme.surface }]}>
            <X color="#FFF" size={26} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.text }]}>
            {receitaParaEditar ? "Editar Receita" : "Nova Receita"}
          </Text>
          <View style={{ width: 44 }} /> 
        </View>

        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          
          <SectionHeader icon={Type} title="IDENTIFICAÇÃO" />
          <ByteaInput 
            placeholder="Nome da sua obra-prima..."
            value={nome}
            onChangeText={setNome}
          />

          <SectionHeader icon={Utensils} title="INGREDIENTES" />
          <View style={[styles.group, { backgroundColor: isGlassActive ? theme.card : theme.surface, borderColor: theme.border }]}>
            {ingredientes.map((item, index) => (
              <View key={index} style={styles.row}>
                <View style={{ flex: 1 }}>
                  <ByteaInput 
                    placeholder="Ingrediente (ex: Farinha)"
                    value={item.nome}
                    onChangeText={(v) => {
                      const n = [...ingredientes]; n[index].nome = v; setIngredientes(n);
                    }}
                  />
                </View>
                <TouchableOpacity style={styles.deleteIcon} onPress={() => setIngredientes(ingredientes.filter((_, i) => i !== index))}>
                  <Trash2 color={theme.colors.error} size={20} />
                </TouchableOpacity>
              </View>
            ))}
            {/* Componente oficial de botão com press scale e nomenclatura BTL[cite: 5, 6] */}
            <ByteaButton title="Adicionar Ingrediente" icon={Plus} onPress={() => setIngredientes([...ingredientes, { nome: '', quantidade: '', unidade: '' }])} variant="secondary" />
          </View>

          <SectionHeader icon={ListOrdered} title="PASSO A PASSO" />
          {passos.map((passo, index) => (
            <View key={index} style={[styles.stepGroup, { backgroundColor: isGlassActive ? theme.card : theme.surface, borderColor: theme.border }]}>
              <View style={styles.stepHeader}>
                <View style={[styles.stepNumber, { backgroundColor: theme.accent }]}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>
                <TouchableOpacity onPress={() => setPassos(passos.filter((_, i) => i !== index))}>
                  <Trash2 color={theme.colors.error} size={20} />
                </TouchableOpacity>
              </View>
              <ByteaInput 
                placeholder="Descreva este passo..."
                value={passo}
                onChangeText={(v) => {
                  const n = [...passos]; n[index] = v; setPassos(n);
                }}
                isMultiline={true}
              />
            </View>
          ))}
          
          <ByteaButton title="Adicionar Passo" icon={Plus} onPress={() => setPassos([...passos, ''])} variant="secondary" />

          {/* CTA Principal de salvamento na base, seguindo hierarquia estrutural BSP[cite: 4] */}
          <View style={{ marginTop: 40 }}>
            <ByteaButton title="Salvar Receita" onPress={handleSalvar} variant="primary" />
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', 
    paddingHorizontal: 24, paddingTop: Platform.OS === 'ios' ? 64 : RNStatusBar.currentHeight + 24, paddingBottom: 24 
  },
  headerTitle: { fontSize: 18, fontWeight: '800' },
  headerBtn: { width: 48, height: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  scroll: { paddingHorizontal: 24, paddingBottom: 64 }, // Espaçamento inferior estendido[cite: 4]
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 32, marginBottom: 16 },
  label: { color: 'rgba(255,255,255,0.4)', fontSize: 12, fontWeight: '900', letterSpacing: 1.5 },
  group: { borderRadius: 24, padding: 24, borderWidth: 1, marginBottom: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 8 },
  deleteIcon: { padding: 8, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  stepGroup: { borderRadius: 24, padding: 24, borderWidth: 1, marginBottom: 16 },
  stepHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  stepNumber: { width: 28, height: 28, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  stepNumberText: { color: '#FFF', fontSize: 13, fontWeight: '900' }
});

export default CriarReceitaScreen;