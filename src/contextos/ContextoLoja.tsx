import React, { createContext, useContext, useState, useEffect, PropsWithChildren } from 'react';
import { Produto, ItemCarrinho, DadosProduto, Notificacao, TipoNotificacao } from '../tipos';

/**
 * @const PRODUTOS_INICIAIS
 * @description Dados mockados para fallback e inicialização.
 * IMPORTANTE: No backend, isso deve ser substituído por um seed no banco de dados (ex: data.sql ou Migration).
 */
const PRODUTOS_INICIAIS: Produto[] = [
  { id: '1', name: 'Moura M60GD', description: '60Ah 12V - Linha Automotiva Inteligente.', price: 459.90, stock: 10, image: '/imagens/bateria-automotiva.png' },
  { id: '2', name: 'Moura Moto MA6-D', description: '6Ah 12V - AGM VRLA para Motocicletas.', price: 189.90, stock: 15, image: '/imagens/bateria-moto.png' },
  { id: '3', name: 'Moura Clean 12MF105', description: '105Ah - Estacionária para Energia Solar.', price: 890.00, stock: 4, image: '/imagens/bateria-automotiva.png' }, // Usando placeholder automotiva por enquanto
  { id: '4', name: 'Moura M50ED', description: '50Ah 12V - Ideal para veículos populares.', price: 389.50, stock: 8, image: '/imagens/bateria-automotiva.png' },
  { id: '5', name: 'Moura M70KD', description: '70Ah 12V - Alta performance para SUVs.', price: 560.00, stock: 12, image: '/imagens/bateria-automotiva.png' },
  { id: '6', name: 'Moura Start Stop EFB', description: '72Ah - Tecnologia EFB para Start-Stop.', price: 980.00, stock: 6, image: '/imagens/bateria-automotiva.png' },
  { id: '7', name: 'Moura AGM 80Ah', description: '80Ah - Tecnologia AGM para veículos premium.', price: 1450.00, stock: 3, image: '/imagens/bateria-automotiva.png' },
  { id: '8', name: 'Moura Boat 100Ah', description: '100Ah - Náutica com proteção contra maresia.', price: 1100.00, stock: 5, image: '/imagens/bateria-automotiva.png' },
  { id: '9', name: 'Moura Log Diesel 150Ah', description: '150Ah - Linha pesada para caminhões.', price: 1350.00, stock: 10, image: '/imagens/bateria-automotiva.png' },
  { id: '10', name: 'Moura Log Diesel 180Ah', description: '180Ah - Alta durabilidade para frotas.', price: 1600.00, stock: 4, image: '/imagens/bateria-automotiva.png' },
  { id: '11', name: 'Moura Moto MA5-D', description: '5Ah 12V - Para scooters e motos leves.', price: 149.90, stock: 20, image: '/imagens/bateria-moto.png' },
  { id: '12', name: 'Moura Moto MA8-E', description: '8Ah 12V - Alta cilindrada.', price: 299.90, stock: 8, image: '/imagens/bateria-moto.png' },
  { id: '13', name: 'Moura VRLA 12MVA-7', description: '7Ah - Bateria selada para Nobreaks.', price: 120.00, stock: 50, image: '/imagens/bateria-moto.png' },
];

/**
 * Interface do Contexto
 * Define todas as funções e estados disponíveis globalmente na aplicação.
 */
interface TipoContextoLoja {
  produtos: Produto[];
  carrinho: ItemCarrinho[];
  isCarrinhoAberto: boolean;
  notificacoes: Notificacao[];

  // Ações de Produtos (CRUD)
  // Backend: POST /api/products
  adicionarProduto: (data: DadosProduto) => void;
  // Backend: PUT /api/products/{id}
  atualizarProduto: (id: string, data: DadosProduto) => void;
  // Backend: DELETE /api/products/{id}
  deletarProduto: (id: string) => void;

  // Ações do Carrinho
  adicionarAoCarrinho: (produto: Produto) => void;
  removerDoCarrinho: (idProduto: string) => void;
  atualizarQuantidadeCarrinho: (idProduto: string, delta: number) => void;

  // Backend: POST /api/orders (Checkout)
  finalizarCompra: () => void;

  alternarCarrinho: () => void;
  // UI Feedback
  adicionarNotificacao: (mensagem: string, tipo: TipoNotificacao) => void;
  resetarDados: () => void; // Nova função para debug/reset
}

const ContextoLoja = createContext<TipoContextoLoja | undefined>(undefined);

const CHAVE_STORAGE = 'moura_tech_produtos_v1';

/**
 * Componente Provider
 * Gerencia todo o estado da aplicação.
 * 
 * PARA INTEGRAÇÃO COM BACKEND:
 * 1. Substituir `useState` de `produtos` por `useEffect` com chamada `fetch('/api/products')`.
 * 2. Substituir `localStorage` por chamadas de API nas funções `adicionarProduto`, `atualizarProduto`, `deletarProduto`.
 * 3. `finalizarCompra` deve enviar o carrinho para `POST /api/orders`.
 */
