import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

export interface Produto {
  id: string;
  nome: string;
  preco: number;
}

interface CarrinhoContextData {
  carrinho: Produto[];
  adicionarAoCarrinho: (item: Produto) => void;
  total: number;
}

const CarrinhoContext = createContext<CarrinhoContextData>({} as CarrinhoContextData);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [carrinho, setCarrinho] = useState<Produto[]>([]);

  const adicionarAoCarrinho = useCallback((item: Produto) => {
    setCarrinho((prev) => [...prev, item]);
  }, []);

  const total = useMemo(() => {
    return carrinho.reduce((acc, item) => acc + item.preco, 0);
  }, [carrinho]);

  return (
    <CarrinhoContext.Provider value={{ carrinho, adicionarAoCarrinho, total }}>
      {children}
    </CarrinhoContext.Provider>
  );
};

export const useCarrinho = () => useContext(CarrinhoContext);