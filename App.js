import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  Button,
  StyleSheet,
  ScrollView
} from 'react-native';

export default function App() {

  const [filme, setFilme] = useState(null);

  async function getFilme() {

    let paginaAleatoria = Math.floor(Math.random() * 500) + 1;
    let url =
      `https://api.themoviedb.org/3/discover/movie?api_key=97e04d7b4002f6f52d324eeb83e82c14&language=pt-BR&page=${paginaAleatoria}`;

    try {

      let response = await fetch(url);
      let data = await response.json();
      let indexAleatorio =
        Math.floor(Math.random() * data.results.length);
      let filmeAleatorio = data.results[indexAleatorio];

      setFilme(filmeAleatorio);

    } catch (error) {
      console.log('Erro:', error);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Button
        title="Buscar Filme"
        onPress={getFilme}
        color="#CE9325"
      />

      {filme && (
        <View style={styles.card}>

          <Text style={styles.titulo}>
            {filme.title}
          </Text>

          <Image
            source={{
              uri: `https://image.tmdb.org/t/p/w500${filme.poster_path}`
            }}
            style={styles.imagem}
            resizeMode="cover"
          />

          <Text style={styles.sinopse}>
            {filme.overview || 'Sinopse não disponível'}
          </Text>

        </View>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    backgroundColor: '#252525',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    marginTop: 20,
    alignItems: 'center',
  },

  titulo: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },

  imagem: {
    width: 250,
    height: 370,
    borderRadius: 10,
  },

  sinopse: {
    color: 'white',
    marginTop: 15,
    textAlign: 'center',
  },

});