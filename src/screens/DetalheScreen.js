import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { buscarProduto } from '../api';
import { INTERVALO_ATUALIZACAO } from '../config';
import { listarAvaliacoes } from '../services/avaliacoes';

export default function DetalheScreen({ route }) {
  const { id: produtoId } = route.params;

  const [produto, setProduto] = useState(null);
  const [avaliacoes, setAvaliacoes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [erroAvaliacoes, setErroAvaliacoes] = useState(null);

  useEffect(() => {
    let ativo = true;

    async function carregarProduto() {
      try {
        const dados = await buscarProduto(produtoId);

        if (ativo) {
          setProduto(dados);
          setErro(null);
        }
      } catch (error) {
        if (ativo) {
          setErro('Não foi possível carregar o produto.');
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    setCarregando(true);
    setProduto(null);
    setErro(null);
    setAvaliacoes([]);
    setErroAvaliacoes(null);

    carregarProduto();

    listarAvaliacoes(produtoId)
      .then((dados) => {
        if (ativo) setAvaliacoes(dados);
      })
      .catch(() => {
        if (ativo) {
          setErroAvaliacoes('Não foi possível carregar as avaliações.');
        }
      });

    const intervalo = setInterval(() => {
      carregarProduto();
    }, INTERVALO_ATUALIZACAO);

    return () => {
      ativo = false;
      clearInterval(intervalo);
    };
  }, [produtoId]);

  if (carregando) {
    return (
      <View style={styles.centralizado}>
        <ActivityIndicator size="large" />
        <Text>Carregando produto...</Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.centralizado}>
        <Text>{erro}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{produto.title}</Text>
      <Text>{produto.description}</Text>
      <Text>R$ {produto.price}</Text>

      <Text style={styles.subtitulo}>Avaliações</Text>

      {erroAvaliacoes ? (
        <Text>{erroAvaliacoes}</Text>
      ) : (
        <>
          {avaliacoes.length === 0 && (
            <Text>Nenhuma avaliação ainda.</Text>
          )}

          {avaliacoes.map((a) => (
            <Text key={a.id}>
              {'★'.repeat(a.nota)} {a.comentario}
            </Text>
          ))}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  titulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  subtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 4,
  },
  centralizado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
});