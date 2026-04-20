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
      backgroundColor: isGlassActive ? theme.card : (theme.background === '#000000' ? '#1C1C1E' : '#121B2D'),
      borderColor: isGlassActive ? theme.border : 'rgba(255,255,255,0.05)',
    };

    return (
      <TouchableOpacity 
        style={[styles.card, dynamicCardStyle]}
        onPress={() => navigation.navigate('Receita', { receita: item })}
        activeOpacity={0.6}
      >
        <View style={styles.cardContent}>
          <View style={styles.cardHeader}>
              <Text style={[styles.recipeTitle, { color: theme.text }]}>{item.nome}</Text>
              {item.criadoPorUsuario && (
                  <View style={styles.userBadge}>
                      <Text style={styles.userBadgeText}>AUTORAL</Text>
                  </View>
              )}
          </View>

          <View style={styles.cardFooter}>
            <View style={styles.infoTag}>
              <Clock color="rgba(255,255,255,0.4)" size={14} />
              <Text style={styles.infoText}>{item.passos.length * 5} min</Text>
            </View>
            <View style={styles.infoTag}>
              <ChefHat color="rgba(255,255,255,0.4)" size={14} />
              <Text style={styles.infoText}>{item.ingredientes.length} itens</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.arrowCircle}>
          <ChevronRight color="#FFF" size={18} strokeWidth={3} />
        </View>

        {/* Linha lateral brilhante que segue a cor de acento do tema */}
        <View style={[styles.glowLine, { backgroundColor: item.criadoPorUsuario ? '#32D74B' : theme.accent }]} />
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
        <View style={[styles.actionHub, { backgroundColor: isGlassActive ? 'rgba(255,255,255,0.05)' : '#1C1C1E' }]}>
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
        <ActivityIndicator color={theme.accent} style={{ marginTop: 50 }} />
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
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight + 10 : 50 
  },
  topBar: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 24, 
    marginBottom: 30 
  },
  brandContainer: { 
    alignItems: 'flex-start',
    paddingVertical: 4 
  },
  brandName: { 
    color: '#FFF', 
    fontSize: 26, 
    fontWeight: '900', 
    letterSpacing: -1 
  },
  brandSub: { 
    fontSize: 10, 
    fontWeight: '800', 
    letterSpacing: 3, 
    marginTop: -4 
  },
  actionHub: { 
    flexDirection: 'row', 
    padding: 6, 
    borderRadius: 20, 
    gap: 8, 
    borderWidth: 1, 
    borderColor: 'rgba(255,255,255,0.08)' 
  },
  hubBtn: { 
    width: 42, 
    height: 42, 
    borderRadius: 16, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  sectionTitle: { 
    color: 'rgba(255,255,255,0.3)', 
    fontSize: 11, 
    fontWeight: '800', 
    textTransform: 'uppercase', 
    letterSpacing: 1.5, 
    marginHorizontal: 24, 
    marginBottom: 20 
  },
  listContainer: { 
    paddingBottom: 40 
  },
  card: { 
    marginHorizontal: 20, 
    borderRadius: 30, 
    padding: 24, 
    marginBottom: 16, 
    flexDirection: 'row', 
    alignItems: 'center', 
    borderWidth: 1, 
    overflow: 'hidden' 
  },
  cardContent: { 
    flex: 1 
  },
  cardHeader: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 10, 
    marginBottom: 12 
  },
  recipeTitle: { 
    fontSize: 22, 
    fontWeight: '700', 
    letterSpacing: -0.5 
  },
  userBadge: { 
    backgroundColor: 'rgba(50, 215, 75, 0.12)', 
    paddingHorizontal: 8, 
    paddingVertical: 2, 
    borderRadius: 6 
  },
  userBadgeText: { 
    color: '#32D74B', 
    fontSize: 9, 
    fontWeight: '900' 
  },
  cardFooter: { 
    flexDirection: 'row', 
    gap: 15 
  },
  infoTag: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 6 
  },
  infoText: { 
    color: 'rgba(255,255,255,0.4)', 
    fontSize: 13, 
    fontWeight: '600' 
  },
  arrowCircle: { 
    width: 36, 
    height: 36, 
    borderRadius: 18, 
    backgroundColor: 'rgba(255,255,255,0.05)', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  glowLine: { 
    position: 'absolute', 
    left: 0, 
    top: '20%', 
    bottom: '20%', 
    width: 3, 
    borderRadius: 3 
  }
});

export default HomeScreen;