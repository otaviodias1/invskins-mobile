import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text } from 'react-native';
import AdicionarSkinScreen from './src/screens/AdicionarSkinScreen';
import InventarioListScreen from './src/screens/InventarioListScreen';
import InventarioFormScreen from './src/screens/InventarioFormScreen';
import SkinListScreen from './src/screens/SkinListScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer theme={DarkTheme}>
      <Stack.Navigator>
        <Stack.Screen
          name="InventarioList"
          component={InventarioListScreen}
          options={({ navigation }) => ({
            title: 'Invskins',
            headerRight: () => (
              <Pressable accessibilityRole="button" onPress={() => navigation.navigate('SkinList')}>
                <Text style={styles.linkSkins}>Skins</Text>
              </Pressable>
            ),
          })}
        />
        <Stack.Screen name="InventarioForm" component={InventarioFormScreen} options={{ title: 'Inventário' }} />
        <Stack.Screen name="SkinList" component={SkinListScreen} options={{ title: 'Catálogo de Skins' }} />
        <Stack.Screen name="AdicionarSkin" component={AdicionarSkinScreen} options={{ title: 'Adicionar skin' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  linkSkins: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
});
