import React from 'react';
import { Produto } from '../../tipos';
import { Botao } from '../../componentes/ui/Botao';
import { ShoppingCart, BellRing } from 'lucide-react';
import { useLoja } from '../../contextos/ContextoLoja';

interface PropsCardProduto {
  produto: Produto;
  onEdit?: (produto: Produto) => void;
  mostrarBotaoEditar?: boolean;
}

export const CardProduto: React.FC<PropsCardProduto> = ({ produto }) => {
  const { adicionarAoCarrinho, adicionarNotificacao } = useLoja();
  const temEstoque = produto.stock > 0;
  const poucoEstoque = produto.stock > 0 && produto.stock < 5;

  const handleAction = () => {
    if (temEstoque) {
      adicionarAoCarrinho(produto);
    } else {
      adicionarNotificacao(`Você será avisado quando ${produto.name} chegar.`, 'info');
    }
  };

  return (
    <div className="group flex flex-col bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-moura-blue/30 transition-all duration-300 h-full overflow-hidden relative">

      {/* Top Status Strip */}
      <div className={`h-1 w-full absolute top-0 left-0 z-10 ${temEstoque ? (poucoEstoque ? 'bg-amber-400' : 'bg-emerald-500') : 'bg-red-500'}`} />

      {/* Image Area */}
      <div className="h-52 p-6 bg-slate-50/50 flex items-center justify-center border-b border-slate-100 relative group-hover:bg-slate-50 transition-colors">
        {/* SKU Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="text-[10px] font-bold tracking-wider text-slate-400 font-mono bg-white/80 px-2 py-1 rounded backdrop-blur-sm border border-slate-200">
            COD. {produto.id.padStart(3, '0')}
          </span>
        </div>

        {/* Status Badge */}
        <div className="absolute top-4 right-4 z-10">
          {temEstoque ? (
            <span className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide border shadow-sm ${poucoEstoque ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-white text-emerald-700 border-emerald-100'}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${poucoEstoque ? 'bg-amber-500' : 'bg-emerald-500'}`}></span>
              {poucoEstoque ? 'Poucas Unidades' : 'Em Estoque'}
            </span>
          ) : (
            <span className="flex items-center gap-1.5 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide bg-red-50 text-red-700 border border-red-200">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
              Indisponível
            </span>
          )}
        </div>

        <img
          src={produto.image}
          alt={produto.name}
          className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 ease-out"
        />
      </div>

      {/* Content Area */}
      <div className="p-5 flex flex-col flex-1">

        {/* Title */}
        <h3 className="font-bold text-slate-900 text-lg leading-tight mb-2 group-hover:text-moura-blue transition-colors line-clamp-1" title={produto.name}>
          {produto.name}
        </h3>

        {/* Specs/Desc */}
        <p className="text-xs text-slate-500 line-clamp-2 mb-4 leading-relaxed h-[2.5em]">
          {produto.description}
        </p>

        {/* Stock Indicator Bar */}
        {temEstoque && (
          <div className="mb-5">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Disponibilidade</span>
              <span className="text-[10px] text-slate-600 font-mono font-medium">{produto.stock} un.</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${poucoEstoque ? 'bg-amber-400' : 'bg-moura-blue'}`}
                style={{ width: `${Math.min((produto.stock / 20) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-auto pt-4 border-t border-slate-100 flex items-end justify-between gap-3">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase mb-0.5 tracking-wider">Preço Unitário</p>
            <div className="flex items-baseline gap-0.5">
              <span className="text-xs text-slate-500 font-medium self-start mt-1">R$</span>
              <span className="text-2xl font-extrabold text-slate-900 font-mono tracking-tight">
                {produto.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          <Botao
            size="sm"
            variant={temEstoque ? 'secondary' : 'outline'}
            onClick={handleAction}
            className={`h-10 px-4 shadow-sm font-bold min-w-[110px] ${!temEstoque && 'border-dashed opacity-80'}`}
          >
            {temEstoque ? (
              <>
                <ShoppingCart size={18} className="mr-2" />
                Comprar
              </>
            ) : (
              <>
                <BellRing size={18} className="mr-2" />
                Avise-me
              </>
            )}
          </Botao>
        </div>
      </div>
    </div>
  );
};