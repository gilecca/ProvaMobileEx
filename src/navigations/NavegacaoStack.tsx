import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CatalogoScreen } from '../screens/CatalogoScreen';
import { DetalhesScreen } from '../screens/DetalhesScreen';


export type Produto = {
  id: string;
  nome: string;
  preco: string;
  imagem: string;
  detalhes: string;
}


export type StackParamList = {
  Catalogo: undefined; // A tela Catalogo não recebe parâmetros
  Detalhes: { produto: Produto }; // A tela Detalhes recebe um objeto 'produto'
};

const Stack = createNativeStackNavigator<StackParamList>(); // 3. Informe o mapa ao navegador

export function NavegacaoStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Catalogo" component={CatalogoScreen} options={{ title: 'Catálogo de Produtos' }} />
      <Stack.Screen name="Detalhes" component={DetalhesScreen} />
    </Stack.Navigator>
  );
}