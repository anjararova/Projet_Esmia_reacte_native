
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
  const [prix, setPrix] = useState('');
  const [quantite, setQuantite] = useState('');

  const [produits, setProduits] = useState([]);
  const [prochainId, setProchainId] = useState(1);

  const [idModif, setIdModif] = useState(null);

  const [recherche, setRecherche] = useState('');
  const [prixMin, setPrixMin] = useState('');
  const [prixMax, setPrixMax] = useState('');

  // Vider le formulaire
  const viderFormulaire = () => {
    setNom('');
    setPrix('');
    setQuantite('');
    setIdModif(null);
  };

  // Ajouter ou modifier un produit
  const enregistrerProduit = () => {
    if (nom.trim() === '' || prix === '' || quantite === '') {
      return;
    }

    if (idModif === null) {
      const nouveauProduit = {
        id: prochainId,
        nom: nom.trim(),
        prix: Number(prix),
        quantite: Number(quantite),
      };

      setProduits([...produits, nouveauProduit]);
      setProchainId(prochainId + 1);
    } else {
      const nouvelleListe = produits.map((p) => {
        if (p.id === idModif) {
          return {
            id: p.id,
            nom: nom.trim(),
            prix: Number(prix),
            quantite: Number(quantite),
          };
        }
        return p;
      });

      setProduits(nouvelleListe);
    }

    viderFormulaire();
  };

  // Préparer la modification
  const commencerModification = (produit) => {
    setIdModif(produit.id);
    setNom(produit.nom);
    setPrix(String(produit.prix));
    setQuantite(String(produit.quantite));
  };

  // Supprimer un produit
  const supprimerProduit = (id) => {
    setProduits(produits.filter((p) => p.id !== id));

    if (idModif === id) {
      viderFormulaire();
    }
  };

  // Recherche et filtrage
  const produitsAffiches = produits.filter((p) => {
    const okNom = p.nom
      .toLowerCase()
      .includes(recherche.toLowerCase());

    const okMin =
      prixMin === '' || p.prix >= Number(prixMin);

    const okMax =
      prixMax === '' || p.prix <= Number(prixMax);

    return okNom && okMin && okMax;
  });

  // En-tête de la liste
  const entete = (
    <View>
      <Text style={styles.titre}>Gestion de produits</Text>

      <Text style={styles.sousTitre}>
        {idModif === null
          ? 'Ajouter un produit'
          : 'Modifier le produit'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nom du produit"
        value={nom}
        onChangeText={setNom}
      />

      <TextInput
        style={styles.input}
        placeholder="Prix"
        keyboardType="numeric"
        value={prix}
        onChangeText={setPrix}
      />

      <TextInput
        style={styles.input}
        placeholder="Quantité"
        keyboardType="numeric"
        value={quantite}
        onChangeText={setQuantite}
      />

      <Button
        title={
          idModif === null
            ? 'Ajouter'
            : 'Enregistrer la modification'
        }
        onPress={enregistrerProduit}
      />

      {idModif !== null && (
        <View style={styles.espace}>
          <Button
            title="Annuler"
            color="gray"
            onPress={viderFormulaire}
          />
        </View>
      )}

      <Text style={styles.sousTitre}>Rechercher</Text>

      <TextInput
        style={styles.input}
        placeholder="Nom à rechercher"
        value={recherche}
        onChangeText={setRecherche}
      />

      <Text style={styles.sousTitre}>Filtrer par prix</Text>

      <View style={styles.ligneFiltre}>
        <TextInput
          style={[styles.input, styles.moitie]}
          placeholder="Prix min"
          keyboardType="numeric"
          value={prixMin}
          onChangeText={setPrixMin}
        />

        <TextInput
          style={[styles.input, styles.moitie]}
          placeholder="Prix max"
          keyboardType="numeric"
          value={prixMax}
          onChangeText={setPrixMax}
        />
      </View>

      <Text style={styles.sousTitre}>
        Liste des produits ({produitsAffiches.length})
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={produitsAffiches}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={entete}
        ListEmptyComponent={
          <Text style={styles.vide}>
            Aucun produit à afficher.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.carte}>
            <Text style={styles.texte}>ID : {item.id}</Text>
            <Text style={styles.texte}>Nom : {item.nom}</Text>
            <Text style={styles.texte}>Prix : {item.prix} Ar</Text>
            <Text style={styles.texte}>
              Quantité : {item.quantite}
            </Text>

            <View style={styles.boutons}>
              <Button
                title="Modifier"
                onPress={() => commencerModification(item)}
              />

              <Button
                title="Supprimer"
                color="red"
                onPress={() => supprimerProduit(item.id)}
              />
            </View>
          </View>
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
    marginBottom: 10,
  },

  sousTitre: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 10,
    marginBottom: 10,
  },

  espace: {
    marginTop: 10,
  },

  ligneFiltre: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  moitie: {
    width: '48%',
  },

  carte: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
  },

  texte: {
    fontSize: 16,
    marginBottom: 3,
  },

  boutons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },

  vide: {
    textAlign: 'center',
    color: 'gray',
    marginTop: 20,
  },
});
