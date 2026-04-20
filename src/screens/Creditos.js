import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Platform, StatusBar as RNStatusBar } from 'react-native';
import { ChevronLeft, Copyright } from 'lucide-react-native';

const CreditosScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* HEADER RESPONSIVO */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <ChevronLeft color="#FFF" size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Créditos</Text>
        <View style={{ width: 44 }} />
      </View>

      <View style={styles.content}>
        {/* LOGO SIMBOLIZADA */}
        <View style={styles.logoContainer}>
          <View style={styles.logoSquare}>
            <Text style={styles.logoLetter}>B</Text>
          </View>
          <Text style={styles.brandName}>BYTEA TECH LAB</Text>
        </View>

        {/* INFO DE DIREITOS */}
        <View style={styles.copyrightRow}>
          <Copyright color="#8E8E93" size={16} />
          <Text style={styles.copyrightText}>2026 Bytea Tech Lab. Todos os direitos reservados.</Text>
        </View>
      </View>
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
    paddingTop: Platform.OS === 'ios' ? 55 : RNStatusBar.currentHeight + 25,
    paddingBottom: 20,
  },
  backBtn: { width: 44, height: 44, backgroundColor: '#1C1C1E', borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: '800' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 100 },
  logoContainer: { alignItems: 'center', marginBottom: 40 },
  logoSquare: {
    width: 100,
    height: 100,
    backgroundColor: '#0A84FF',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    // Efeito de brilho sutil
    shadowColor: '#0A84FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 10,
  },
  logoLetter: { color: '#FFF', fontSize: 60, fontWeight: '900' },
  brandName: { color: '#FFF', fontSize: 24, fontWeight: '800', letterSpacing: 3 },
  copyrightRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  copyrightText: { color: '#8E8E93', fontSize: 14, fontWeight: '500' }
});

export default CreditosScreen;