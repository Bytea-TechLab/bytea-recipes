import React, { useState, useCallback, useRef, useEffect } from 'react';
import { 
  StyleSheet, Text, View, FlatList, TouchableWithoutFeedback, TouchableOpacity,
  Platform, StatusBar as RNStatusBar, Animated, Easing, RefreshControl
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Plus, ChevronRight, Settings, Clock, ChefHat } from 'lucide-react-native';
import { useTheme } from '../utils/ThemeContext';
import { receitasMock } from '../data/receitasMock';
import { getReceitas } from '../storage/receitasStorage';

// TOKENS DE MOVIMENTO OFICIAIS (BML 3.0)
const MOTION_FAST = 150;
const MOTION_NORMAL = 250;
const MOTION_SLOW = 350;
const SCALE_PRESS = 0.97; 

// ==========================================
// SKELETON LOADER (Acelerado)
// ==========================================
const SkeletonCard = () => {
  const pulseAnim = useRef(new Animated.Value(0.3)).current;
  const { theme, isGlassActive } = useTheme();

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 0.6, duration: 500, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }),
        Animated.timing(pulseAnim, { toValue: 0.3, duration: 500, useNativeDriver: true, easing: Easing.inOut(Easing.ease) })
      ])
    ).start();
  }, []);

  return (
    <Animated.View style={[
      styles.card, 
      { backgroundColor: isGlassActive ? theme.card : theme.surface, borderColor: 'transparent', opacity: pulseAnim }
    ]}>
      <View style={styles.cardContent}>
        <View style={[styles.skeletonLine, { width: '65%', height: 22, backgroundColor: 'rgba(255,255,255,0.08)' }]} />
        <View style={{ flexDirection: 'row', gap: 16, marginTop: 16 }}>
          <View style={[styles.skeletonLine, { width: 50, height: 14, backgroundColor: 'rgba(255,255,255,0.04)' }]} />
          <View style={[styles.skeletonLine, { width: 50, height: 14, backgroundColor: 'rgba(255,255,255,0.04)' }]} />
        </View>
      </View>
    </Animated.View>
  );
};

// ==========================================
// CARD ANIMADO (Velocidade Otimizada)
// ==========================================
const AnimatedRecipeCard = ({ item, index, navigation, parentReady }) => {
  const { theme, isGlassActive } = useTheme();
  
  const slideAnim = useRef(new Animated.Value(30)).current; 
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (parentReady) {
      // Limitador de Cascata: Nenhum card vai demorar mais que 350ms para iniciar sua entrada
      const staggerDelay = Math.min(index * 40, 350); 

      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: MOTION_NORMAL, 
          delay: staggerDelay, 
          useNativeDriver: true,
          easing: Easing.out(Easing.bezier(0.25, 1, 0.5, 1)) 
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: MOTION_NORMAL,
          delay: staggerDelay,
          useNativeDriver: true,
        })
      ]).start();
    }
  }, [parentReady]);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: SCALE_PRESS, 
      useNativeDriver: true,
      speed: 24,
      bounciness: 0 
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 2
    }).start();
  };

  const dynamicCardStyle = {
    backgroundColor: isGlassActive ? theme.card : theme.surface,
    borderColor: isGlassActive ? theme.border : 'rgba(255,255,255,0.05)',
  };

  return (
    <TouchableWithoutFeedback 
      onPressIn={handlePressIn} 
      onPressOut={handlePressOut}
      onPress={() => navigation.navigate('Receita', { receita: item })}
    >
      <Animated.View style={[
        styles.card, dynamicCardStyle, 
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }, { scale: scaleAnim }] }
      ]}>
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
        <View style={[styles.glowLine, { backgroundColor: item.criadoPorUsuario ? theme.colors.success : theme.accent }]} />
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

