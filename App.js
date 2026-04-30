import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import MemoListScreen from './src/screens/MemoListScreen';
import MemoEditScreen from './src/screens/MemoEditScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#fff' },
          headerTintColor: '#111',
          headerTitleStyle: { fontWeight: '600' },
        }}
      >
        <Stack.Screen
          name="List"
          component={MemoListScreen}
          options={{ title: '메모' }}
        />
        <Stack.Screen
          name="Edit"
          component={MemoEditScreen}
          options={{ title: '메모 편집' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
