import { View, Text, Button, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function Accueil({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Bienvenue sur l'accueil</Text>
      <Button title="Aller vers Profil" onPress={() => navigation.navigate('Profil')} />
      <Button title="Retour" disabled={!navigation.canGoBack()}
        onPress={() => navigation.goBack()} />
    </View>
  );
}

function Profil({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Mon profil</Text>
      <Button title="Aller vers À propos" onPress={() => navigation.navigate('APropos')} />
      <Button title="Retour" onPress={() => navigation.goBack()} />
    </View>
  );
}

function APropos({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>À propos de l'application</Text>
      <Button title="Retour" onPress={() => navigation.goBack()} />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Accueil"
        screenOptions={{
          headerStyle: { backgroundColor: '#1e3a8a' },
          headerTintColor: '#rrr',
          headerTitleAlign: 'center',
        }}>
        <Stack.Screen name="Accueil" component={Accueil} options={{ title: ' Accueil' }} />
        <Stack.Screen name="Profil" component={Profil} options={{ title: ' Mon Profil' }} />
        <Stack.Screen name="APropos" component={APropos} options={{ title: ' À propos' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 16 },
  titre: { fontSize: 22, textAlign: 'center' },
});