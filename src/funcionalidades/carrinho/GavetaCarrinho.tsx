
import React, { useEffect, useRef } from 'react';
import { useLoja } from '../../contextos/ContextoLoja';
import { X, ShoppingCart, Plus, Minus, Trash2, ShoppingBag, ShieldCheck, FileText, ArrowRight } from 'lucide-react';
import { Botao } from '../../componentes/ui/Botao';

/**
 * Componente GavetaCarrinho (CartDrawer)
 * 
 * Exibe os itens selecionados pelo usuário em um painel lateral (Drawer).
 * 
 * Funcionalidades:
 * - Listar itens em `carrinho` (Contexto).
 * - Alterar quantidades (`atualizarQuantidadeCarrinho`).
 * - Remover itens (`removerDoCarrinho`).
 * - Checkout: Chama `finalizarCompra` do Contexto (que deveria enviar o pedido ao Backend).
 */
export const GavetaCarrinho: React.FC = () => {
  const {
    carrinho,
    isCarrinhoAberto,
    alternarCarrinho,
    removerDoCarrinho,
    atualizarQuantidadeCarrinho,
    finalizarCompra
  } = useLoja();

  const subtotal = carrinho.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const total = subtotal;

  if (!isCarrinhoAberto) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-slate-900/70 z-40 backdrop-blur-[2px] transition-opacity duration-300"
        onClick={alternarCarrinho}
      />

      <div className="fixed inset-y-0 right-0 z-50 w-full md:max-w-[550px] bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300 border-l border-slate-200">

        {/* Header - Corporate Blue */}
        <div className="bg-moura-dark text-white px-6 py-5 flex items-center justify-between shadow-md z-10">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-md border border-white/10">
              <ShoppingBag size={20} className="text-moura-yellow" />
            </div>
            <div>
              <h2 className="font-bold text-lg leading-none mb-1">Resumo do Pedido</h2>
              <p className="text-xs text-blue-200 font-mono">ID: #{Date.now().toString().slice(-6)}</p>
            </div>
          </div>
          <button
            onClick={alternarCarrinho}
            className="p-2 text-blue-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
          >
            <X size={24} />
          </button>
        </div>

        {/* Info Strip */}
        <div className="bg-blue-50 px-6 py-2 border-b border-blue-100 flex items-center gap-2 text-xs text-blue-800 font-medium">
          <ShieldCheck size={14} />
          <span>Compra segura faturada para <b>Empresa Demo LTDA</b></span>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
          {carrinho.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-6">
              <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center opacity-50">
                <FileText size={40} className="text-slate-400" />
              </div>
              <div className="text-center">
                <p className="font-bold text-slate-700 text-lg">Sem itens no pedido</p>
                <p className="text-sm text-slate-500 mt-1 max-w-[240px] mx-auto">Selecione produtos do catálogo para iniciar uma cotação.</p>
              </div>
              <Botao variant="outline" onClick={alternarCarrinho} className="mt-4 border-slate-300 bg-white">Voltar ao Catálogo</Botao>
            </div>
          ) : (
            carrinho.map((item) => (
              <div key={item.id} className="group flex gap-4 bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:border-moura-blue transition-colors">

                <div className="w-20 h-20 bg-slate-100 rounded-md border border-slate-100 flex items-center justify-center shrink-0 p-2">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-bold text-sm text-slate-800 leading-tight line-clamp-2" title={item.name}>
                      {item.name}
                    </h3>
                    <button
                      onClick={() => removerDoCarrinho(item.id)}
                      className="text-slate-300 hover:text-red-600 transition-colors p-1"
                      title="Remover item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="text-xs text-slate-500 font-mono">
                      R$ {item.price.toFixed(2)} un.
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center bg-slate-100 rounded border border-slate-300 h-8">
                        <button
                          onClick={() => atualizarQuantidadeCarrinho(item.id, -1)}
                          className="w-8 h-full flex items-center justify-center text-slate-600 hover:text-moura-blue hover:bg-white rounded-l transition-colors"
                        >
                          <Minus size={12} strokeWidth={3} />
                        </button>
                        <div className="w-10 text-center text-sm font-bold text-slate-900 border-x border-slate-300 bg-white h-full flex items-center justify-center font-mono-numbers">
                          {item.quantity}
                        </div>
                        <button
                          onClick={() => atualizarQuantidadeCarrinho(item.id, 1)}
                          className="w-8 h-full flex items-center justify-center text-slate-600 hover:text-moura-blue hover:bg-white rounded-r transition-colors"
                        >
                          <Plus size={12} strokeWidth={3} />
                        </button>
                      </div>
                      <div className="text-right min-w-[80px]">
                        <span className="block text-[10px] text-slate-400 font-bold uppercase">Total Item</span>
                        <span className="text-sm font-bold text-moura-blue font-mono-numbers">
                          R$ {(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Invoice Summary */}
        {carrinho.length > 0 && (
          <div className="bg-white border-t border-slate-200 p-6 shadow-[0_-8px_30px_rgba(0,0,0,0.03)] z-20">
            <div className="space-y-2 mb-6">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Subtotal (Sem impostos)</span>
                <span className="text-slate-900 font-medium font-mono-numbers">R$ {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Frete Estimado</span>
                <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded text-xs uppercase tracking-wider">CIF Gratuito</span>
              </div>
              <div className="my-4 border-t border-slate-100"></div>
              <div className="flex justify-between items-center">
                <span className="text-base font-bold text-slate-900">Valor Total</span>
                <span className="text-2xl font-bold text-moura-blue font-mono-numbers">R$ {total.toFixed(2)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Botao variant="outline" onClick={alternarCarrinho} className="font-semibold text-slate-600 border-slate-300 h-12">
                Continuar Comprando
              </Botao>
              <Botao
                variant="secondary"
                onClick={finalizarCompra}
                className="shadow-md font-bold text-slate-900 h-12"
              >
                Finalizar Pedido <ArrowRight size={18} className="ml-2" />
              </Botao>
            </div>
          </div>
        )}
      </div>
    </>
  );
};