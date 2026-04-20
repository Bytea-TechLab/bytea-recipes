import AsyncStorage from '@react-native-async-storage/async-storage';

const RECEITAS_KEY = '@bytea_recipes:receitas';

export const saveReceita = async (novaReceita) => {
  try {
    const storage = await AsyncStorage.getItem(RECEITAS_KEY);
    const receitasAtuais = storage ? JSON.parse(storage) : [];
    const novasReceitas = [...receitasAtuais, novaReceita];
    await AsyncStorage.setItem(RECEITAS_KEY, JSON.stringify(novasReceitas));
    return true;
  } catch (error) {
    console.error("Erro ao salvar receita:", error);
    return false;
  }
};

export const updateReceita = async (receitaAtualizada) => {
  try {
    const storage = await AsyncStorage.getItem(RECEITAS_KEY);
    const receitasAtuais = storage ? JSON.parse(storage) : [];
    const novasReceitas = receitasAtuais.map(r => 
      r.id === receitaAtualizada.id ? receitaAtualizada : r
    );
    await AsyncStorage.setItem(RECEITAS_KEY, JSON.stringify(novasReceitas));
    return true;
  } catch (error) {
    console.error("Erro ao atualizar receita:", error);
    return false;
  }
};

export const getReceitas = async () => {
  try {
    const storage = await AsyncStorage.getItem(RECEITAS_KEY);
    return storage ? JSON.parse(storage) : [];
  } catch (error) {
    console.error("Erro ao buscar receitas:", error);
    return [];
  }
};

export const deleteReceita = async (id) => {
  try {
    const storage = await AsyncStorage.getItem(RECEITAS_KEY);
    const receitasAtuais = storage ? JSON.parse(storage) : [];
    const receitasFiltradas = receitasAtuais.filter(r => r.id !== id);
    await AsyncStorage.setItem(RECEITAS_KEY, JSON.stringify(receitasFiltradas));
    return true;
  } catch (error) {
    console.error("Erro ao deletar receita:", error);
    return false;
  }
};