export const ProvedorLoja: React.FC<PropsWithChildren> = ({ children }) => {
  // Inicialização Lazy do Estado (Lê do LocalStorage ou usa Mock)
  const [produtos, setProdutos] = useState<Produto[]>(() => {
    try {
      const dadosSalvos = localStorage.getItem(CHAVE_STORAGE);
      if (dadosSalvos) {
        return JSON.parse(dadosSalvos);
      }
    } catch (error) {
      console.error('Erro ao carregar dados do localStorage:', error);
    }
    return PRODUTOS_INICIAIS;
  });

  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);
  const [isCarrinhoAberto, setIsCarrinhoAberto] = useState(false);
  const [notificacoes, setNotificacoes] = useState<Notificacao[]>([]);

  // Contador de ID (Simula Auto-Increment do Banco de Dados)
  const [ultimoId, setUltimoId] = useState<number>(() => {
    // Calcula o maior ID existente nos produtos atuais (seja do storage ou iniciais)
    const maiorId = produtos.reduce((max, p) => {
      const idNum = parseInt(p.id, 10);
      return !isNaN(idNum) && idNum > max ? idNum : max;
    }, 0);
    return maiorId;
  });

  // Persistência local (Simulando Banco de Dados)
  useEffect(() => {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(produtos));
  }, [produtos]);

  // --- Sistema de Notificação ---
  const adicionarNotificacao = (message: string, type: TipoNotificacao) => {
    const id = Date.now().toString();
    setNotificacoes(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotificacoes(prev => prev.filter(n => n.id !== id));
    }, 3000);
  };

  // --- Lógica de Negócio de Produtos ---
  const adicionarProduto = (data: DadosProduto) => {
    /* BACKEND TODO: Substituir por chamada API
       const response = await api.post('/products', data);
       setProdutos([...produtos, response.data]);
    */
    // Gerar ID sequencial
    const nextId = ultimoId + 1;

    // Atualizar Estado e Persistência
    setUltimoId(nextId);

    // Fallback de imagem
    let imagemFinal = data.image;
    if (!imagemFinal || imagemFinal.trim() === '') {
      imagemFinal = data.name.toLowerCase().includes('moto')
        ? '/imagens/bateria-moto.png'
        : '/imagens/bateria-automotiva.png';
    }

    const newProduct: Produto = {
      ...data,
      id: nextId.toString(),
      image: imagemFinal
    };
    setProdutos(prev => [newProduct, ...prev]); // Adiciona ao topo
    adicionarNotificacao('Produto cadastrado com sucesso!', 'success');
  };

  const atualizarProduto = (id: string, data: DadosProduto) => {
    /* BACKEND TODO: Substituir por chamada API
       await api.put(`/products/${id}`, data);
       // Atualizar estado local
    */
    setProdutos(prev => prev.map(p => p.id === id ? { ...data, id } : p));
    adicionarNotificacao('Produto atualizado com sucesso!', 'success');
  };

  const deletarProduto = (id: string) => {
    /* BACKEND TODO: Substituir por chamada API
       await api.delete(`/products/${id}`);
    */
    setProdutos(prev => prev.filter(p => p.id !== id));
    // Remove do carrinho também
    setCarrinho(prev => prev.filter(item => item.id !== id));
    adicionarNotificacao('Produto removido.', 'success');
  };

  const resetarDados = () => {
    if (window.confirm("Isso apagará todas as alterações e restaurará os produtos originais. Continuar?")) {
      setProdutos(PRODUTOS_INICIAIS);
      localStorage.removeItem(CHAVE_STORAGE);
      window.location.reload();
    }
  };

  // --- Lógica de Negócio do Carrinho ---
  const adicionarAoCarrinho = (produto: Produto) => {
    // Validação de Estoque (Também deve existir no Backend)
    const existingItem = carrinho.find(item => item.id === produto.id);
    const currentQtyInCart = existingItem ? existingItem.quantity : 0;

    if (currentQtyInCart + 1 > produto.stock) {
      adicionarNotificacao(`Estoque insuficiente! Apenas ${produto.stock} disponíveis.`, 'error');
      return;
    }

    setCarrinho(prev => {
      if (existingItem) {
        return prev.map(item =>
          item.id === produto.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...produto, quantity: 1 }];
    });
    adicionarNotificacao('Adicionado ao carrinho', 'success');
  };

  const removerDoCarrinho = (productId: string) => {
    setCarrinho(prev => prev.filter(item => item.id !== productId));
  };

  const atualizarQuantidadeCarrinho = (productId: string, delta: number) => {
    const product = produtos.find(p => p.id === productId);
    if (!product) return;

    setCarrinho(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = item.quantity + delta;

        // Validação: Min 1
        if (newQty < 1) return item;

        // Validação: Max Estoque
        if (newQty > product.stock) {
          adicionarNotificacao('Estoque máximo atingido para este item.', 'error');
          return item;
        }

        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const finalizarCompra = () => {
    if (carrinho.length === 0) {
      adicionarNotificacao('Seu carrinho está vazio.', 'error');
      return;
    }

    /* BACKEND TODO: Enviar pedido para processamento
       const order = { items: carrinho.map(item => ({ id: item.id, qty: item.quantity })) };
       await api.post('/orders', order);
    */
    // Simulação Frontend: Baixa no estoque local
    setProdutos(prevProducts => {
      return prevProducts.map(prod => {
        const cartItem = carrinho.find(c => c.id === prod.id);
        if (cartItem) {
          return { ...prod, stock: prod.stock - cartItem.quantity };
        }
        return prod;
      });
    });

    setCarrinho([]);
    setIsCarrinhoAberto(false);
    adicionarNotificacao('Pedido realizado com sucesso!', 'success');
  };

  const alternarCarrinho = () => setIsCarrinhoAberto(!isCarrinhoAberto);

  return (
    <ContextoLoja.Provider value={{
      produtos,
      carrinho,
      isCarrinhoAberto,
      notificacoes,
      adicionarProduto,
      atualizarProduto,
      deletarProduto,
      adicionarAoCarrinho,
      removerDoCarrinho,
      atualizarQuantidadeCarrinho,
      finalizarCompra,
      alternarCarrinho,
      adicionarNotificacao,
      resetarDados
    }}>
      {children}
    </ContextoLoja.Provider>
  );
};

export const useLoja = () => {
  const context = useContext(ContextoLoja);
  if (context === undefined) {
    throw new Error('useLoja deve ser usado dentro de um ProvedorLoja');
  }
  return context;
};