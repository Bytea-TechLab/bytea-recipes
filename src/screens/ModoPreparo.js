import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  StatusBar as RNStatusBar,
} from "react-native";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  X,
} from "lucide-react-native";
import * as Haptics from "expo-haptics";

const ModoPreparoScreen = ({ route, navigation }) => {
  const { passos, nome } = route.params;
  const [passoAtual, setPassoAtual] = useState(0);

  const progresso = ((passoAtual + 1) / passos.length) * 100;

  const proximoPasso = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (passoAtual < passos.length - 1) {
      setPassoAtual(passoAtual + 1);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      navigation.navigate("Home");
    }
  };

  const voltarPasso = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (passoAtual > 0) {
      setPassoAtual(passoAtual - 1);
    }
  };

  return (
    <View style={styles.container}>
      {/* HEADER AJUSTADO - DESCENDO O X E A BARRA */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.closeButton}
          hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
        >
          <X color="#8E8E93" size={26} />
        </TouchableOpacity>

        <View style={styles.progressWrapper}>
          <View style={styles.progressContainer}>
            <View style={[styles.progressBar, { width: `${progresso}%` }]} />
          </View>
          <Text style={styles.stepCounter}>
            {passoAtual + 1}/{passos.length}
          </Text>
        </View>
      </View>

      {/* Área Central */}
      <View style={styles.content}>
        <Text style={styles.recipeName}>{nome}</Text>
        <View style={styles.stepCard}>
          <Text style={styles.stepText}>{passos[passoAtual]}</Text>
        </View>
      </View>

      {/* Controles Inferiores */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.navButton, passoAtual === 0 && styles.disabledButton]}
          onPress={voltarPasso}
          disabled={passoAtual === 0}
        >
          <ChevronLeft
            color={passoAtual === 0 ? "#3A3A3C" : "#FFF"}
            size={32}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.actionButton,
            passoAtual === passos.length - 1
              ? styles.finishButton
              : styles.nextButton,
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    // AJUSTE CRÍTICO: Empurra tudo para baixo do relógio
    paddingTop: Platform.OS === "ios" ? 60 : RNStatusBar.currentHeight + 20,
    paddingBottom: 20,
    gap: 15,
  },
  closeButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  progressWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  progressContainer: {
    flex: 1,
    height: 6,
    backgroundColor: "#1C1C1E",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#0A84FF",
  },
  stepCounter: {
    color: "#8E8E93",
    fontWeight: "700",
    fontSize: 13,
    minWidth: 35,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  recipeName: {
    color: "#48484A",
    fontSize: 13,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 2,
    textAlign: "center",
    marginBottom: 30,
  },
  stepCard: {
    minHeight: 250,
    justifyContent: "center",
  },
  stepText: {
    color: "#FFF",
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 40,
  },
  footer: {
    flexDirection: "row",
    paddingHorizontal: 25,
    paddingBottom: Platform.OS === "ios" ? 40 : 30,
    gap: 15,
    alignItems: "center",
  },
  navButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#1C1C1E",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#38383A",
  },
  disabledButton: {
    opacity: 0.3,
  },
  actionButton: {
    flex: 1,
    height: 64,
    borderRadius: 32,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  nextButton: {
    backgroundColor: "#0A84FF",
  },
  finishButton: {
    backgroundColor: "#32D74B",
  },
  actionButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
});

export default ModoPreparoScreen;
