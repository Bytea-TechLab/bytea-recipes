import React, { useState, useCallback } from 'react';
import { 
  StyleSheet, Text, View, FlatList, TouchableOpacity, 
  ActivityIndicator, Platform, StatusBar as RNStatusBar 
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Plus, ChevronRight, Settings } from 'lucide-react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../utils/ThemeContext';
import { receitasMock } from '../data/receitasMock';
import { getReceitas } from '../storage/receitasStorage';

const HomeScreen = ({ navigation }) => {
  const { advancedAnimations, theme } = useTheme();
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

  const renderReceitaCard = ({ item, index }) => (
    <MotiView
      from={{ opacity: 0, scale: 0.5, translateY: 50 }}
      animate={{ opacity: 1, scale: 1, translateY: 0 }}
      transition={{
        type: 'spring',
        damping: advancedAnimations ? 8 : 15, // Menor damping = mais elástico/líquido
        stiffness: advancedAnimations ? 70 : 120,
        delay: index * 100,
      }}
    >
      <TouchableOpacity 
        style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          navigation.navigate('Receita', { receita: item });
        }}
        activeOpacity={0.7}
      >
        <View style={styles.cardContent}>
          <Text style={styles.recipeTitle}>{item.nome}</Text>
          <View style={styles.rowInfo}>
            <Text style={styles.recipeDetails}>
              {item.ingredientes.length} ing. • {item.passos.length} passos
            </Text>
            {item.criadoPorUsuario && <Text style={styles.userBadge}> • SUA</Text>}
          </View>
        </View>
        <ChevronRight color="#48484A" size={20} />
        <View style={[styles.indicator, { backgroundColor: item.criadoPorUsuario ? '#32D74B' : '#0A84FF' }]} />
      </TouchableOpacity>
    </MotiView>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>BYTEA RECIPES</Text>
          <Text style={styles.title}>Minhas Receitas</Text>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Configuracoes')}>
            <Settings color="#FFF" size={22} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('CriarReceita')}>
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
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight + 10 : 55 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', paddingHorizontal: 20, paddingBottom: 25 },
  greeting: { color: '#8E8E93', fontSize: 11, fontWeight: '900', letterSpacing: 1.5 },
  title: { fontSize: 32, fontWeight: '800', color: '#FFFFFF', letterSpacing: -1 },
  headerIcons: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  iconButton: { backgroundColor: '#1C1C1E', width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#38383A' },
  addButton: { backgroundColor: '#0A84FF', width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  listContainer: { paddingHorizontal: 20, paddingBottom: 50 },
  card: { borderRadius: 20, padding: 20, marginBottom: 16, flexDirection: 'row', alignItems: 'center', borderWidth: 1 },
  cardContent: { flex: 1 },
  rowInfo: { flexDirection: 'row', alignItems: 'center' },
  recipeTitle: { fontSize: 20, fontWeight: '700', color: '#FFFFFF', marginBottom: 6 },
  recipeDetails: { fontSize: 13, color: '#8E8E93', fontWeight: '600' },
  userBadge: { color: '#32D74B', fontSize: 13, fontWeight: '800' },
  indicator: { position: 'absolute', left: 0, top: '30%', height: '40%', width: 4, borderTopRightRadius: 4, borderBottomRightRadius: 4 },
});

export default HomeScreen;