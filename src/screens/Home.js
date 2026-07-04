import React, { useState, useCallback } from 'react';
import { 
  StyleSheet, Text, View, FlatList, TouchableOpacity, 
  Platform, StatusBar as RNStatusBar, ActivityIndicator 
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Plus, ChevronRight, Settings, Clock, ChefHat } from 'lucide-react-native';
import { useTheme } from '../utils/ThemeContext';
import { receitasMock } from '../data/receitasMock';
import { getReceitas } from '../storage/receitasStorage';

const HomeScreen = ({ navigation }) => {
  const { isGlassActive, theme } = useTheme();
  const [receitasUsuario, setReceitasUsuario] = useState([]);
  const [loading, setLoading] = useState(true);

  // Carrega as receitas toda vez que a tela ganha foco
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

  const renderReceitaCard = ({ item }) => {
    // Lógica de transparência baseada na configuração Liquid Glass
    const dynamicCardStyle = {
      backgroundColor: isGlassActive ? theme.card : theme.surface,
      borderColor: isGlassActive ? theme.border : 'rgba(255,255,255,0.05)',
    };

    return (
      <TouchableOpacity 
        style={[styles.card, dynamicCardStyle]}
        onPress={() => navigation.navigate('Receita', { receita: item })}
        activeOpacity={0.6}
      >
        <View style={styles.cardContent}>
          <View style={styles.titleRow}>
            <Text style={[styles.recipeTitle, { color: theme.text }]} numberOfLines={2}>
              {item.nome}
            </Text>
            {item.criadoPorUsuario && (
              <View style={styles.userBadge}>
                  <Text style={styles.userBadgeText}>AUTORAL</Text>
              </View>
            )}
          </View>
          
          <View style={styles.cardFooter}>
            <View style={styles.infoTag}>
              <Clock color="rgba(255,255,255,0.4)" size={14} />
              <Text style={styles.infoText}>{item.tempo || '30'} min</Text>
            </View>
            <View style={styles.infoTag}>
              <ChefHat color="rgba(255,255,255,0.4)" size={14} />
              <Text style={styles.infoText}>{item.ingredientes?.length || 0} itens</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.arrowCircle}>
          <ChevronRight color="rgba(255,255,255,0.4)" size={16} strokeWidth={3} />
        </View>
        {/* Linha lateral brilhante que segue a cor de sucesso ou acento */}
        <View style={[styles.glowLine, { backgroundColor: item.criadoPorUsuario ? theme.colors.success : theme.accent }]} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.topBar}>
        
        {/* LOGO INTERATIVO - LEVA PARA PÁGINA DE CRÉDITOS */}
        <TouchableOpacity 
          activeOpacity={0.7} 
          onPress={() => navigation.navigate('Creditos')}
          style={styles.brandContainer}
        >
          <Text style={styles.brandName}>BYTEA</Text>
          <Text style={[styles.brandSub, { color: theme.accent }]}>RECIPES</Text>
        </TouchableOpacity>
        
        {/* HUB DE AÇÕES RÁPIDAS */}
        <View style={[styles.actionHub, { backgroundColor: isGlassActive ? 'rgba(255,255,255,0.05)' : theme.surface }]}>
            <TouchableOpacity 
              style={styles.hubBtn} 
              onPress={() => navigation.navigate('Configuracoes')}
            >
                <Settings color="#FFF" size={20} />
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.hubBtn, { backgroundColor: theme.accent }]} 
              onPress={() => navigation.navigate('CriarReceita')}
            >
                <Plus color="#FFF" size={24} strokeWidth={3} />
            </TouchableOpacity>
        </View>
      </View>

      {loading ? (
        <ActivityIndicator color={theme.accent} style={{ marginTop: 56 }} />
      ) : (
        <FlatList
          data={todasAsReceitas}
          keyExtractor={(item) => item.id}
          renderItem={renderReceitaCard}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <Text style={styles.sectionTitle}>Sua Coleção Particular</Text>
          }
          // INTEGRAÇÃO DO EMPTY STATE CORPORATIVO
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <ChefHat color="rgba(255,255,255,0.2)" size={64} style={{ marginBottom: 16 }} />
              <Text style={[styles.emptyTitle, { color: theme.text }]}>Sua cozinha está vazia</Text>
              <Text style={styles.emptySub}>Você ainda não criou nenhuma receita. Quando criar a primeira, ela aparecerá aqui.</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    // Espaçamento respeitando as leis do BDL
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight + 16 : 56 
  },
  topBar: { 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', 
    paddingHorizontal: 24, marginBottom: 32 
  },
  brandContainer: { alignItems: 'flex-start', paddingVertical: 4 },
  brandName: { color: '#FFF', fontSize: 26, fontWeight: '900', letterSpacing: -1 },
  brandSub: { fontSize: 10, fontWeight: '800', letterSpacing: 3, marginTop: -4 },
  actionHub: { flexDirection: 'row', padding: 8, borderRadius: 24, gap: 8, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  hubBtn: { width: 40, height: 40, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  
  sectionTitle: { color: 'rgba(255,255,255,0.4)', fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.5, marginHorizontal: 24, marginBottom: 24 },
  listContainer: { paddingBottom: 48 },
  
  card: { 
    marginHorizontal: 24, borderRadius: 24, padding: 24, marginBottom: 16, 
    flexDirection: 'row', alignItems: 'center', borderWidth: 1, overflow: 'hidden' 
  },
  cardContent: { flex: 1, paddingRight: 16 },
  titleRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  recipeTitle: { fontSize: 22, fontWeight: '700', letterSpacing: -0.5 },
  
  userBadge: { backgroundColor: 'rgba(50, 215, 75, 0.12)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  userBadgeText: { color: '#32D74B', fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  
  cardFooter: { flexDirection: 'row', gap: 16 },
  infoTag: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  infoText: { color: 'rgba(255,255,255,0.4)', fontSize: 14, fontWeight: '600' },
  
  arrowCircle: { width: 32, height: 32, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.05)', justifyContent: 'center', alignItems: 'center' },
  glowLine: { position: 'absolute', left: 0, top: '20%', bottom: '20%', width: 4, borderRadius: 4 },

  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 64, paddingHorizontal: 32 },
  emptyTitle: { fontSize: 20, fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  emptySub: { color: 'rgba(255,255,255,0.4)', fontSize: 15, textAlign: 'center', lineHeight: 24 }
});

export default HomeScreen;