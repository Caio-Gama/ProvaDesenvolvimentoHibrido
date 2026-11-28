import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View, Button } from 'react-native';
import { listarProdutos } from '../api';
import { useFavoritos } from '../context/FavoritosContext';

export default function ListaScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const { favoritos, alternarFavorito } = useFavoritos();

  async function carregarProdutos() {
    setCarregando(true);
    setErro(null);

    try {
      const dados = await listarProdutos();
      setProdutos(dados);
    } catch (error) {
      setErro('Não foi possível carregar os produtos.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  if (carregando) {
    return (
      <View style={styles.centralizado}>
        <ActivityIndicator size="large" />
        <Text>Carregando produtos...</Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.centralizado}>
        <Text>{erro}</Text>
        <Button title="Tentar novamente" onPress={carregarProdutos} />
      </View>
    );
  }

  return (
    <FlatList
      data={produtos}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <Pressable
          style={styles.item}
          onPress={() => navigation.navigate('Detalhe', { id: item.id })}
        >
          <Text style={styles.titulo}>{item.title}</Text>
          <Text>R$ {item.price}</Text>

          <Pressable onPress={() => alternarFavorito(item.id)}>
            <Text>
              {favoritos.includes(item.id) ? '★ Favorito' : '☆ Favoritar'}
            </Text>
          </Pressable>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  titulo: { fontSize: 16, fontWeight: 'bold' },
  centralizado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
});