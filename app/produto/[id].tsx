import { Stack, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useCarrinho } from '../../context/CartContext';
import { produtos } from '../index';

export default function Detalhe() {
  const { id } = useLocalSearchParams();
  const { carrinho, adicionarAoCarrinho } = useCarrinho(); 
  
  const cliquesRef = useRef(0);
  const [, setForcarAtualizacao] = useState(0); 
  
  const produto = produtos.find(p => p.id === id);
  const quantidadeCarrinho = carrinho.filter(p => p.id === id).length;

  const handleAdicionar = () => {
    if (produto) {
      adicionarAoCarrinho(produto);
      cliquesRef.current += 1; 
      setForcarAtualizacao(prev => prev + 1); 
    }
  };

  if (!produto) return <Text style={styles.container}>Produto não encontrado.</Text>;

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: produto.nome }} />
      
      <View style={styles.infoContainer}>
        <Text style={styles.titulo}>{produto.nome}</Text>
        <Text style={styles.preco}>R$ {produto.preco.toFixed(2)}</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.textoContagem}>No carrinho: {quantidadeCarrinho}</Text>
        <Button title="Adicionar ao Carrinho" onPress={handleAdicionar} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#fff' 
  },
  infoContainer: { 
    flex: 1,
    alignItems: 'center'
  },
  titulo: { 
    fontSize: 30, 
    fontWeight: 'bold', 
    marginBottom: 10 
  },
  preco: { 
    fontSize: 32, 
    color: 'green', 
    marginBottom: 20 
  },
  footer: { 
    paddingVertical: 60, 
    borderTopWidth: 1, 
    borderTopColor: '#eee' 
  },
  textoContagem: { 
    textAlign: 'center', 
    marginBottom: 10, 
    color: '#999', 
    fontSize: 18 
  },
});