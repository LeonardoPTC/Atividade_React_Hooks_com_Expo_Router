import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Produto, useCarrinho } from '../context/CartContext';

export const produtos: Produto[] = [
  { id: '1', nome: 'Notebook', preco: 3000 },
  { id: '2', nome: 'Mouse', preco: 100 },
  { id: '3', nome: 'Teclado', preco: 200 },
];

export default function Home() {
  const router = useRouter();
  const { total } = useCarrinho();

  const handleNavegar = (id: string) => {
    router.push(`/produto/${id}`);
  };

  return (
    <ScrollView style={styles.container}>
      {produtos.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.card}
          onPress={() => handleNavegar(item.id)}
        >
          <View>
            <Text style={styles.produtoNome}>{item.nome}</Text>
            <Text style={styles.produtoPreco}>R$ {item.preco.toFixed(2)}</Text>
          </View>
        </TouchableOpacity>
      ))}

      <Text style={styles.containerTotal}>Total: R$ {total.toFixed(2)}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  containerTotal: {
    padding: 20,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#ddd',
    fontWeight: 'bold',
    marginTop: 15,
    textAlign: 'center',
    fontSize: 18,
  },
  card: {
    padding: 15,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  produtoNome: {
    fontSize: 16,
    fontWeight: '500',
  },
  produtoPreco: {
    fontSize: 14,
    color: '#000',
  },
});