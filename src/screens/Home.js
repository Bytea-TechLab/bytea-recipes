import React, { useState, useCallback } from 'react';
import { 
  StyleSheet, Text, View, FlatList, TouchableOpacity, 
  SafeAreaView, ActivityIndicator 
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Plus, ChevronRight, Settings } from 'lucide-react-native';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { receitasMock } from '../data/receitasMock';
import { getReceitas } from '../storage/receitasStorage';

const HomeScreen = ({ navigation }) => {
  const [receitasUsuario, setReceitasUsuario] = useState([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const carregarDados = async () => {
        const salvas = await getReceitas();
        setReceitasUsuario(salvas);
        setLoading(false);
      };
      carregarDados();
    }, [])
  );

  const todasAsReceitas = [...receitasMock, ...receitasUsuario];

  const handlePress = (item) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate('Receita', { receita: item });
  };

  const renderReceitaCard = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => handlePress(item)}
      activeOpacity={0.8}
    >
      <View style={styles.cardContent}>
        <Text style={styles.recipeTitle}>{item.nome}</Text>
        <Text style={styles.recipeDetails}>
          {item.ingredientes.length} ingredientes • {item.passos.length} passos
          {item.criadoPorUsuario && <Text style={styles.userBadge}>  • SUA</Text>}
        </Text>
      </View>
      <ChevronRight color="#8E8E93" size={20} />
      {/* Indicador lateral sutil */}
      <View style={[styles.indicator, { backgroundColor: item.criadoPorUsuario ? '#32D74B' : '#0A84FF' }]} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Bem-vindo ao</Text>
          <Text style={styles.title}>Bytea Recipes</Text>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity 
            style={styles.iconButton} 
            onPress={() => {
              Haptics.selectionAsync();
              navigation.navigate('Configuracoes'); // Vamos criar esta tela
            }}
          >
            <Settings color="#FFF" size={22} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              navigation.navigate('CriarReceita');
            }}
          >
            <Plus color="#FFFFFF" size={24} />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={todasAsReceitas}
        keyExtractor={(item) => item.id}
        renderItem={renderReceitaCard}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhuma receita encontrada.</Text>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', padding: 20, paddingTop: 10 },
  greeting: { color: '#8E8E93', fontSize: 14, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1 },
  title: { fontSize: 32, fontWeight: '800', color: '#FFFFFF', letterSpacing: -1 },
  headerIcons: { flexDirection: 'row', gap: 15, alignItems: 'center' },
  iconButton: { backgroundColor: '#1C1C1E', width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#38383A' },
  addButton: { backgroundColor: '#0A84FF', width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  listContainer: { paddingHorizontal: 20, paddingBottom: 20, paddingTop: 10 },
  card: { backgroundColor: '#1C1C1E', borderRadius: 16, padding: 20, marginBottom: 15, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#38383A', overflow: 'hidden' },
  indicator: { position: 'absolute', left: 0, top: '50%', height: 30, width: 4, borderTopRightRadius: 4, borderBottomRightRadius: 4, transform: [{ translateY: -15 }] },
  cardContent: { flex: 1 },
  recipeTitle: { fontSize: 19, fontWeight: '700', color: '#FFFFFF', marginBottom: 6 },
  recipeDetails: { fontSize: 13, color: '#8E8E93', fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  userBadge: { color: '#32D74B' },
});

export default HomeScreen;