
import { NavigationContainer } from '@react-navigation/native';
import { StackRouters } from './src/routers/stack';
import { TabsRouters } from './src/routers/tabs';

export default function App() {
  return (
    <NavigationContainer>
      <StackRouters/>
    </NavigationContainer>
  );
}