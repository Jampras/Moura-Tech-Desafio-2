import React, { useState } from 'react';
import { useLoja } from '../../contextos/ContextoLoja';
import { CardProduto } from './CardProduto';
import { Package, Search, ChevronLeft, ChevronRight } from 'lucide-react';

const ITENS_POR_PAGINA = 8;

/**
 * Componente ListaProdutos (Catálogo)
 * 
 * Exibe a vitrine de produtos para o cliente final.
 * 
 * Integração:
 * - Consome dados de `useLoja().produtos` (que virão do GET /api/products).
 * - Implementa paginação local (no futuro, pode ser paginação server-side: GET /api/products?page=1).
 * - Filtro de busca local (no futuro: GET /api/products?search= termo).
 */
export const ListaProdutos: React.FC = () => {
  const { produtos } = useLoja();
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [termoBusca, setTermoBusca] = useState('');

  // Lógica de Paginação
  const totalPaginas = Math.ceil(produtos.length / ITENS_POR_PAGINA);
  const indiceInicial = (paginaAtual - 1) * ITENS_POR_PAGINA;
  const produtosAtuais = produtos.slice(indiceInicial, indiceInicial + ITENS_POR_PAGINA);

  const handlePageChange = (page: number) => {
    setPaginaAtual(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="animate-in fade-in duration-500 pb-12">
      <div className="mb-8 border-b border-slate-200 pb-4 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Catálogo de Produtos</h2>
          <p className="text-slate-500 text-sm mt-1">
            Exibindo página {paginaAtual} de {totalPaginas} • Total de {produtos.length} produtos
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 min-h-[400px]">
        {produtosAtuais.map(produto => (
          <CardProduto
            key={produto.id}
            produto={produto}
            mostrarBotaoEditar={false}
          />
        ))}
      </div>

      {produtos.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <p className="text-lg">Nenhum produto disponível no catálogo.</p>
        </div>
      ) : (
        /* Pagination Controls */
        <div className="mt-12 flex justify-center items-center gap-2">
          <button
            onClick={() => handlePageChange(Math.max(1, paginaAtual - 1))}
            disabled={paginaAtual === 1}
            className="p-2 rounded-md border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex gap-1">
            {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`w-10 h-10 rounded-md text-sm font-bold transition-all ${paginaAtual === page
                  ? 'bg-moura-blue text-white shadow-md'
                  : 'bg-white border border-slate-300 text-slate-600 hover:bg-slate-50 hover:border-slate-400'
                  }`}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            onClick={() => handlePageChange(Math.min(totalPaginas, paginaAtual + 1))}
            disabled={paginaAtual === totalPaginas}
            className="p-2 rounded-md border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
};