import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  SafeAreaView,
  Dimensions 
} from 'react-native';
import { ChevronLeft, ChevronRight, CheckCircle2, X } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const ModoPreparoScreen = ({ route, navigation }) => {
  const { passos, nome } = route.params;
  const [passoAtual, setPassoAtual] = useState(0);

  const progresso = ((passoAtual + 1) / passos.length) * 100;

  const proximoPasso = () => {
    if (passoAtual < passos.length - 1) {
      setPassoAtual(passoAtual + 1);
    } else {
      // Finalizou a receita
      navigation.navigate('Home');
    }
  };

  const voltarPasso = () => {
    if (passoAtual > 0) {
      setPassoAtual(passoAtual - 1);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header com Fechar e Progresso */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <X color="#8E8E93" size={28} />
        </TouchableOpacity>
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${progresso}%` }]} />
        </View>
        <Text style={styles.stepCounter}>{passoAtual + 1}/{passos.length}</Text>
      </View>

      {/* Área Central: O Passo Atual */}
      <View style={styles.content}>
        <Text style={styles.recipeName}>{nome}</Text>
        <View style={styles.stepCard}>
          <Text style={styles.stepText}>
            {passos[passoAtual]}
          </Text>
        </View>
      </View>

      {/* Controles Inferiores */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.navButton, passoAtual === 0 && styles.disabledButton]} 
          onPress={voltarPasso}
          disabled={passoAtual === 0}
        >
          <ChevronLeft color={passoAtual === 0 ? "#3A3A3C" : "#FFF"} size={32} />
        </TouchableOpacity>

        <TouchableOpacity 
          style={[
            styles.actionButton, 
            passoAtual === passos.length - 1 ? styles.finishButton : styles.nextButton
          ]} 
          onPress={proximoPasso}
        >
          <Text style={styles.actionButtonText}>
            {passoAtual === passos.length - 1 ? "CONCLUIR" : "PRÓXIMO"}
          </Text>
          {passoAtual === passos.length - 1 ? (
            <CheckCircle2 color="#FFF" size={20} />
          ) : (
            <ChevronRight color="#FFF" size={20} />
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    gap: 15,
  },
  progressContainer: {
    flex: 1,
    height: 6,
    backgroundColor: '#1C1C1E',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#0A84FF',
  },
  stepCounter: {
    color: '#8E8E93',
    fontWeight: '600',
    fontSize: 14,
    width: 40,
    textAlign: 'right'
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  recipeName: {
    color: '#8E8E93',
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 1,
    textAlign: 'center',
    marginBottom: 20,
  },
  stepCard: {
    minHeight: 200,
    justifyContent: 'center',
  },
  stepText: {
    color: '#FFF',
    fontSize: 26,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 36,
  },
  footer: {
    flexDirection: 'row',
    padding: 25,
    gap: 15,
    alignItems: 'center',
  },
  navButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#1C1C1E',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#38383A',
  },
  disabledButton: {
    opacity: 0.5,
  },
  actionButton: {
    flex: 1,
    height: 60,
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  nextButton: {
    backgroundColor: '#0A84FF',
  },
  finishButton: {
    backgroundColor: '#32D74B', // Verde sucesso para o último passo
  },
  actionButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ModoPreparoScreen;