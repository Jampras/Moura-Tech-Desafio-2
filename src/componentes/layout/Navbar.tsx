import React from 'react';
import { ShoppingCart, Zap, LayoutGrid, Settings } from 'lucide-react';
import { useLoja } from '../../contextos/ContextoLoja';

interface NavbarProps {
  currentView: 'catalog' | 'admin';
  onViewChange: (view: 'catalog' | 'admin') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onViewChange }) => {
  const { carrinho, alternarCarrinho } = useLoja();
  const cartCount = carrinho.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="bg-moura-dark text-white shadow-md border-b border-blue-900 sticky top-0 z-40">
      <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">

        {/* Brand */}
        <div className="flex items-center gap-3 select-none cursor-pointer" onClick={() => onViewChange('catalog')}>
          <div className="w-8 h-8 bg-moura-yellow rounded flex items-center justify-center text-moura-dark shadow-lg">
            <Zap size={20} fill="currentColor" strokeWidth={3} />
          </div>
          <div>
            <h1 className="font-extrabold text-xl leading-none">MOURA</h1>
            <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest leading-none">Portal B2B</p>
          </div>
        </div>

        {/* Navigation Switcher */}
        <div className="flex bg-blue-900/50 p-1 rounded-lg border border-blue-800">
          <button
            onClick={() => onViewChange('catalog')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-bold transition-all ${currentView === 'catalog'
                ? 'bg-moura-yellow text-moura-dark shadow-sm'
                : 'text-blue-200 hover:text-white hover:bg-white/5'
              }`}
          >
            <LayoutGrid size={16} /> Catálogo
          </button>
          <button
            onClick={() => onViewChange('admin')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-bold transition-all ${currentView === 'admin'
                ? 'bg-white text-moura-dark shadow-sm'
                : 'text-blue-200 hover:text-white hover:bg-white/5'
              }`}
          >
            <Settings size={16} /> Admin
          </button>
        </div>

        {/* Cart Action */}
        <button
          onClick={alternarCarrinho}
          className={`
            relative flex items-center gap-3 px-4 py-2 rounded-md transition-all border
            ${cartCount > 0
              ? 'bg-blue-600 text-white border-blue-500 hover:bg-blue-500'
              : 'bg-transparent text-blue-300 border-blue-800 hover:border-blue-600'}
          `}
        >
          <div className="relative">
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-moura-yellow text-moura-dark text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-sm font-bold hidden sm:inline">Carrinho</span>
        </button>
      </div>
    </nav>
  );
};