// ==========================================
// TELA PRINCIPAL (COREOGRAFIA & FÍSICA)
// ==========================================
const HomeScreen = ({ navigation }) => {
  const { isGlassActive, theme } = useTheme();
  const [receitasUsuario, setReceitasUsuario] = useState([]);
  const [loading, setLoading] = useState(true);
  const [headerReady, setHeaderReady] = useState(false);
  const [refreshing, setRefreshing] = useState(false); // Estado para o Pull-to-Refresh
  
  const headerBtnAlpha = useRef(new Animated.Value(0)).current;
  const headerTitleSlide = useRef(new Animated.Value(-20)).current;
  const sectionTitleAlpha = useRef(new Animated.Value(0)).current;

  // Função disparada ao "Puxar a tela para baixo"
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    const salvas = await getReceitas();
    setReceitasUsuario(salvas);
    setRefreshing(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      Animated.sequence([
        Animated.parallel([
          Animated.timing(headerBtnAlpha, { toValue: 1, duration: MOTION_FAST, useNativeDriver: true }),
          Animated.timing(headerTitleSlide, { toValue: 0, duration: MOTION_FAST, useNativeDriver: true, easing: Easing.out(Easing.ease) })
        ]),
        Animated.timing(sectionTitleAlpha, { toValue: 1, duration: MOTION_FAST, useNativeDriver: true })
      ]).start(() => {
        setHeaderReady(true); 
      });

      const carregarDados = async () => {
        setLoading(true);
        const salvas = await getReceitas();
        setReceitasUsuario(salvas);
        // Reduzido drasticamente para não dar a sensação de lentidão
        setTimeout(() => setLoading(false), 250); 
      };
      carregarDados();
    }, [])
  );

  const todasAsReceitas = [...receitasMock, ...receitasUsuario];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      
      <View style={styles.topBar}>
        <Animated.View style={[styles.brandContainer, { opacity: headerBtnAlpha, transform: [{ translateY: headerTitleSlide }] }]}>
          <TouchableOpacity 
            activeOpacity={0.7} 
            onPress={() => navigation.navigate('Creditos')}
          >
            <Text style={styles.brandName}>BYTEA</Text>
            <Text style={[styles.brandSub, { color: theme.accent }]}>RECIPES</Text>
          </TouchableOpacity>
        </Animated.View>
        
        <Animated.View style={[styles.actionHub, { opacity: headerBtnAlpha, backgroundColor: isGlassActive ? 'rgba(255,255,255,0.05)' : theme.surface }]}>
            <TouchableOpacity style={styles.hubBtn} onPress={() => navigation.navigate('Configuracoes')}>
                <Settings color="#FFF" size={20} />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.hubBtn, { backgroundColor: theme.accent }]} onPress={() => navigation.navigate('CriarReceita')}>
                <Plus color="#FFF" size={24} strokeWidth={3} />
            </TouchableOpacity>
        </Animated.View>
      </View>

      {loading ? (
        <View style={styles.listContainer}>
           <Text style={styles.sectionTitle}>Sua Coleção Particular</Text>
           <SkeletonCard />
           <SkeletonCard />
        </View>
      ) : (
        <FlatList
          data={todasAsReceitas}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <AnimatedRecipeCard 
              item={item} 
              index={index} 
              navigation={navigation} 
              parentReady={headerReady} 
            />
          )}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          // Integração da Física de Tração (Pull to Refresh)
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={theme.accent}
              colors={[theme.accent]} // Cor do spinner no Android
              progressBackgroundColor={isGlassActive ? theme.card : theme.surface}
            />
          }
          ListHeaderComponent={
            <Animated.Text style={[styles.sectionTitle, { opacity: sectionTitleAlpha }]}>
              Sua Coleção Particular
            </Animated.Text>
          }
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
  container: { flex: 1, paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight + 16 : 56 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, marginBottom: 32 },
  brandContainer: { alignItems: 'flex-start', paddingVertical: 4 },
  brandName: { color: '#FFF', fontSize: 26, fontWeight: '900', letterSpacing: -1 },
  brandSub: { fontSize: 10, fontWeight: '800', letterSpacing: 3, marginTop: -4 },
  actionHub: { flexDirection: 'row', padding: 8, borderRadius: 24, gap: 8, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  hubBtn: { width: 40, height: 40, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  
  sectionTitle: { color: 'rgba(255,255,255,0.4)', fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.5, marginHorizontal: 24, marginBottom: 24 },
  listContainer: { paddingBottom: 48 },
  
  card: { marginHorizontal: 24, borderRadius: 24, padding: 24, marginBottom: 16, flexDirection: 'row', alignItems: 'center', borderWidth: 1, overflow: 'hidden' },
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

  skeletonLine: { borderRadius: 8 },

  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 64, paddingHorizontal: 32 },
  emptyTitle: { fontSize: 20, fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  emptySub: { color: 'rgba(255,255,255,0.4)', fontSize: 15, textAlign: 'center', lineHeight: 24 }
});

export default HomeScreen;