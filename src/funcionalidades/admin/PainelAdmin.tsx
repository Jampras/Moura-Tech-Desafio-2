import React, { useState } from 'react';
import { useLoja } from '../../contextos/ContextoLoja';
import { Botao } from '../../componentes/ui/Botao';
import { Modal } from '../../componentes/ui/Modal';
import { FormularioProduto } from '../produtos/FormularioProduto';
import { Produto, DadosProduto } from '../../tipos';
import { Plus, Edit, Trash2, Package, ChevronLeft, ChevronRight, AlertTriangle } from 'lucide-react';

const ITENS_POR_PAGINA = 10;

/**
 * Componente PainelAdmin
 * 
 * Interface de gestão para administradores do sistema.
 * Permite criar, editar e excluir produtos.
 * 
 * Fluxo de Dados:
 * 1. Listagem: Lê `produtos` do Contexto.
 * 2. Edição/Criação: Abre Modal com `FormularioProduto`. Ao salvar, chama `adicionarProduto` ou `atualizarProduto` no Contexto.
 * 3. Exclusão: Abre Modal de confirmação e chama `deletarProduto`.
 */
export const PainelAdmin: React.FC = () => {
  const { produtos, adicionarProduto, atualizarProduto, deletarProduto } = useLoja();
  // ...

  // State for Edit/Create Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [produtoEditando, setProdutoEditando] = useState<Produto | undefined>(undefined);

  // State for Delete Confirmation Modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [produtoParaDeletar, setProdutoParaDeletar] = useState<Produto | undefined>(undefined);

  const [paginaAtual, setPaginaAtual] = useState(1);

  // Lógica de Paginação
  const totalPaginas = Math.ceil(produtos.length / ITENS_POR_PAGINA);
  const indiceInicial = (paginaAtual - 1) * ITENS_POR_PAGINA;
  const produtosAtuais = produtos.slice(indiceInicial, indiceInicial + ITENS_POR_PAGINA);

  const handleAddNew = () => {
    setProdutoEditando(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (produto: Produto) => {
    setProdutoEditando(produto);
    setIsModalOpen(true);
  };

  const handleRequestDelete = (produto: Produto) => {
    setProdutoParaDeletar(produto);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (produtoParaDeletar) {
      deletarProduto(produtoParaDeletar.id);

      // Ajustar página se apagar o último item da página
      if (produtosAtuais.length === 1 && paginaAtual > 1) {
        setPaginaAtual(prev => prev - 1);
      }

      setIsDeleteModalOpen(false);
      setProdutoParaDeletar(undefined);
    }
  };

  const handleFormSubmit = (data: DadosProduto) => {
    if (produtoEditando) {
      atualizarProduto(produtoEditando.id, data);
    } else {
      adicionarProduto(data);
      // Resetar para primeira página para ver novo item
      setPaginaAtual(1);
    }
    setIsModalOpen(false);
  };

  const handlePageChange = (page: number) => {
    setPaginaAtual(page);
  };

  return (
    <div className="animate-in fade-in duration-500 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Package className="text-moura-blue" /> Gestão de Estoque
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Total de {produtos.length} produtos cadastrados.
          </p>
        </div>
        <Botao onClick={handleAddNew} variant="secondary" className="shadow-md">
          <Plus size={18} className="mr-2" /> Novo Produto
        </Botao>
      </div>

      {/* Admin Table Grid */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[400px]">
        <div className="grid grid-cols-12 bg-slate-50 p-4 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
          <div className="col-span-5 md:col-span-4">Produto</div>
          <div className="col-span-3 md:col-span-2 text-right">Preço</div>
          <div className="col-span-2 text-center">Estoque</div>
          <div className="col-span-2 md:col-span-4 text-right">Ações</div>
        </div>

        <div className="divide-y divide-slate-100 flex-1">
          {produtosAtuais.map(produto => (
            <div key={produto.id} className="grid grid-cols-12 p-4 items-center hover:bg-slate-50 transition-colors animate-in fade-in duration-300">

              {/* Product Info */}
              <div className="col-span-5 md:col-span-4 flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded border border-slate-200 p-1 shrink-0">
                  <img src={produto.image} alt="" className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">{produto.name}</div>
                  <div className="text-xs text-slate-400 font-mono hidden sm:block">ID: {produto.id}</div>
                </div>
              </div>

              {/* Price */}
              <div className="col-span-3 md:col-span-2 text-right font-mono text-sm font-medium text-slate-700">
                R$ {produto.price.toFixed(2)}
              </div>

              {/* Stock */}
              <div className="col-span-2 text-center">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${produto.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {produto.stock}
                </span>
              </div>

              {/* Actions */}
              <div className="col-span-2 md:col-span-4 flex justify-end gap-2">
                <button
                  onClick={() => handleEdit(produto)}
                  className="p-2 text-slate-400 hover:text-moura-blue hover:bg-blue-50 rounded transition-colors"
                  title="Editar"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => handleRequestDelete(produto)}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                  title="Excluir"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}

          {produtos.length === 0 && (
            <div className="p-8 text-center text-slate-500 text-sm">
              Nenhum produto cadastrado.
            </div>
          )}
        </div>

        {/* Admin Pagination Footer */}
        {produtos.length > 0 && (
          <div className="bg-slate-50 border-t border-slate-200 p-4 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">
              Página {paginaAtual} de {totalPaginas}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => handlePageChange(Math.max(1, paginaAtual - 1))}
                disabled={paginaAtual === 1}
                className="p-1.5 rounded bg-white border border-slate-300 text-slate-600 hover:text-moura-blue disabled:opacity-50"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => handlePageChange(Math.min(totalPaginas, paginaAtual + 1))}
                disabled={paginaAtual === totalPaginas}
                className="p-1.5 rounded bg-white border border-slate-300 text-slate-600 hover:text-moura-blue disabled:opacity-50"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Edit/Create Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={produtoEditando ? "Editar Produto" : "Novo Produto"}
      >
        <FormularioProduto
          dadosIniciais={produtoEditando}
          onSubmit={handleFormSubmit}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirmar Exclusão"
      >
        <div className="space-y-4">
          <div className="flex items-start gap-4 p-4 bg-red-50 rounded-md border border-red-100">
            <AlertTriangle className="text-red-600 shrink-0" size={24} />
            <div>
              <h3 className="text-red-800 font-bold">Atenção</h3>
              <p className="text-red-700 text-sm mt-1">
                Tem certeza que deseja excluir o produto <b>{produtoParaDeletar?.name}</b>?
                <br />
                Esta ação não pode ser desfeita.
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Botao variant="ghost" onClick={() => setIsDeleteModalOpen(false)}>
              Cancelar
            </Botao>
            <Botao variant="danger" onClick={confirmDelete}>
              Sim, Excluir Produto
            </Botao>
          </div>
        </div>
      </Modal>
    </div>
  );
};