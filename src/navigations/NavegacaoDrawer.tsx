import { createDrawerNavigator } from '@react-navigation/drawer';
import { CatalogoScreen } from '../screens/CatalogoScreen';
import { DetalhesScreen } from '../screens/DetalhesScreen';
import { Produto } from './NavegacaoStack'; // Reutilizando o tipo

// 1. Defina e exporte a lista de parâmetros para o Drawer
export type DrawerParamList = {
  Catalogo: undefined;
  Detalhes: { produto: Produto };
};

const Drawer = createDrawerNavigator<DrawerParamList>();

export function NavegacaoDrawer() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Catalogo" component={CatalogoScreen} />
      <Drawer.Screen
        name="Detalhes"
        component={DetalhesScreen}
      />
    </Drawer.Navigator>
  );
}