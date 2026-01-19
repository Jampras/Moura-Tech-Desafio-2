import React, { useState } from 'react';
import { ProvedorLoja, useLoja } from './contextos/ContextoLoja';
import { Navbar } from './componentes/layout/Navbar';
import { ListaProdutos } from './funcionalidades/produtos/ListaProdutos';
import { PainelAdmin } from './funcionalidades/admin/PainelAdmin';
import { GavetaCarrinho } from './funcionalidades/carrinho/GavetaCarrinho';

// Simple Notification Component
const ContainerNotificacoes = () => {
  const { notificacoes } = useLoja();
  if (notificacoes.length === 0) return null;
  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-3 pointer-events-none">
      {notificacoes.map((notificacao) => (
        <div key={notificacao.id} className={`px-4 py-3 rounded shadow-lg text-sm font-bold bg-white border-l-4 animate-in slide-in-from-right fade-in duration-300 ${notificacao.type === 'success' ? 'border-green-500 text-slate-800' : 'border-blue-500 text-slate-800'}`}>
          {notificacao.message}
        </div>
      ))}
    </div>
  );
}

function ConteudoApp() {
  const [visaoAtual, setVisaoAtual] = useState<'catalog' | 'admin'>('catalog');

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 font-sans">
      <Navbar currentView={visaoAtual} onViewChange={setVisaoAtual} />

      <main className="flex-1 w-full max-w-[1600px] mx-auto p-6">
        {visaoAtual === 'catalog' ? (
          <ListaProdutos />
        ) : (
          <PainelAdmin />
        )}
      </main>

      <GavetaCarrinho />
      <ContainerNotificacoes />
    </div>
  );
}

function App() {
  return (
    <ProvedorLoja>
      <ConteudoApp />
    </ProvedorLoja>
  );
}

export default App;