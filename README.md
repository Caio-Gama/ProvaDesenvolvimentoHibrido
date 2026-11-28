# Catalogo - Prova A2 de Desenvolvimento Hibrido

App Expo herdado de outra equipe. Ele lista produtos da API https://dummyjson.com/products,
mostra o detalhe de cada produto com avaliacoes salvas no Firebase (Firestore) e permite favoritar.
A equipe saiu e o app nao roda mais.

## Aluno

- Nome: Caio Gama da Silva Campos
- Matricula: 1250107775

## Como rodar

```bash
npm install
npx expo start
```

Depois abra no navegador (tecla `w`), no emulador Android (tecla `a`) ou no Expo Go pelo QR Code.

## Questao 1 - Defeitos que impediam o app de funcionar


| Arquivo | O que estava errado | Como corrigi |
|---|---|---|
| App.js | Importação de um arquivo inexistente chamado ProdutoScreen. | Corrigi o caminho da importação para DetalheScreen, que é o arquivo existente na pasta screens. | 
| App.js | Ausência do FavoritosProvider, fazendo o useFavoritos retornar null. | Importei o FavoritosProvider e envolvi o NavigationContainer com ele. |

| DetalheScreen.js | O parâmetro recebido era produtoId, mas a tela de lista enviava id. | Corrigi a desestruturação de route.params para receber id como produtoId. |

## Questao 2 - Avaliacoes no Firebase

- ID do meu projeto Firebase: catalogo-prova-a2
- Cloud Firestore configurado.
- Colecao avaliacoes criada com dois documentos.
- Regras de seguranca permitem leitura e bloqueiam escrita.
- Integracao testada com sucesso no aplicativo.

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
| sessao.js | Token armazenado no AsyncStorage | Exposicao de dados sensiveis | Utilizacao do SecureStore no mobile e armazenamento em memoria na web |
| DetalheScreen.js | Intervalo de requisicoes sem encerramento | Consumo desnecessario de recursos e sobrecarga da API | Utilizacao do clearInterval no retorno do useEffect |


## Questao 5 - Carregando e erro na lista
- Verificacao das respostas HTTP no api.js.
- Indicadores de carregamento no catalogo e nos detalhes.
- Tratamento de erros utilizando try, catch e finally.
- Mensagens de erro para o usuario.
- Botao para tentar novamente no catalogo.
- Tratamento de falhas nas consultas ao Firebase.
- Teste de falha da API realizado com sucesso no catalogo.