import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { NavegacaoTabs } from './src/navigations/NavegacaoTabs';

export default function App() {
  return (
    <NavigationContainer>
      <NavegacaoTabs />
    </NavigationContainer>
  );
}