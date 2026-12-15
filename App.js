import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
} from 'react-native';

export default function App() {
  const [nom, setNom] = useState('');
  const [note, setNote] = useState('');
  const [etudiants, setEtudiants] = useState([]);

  const ajouterEtudiant = () => {
    if (nom === '' || note === '') {
      return;
    }

    const nouvelEtudiant = {
      id: Date.now().toString(),
      nom: nom,
      note: note,
    };

    setEtudiants([...etudiants, nouvelEtudiant]);
    setNom('');
    setNote('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Notes des étudiants</Text>

      <TextInput
        style={styles.input}
        placeholder="Nom de l'étudiant(e)"
        value={nom}
        onChangeText={setNom}
      />

      <TextInput
        style={styles.input}
        placeholder="Note sur 20"
        keyboardType="numeric"
        value={note}
        onChangeText={setNote}
      />

      <Button title="Ajouter" onPress={ajouterEtudiant} />

      <FlatList
        style={styles.liste}
        data={etudiants}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.ligne}>
            {item.nom} : {item.note}/20
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  titre: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 10,
    marginBottom: 10,
  },
  liste: {
    marginTop: 20,
  },
  ligne: {
    fontSize: 18,
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
});