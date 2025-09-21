import React from 'react';
import { View, Text, Image, StyleSheet, Button } from 'react-native';
import type { BottomTabBarButtonProps, BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { TabParamList } from '../navigations/NavegacaoTabs';

// 3. Redefina as Props
type Props = BottomTabScreenProps<TabParamList, 'Detalhes'>;

export function DetalhesScreen({ route, navigation }: Props) {

    if (!route.params) {
    // Pode ser a tela de placeholder que criamos ou apenas uma mensagem.
    return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center'}}><Text>Clique em um produto no catálogo.</Text></View>
  }
  
  const { produto } = route.params;

  return (
    <View style={styles.container}>
      <Image source={{ uri: produto.imagem }} style={styles.imagem} />
      <Text style={styles.nome}>{produto.nome}</Text>
      <Text style={styles.preco}>{produto.preco}</Text>
      <Text style={styles.detalhes}>{produto.detalhes}</Text>
      <Button title="Voltar para o Catálogo" onPress={() => navigation.navigate('Catalogo')} />
    </View>
  );
}
// Estilos continuam os mesmos...
const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', padding: 20 },
    imagem: { width: 200, height: 200, borderRadius: 8, marginBottom: 20 },
    nome: { fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
    preco: { fontSize: 20, color: 'green', marginVertical: 10 },
    detalhes: { fontSize: 16, textAlign: 'center', color: '#666', marginBottom: 20 },
});