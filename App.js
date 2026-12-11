
import { Text, View, TextInput, Button, Alert } from 'react-native';
import { useState } from 'react';

export default function App() {

  let nom = "Tojosoa 😎";
  const numero_initial = "123-456-7890";
  const solde_initial = 40000;

  const [solde, setSolde] = useState(40000);
  const [montant, setMontant] = useState('');
  const [dernier_solde, setDernierSolde] = useState(40000);
  const [dernier_montant, setDernierMontant] = useState(0);

  function deposer() {
    if (Number(montant) > 0) {
      setDernierSolde(solde);
      setSolde(solde + Number(montant));
      setDernierMontant(Number(montant));
      setMontant('');
    } else {
      Alert.alert("Erreur", "Montant invalide");
    }
  }

  function retirer() {
    if (Number(montant) > 0 && Number(montant) <= solde) {
      setDernierSolde(solde);
      setSolde(solde - Number(montant));
      setDernierMontant(Number(montant));
      setMontant('');
    } else {
      Alert.alert("Erreur", "Montant invalide ou solde insuffisant");
    }
  }


  function reinitialiser() {
    setSolde(solde_initial);
    setDernierSolde(solde_initial);
    setDernierMontant(0);
    setMontant('');
  }

  return(
    <View>

   
      <View>

        <Text>Nom : {nom}</Text>
        <Text>Numero : {numero_initial}</Text>
        <Text>Solde initial : {solde_initial} Ar</Text>
      </View>
      <View>
        <TextInput
          placeholder="Montant"
          keyboardType="numeric"
          value={montant}
          onChangeText={setMontant}
        />

        <Button title="Deposer" onPress={deposer} />
        <Button title="Retirer" onPress={retirer} />
      </View>

      <View>

        <Text>Solde actuel : {solde} Ar</Text>

        <Text>Dernier solde actuel : {dernier_solde} Ar</Text>

        <Text>Dernier montant deposer ou retirer : {dernier_montant} Ar</Text>

        <Button title="Reinitialiser" onPress={reinitialiser} />
      </View>

    </View>
  );
}
