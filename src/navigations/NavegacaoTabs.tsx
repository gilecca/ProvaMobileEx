import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CatalogoScreen } from '../screens/CatalogoScreen';
import { DetalhesScreen } from '../screens/DetalhesScreen';
import { View, Text } from 'react-native';
import { Produto } from './NavegacaoStack'; 

// Defina e exporte a lista de parâmetros para o Navegador de Abas
export type TabParamList = {
  Catalogo: undefined;
  Detalhes: { produto: Produto } | undefined; // Detalhes pode ou não ter params
};

const Tab = createBottomTabNavigator<TabParamList>();

function DetalhesPlaceholder() {
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center'}}><Text>Clique em um produto no catálogo para ver os detalhes aqui.</Text></View>
}

export function NavegacaoTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Catalogo" component={CatalogoScreen} />
      <Tab.Screen name="Detalhes" component={DetalhesScreen} />
    </Tab.Navigator>
  )
}