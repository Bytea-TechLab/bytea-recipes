import React, { useState, useCallback } from 'react';
import { 
  StyleSheet, Text, View, FlatList, TouchableOpacity, 
  SafeAreaView, ActivityIndicator, Platform, StatusBar as RNStatusBar 
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Plus, ChevronRight, Settings } from 'lucide-react-native';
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
          {item.ingredientes.length} ing. • {item.passos.length} passos
          {item.criadoPorUsuario && <Text style={styles.userBadge}>  • SUA</Text>}
        </Text>
      </View>
      <ChevronRight color="#48484A" size={20} />
      <View style={[styles.indicator, { backgroundColor: item.criadoPorUsuario ? '#32D74B' : '#0A84FF' }]} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>BYTEA RECIPES</Text>
            <Text style={styles.title}>Minhas Receitas</Text>
          </View>
          <View style={styles.headerIcons}>
            <TouchableOpacity 
              style={styles.iconButton} 
              onPress={() => {
                Haptics.selectionAsync();
                navigation.navigate('Configuracoes');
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

        {loading ? (
          <ActivityIndicator color="#0A84FF" style={{ marginTop: 50 }} />
        ) : (
          <FlatList
            data={todasAsReceitas}
            keyExtractor={(item) => item.id}
            renderItem={renderReceitaCard}
            contentContainerStyle={styles.listContainer}
            ListEmptyComponent={
              <Text style={styles.emptyText}>Nenhuma receita encontrada.</Text>
            }
          />
        )}
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#000000',
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 0 
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'flex-end', 
    paddingHorizontal: 20, 
    paddingBottom: 20,
    paddingTop: 10 
  },
  greeting: { color: '#8E8E93', fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  title: { fontSize: 32, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.5 },
  headerIcons: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  iconButton: { backgroundColor: '#1C1C1E', width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#38383A' },
  addButton: { backgroundColor: '#0A84FF', width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  listContainer: { paddingHorizontal: 20, paddingBottom: 40 },
  card: { backgroundColor: '#1C1C1E', borderRadius: 16, padding: 20, marginBottom: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#38383A' },
  indicator: { position: 'absolute', left: 0, top: '25%', height: '50%', width: 4, borderTopRightRadius: 4, borderBottomRightRadius: 4 },
  cardContent: { flex: 1 },
  recipeTitle: { fontSize: 19, fontWeight: '700', color: '#FFFFFF', marginBottom: 4 },
  recipeDetails: { fontSize: 13, color: '#8E8E93', fontWeight: '600' },
  userBadge: { color: '#32D74B' },
  emptyText: { color: '#8E8E93', textAlign: 'center', marginTop: 50 },
});

export default HomeScreen;