import React from 'react';

export const Painel = () => (
  <section className="space-y-6">
    <header>
      <h1 className="text-2xl font-semibold mb-2 text-[--primary-300]">Painel</h1>
      <p className="text-[--text-200]">Visão geral do sistema.</p>
    </header>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="rounded-xl bg-white/90 backdrop-blur ring-1 ring-[--bg-300] p-4">
        <div className="text-sm text-[--text-200]">Usuários</div>
        <div className="text-2xl font-bold text-[--text-100]">1,284</div>
      </div>
      <div className="rounded-xl bg-white/90 backdrop-blur ring-1 ring-[--bg-300] p-4">
        <div className="text-sm text-[--text-200]">Conversões</div>
        <div className="text-2xl font-bold text-[--text-100]">312</div>
      </div>
      <div className="rounded-xl bg-white/90 backdrop-blur ring-1 ring-[--bg-300] p-4">
        <div className="text-sm text-[--text-200]">Receita</div>
        <div className="text-2xl font-bold text-[--text-100]">R$ 18.4k</div>
      </div>
    </div>
  </section>
);

export const Perfil = () => (
  <section className="space-y-4">
    <header>
      <h1 className="text-2xl font-semibold mb-2 text-[--primary-300]">Perfil</h1>
      <p className="text-[--text-200]">Informações do usuário.</p>
    </header>
    <div className="rounded-xl bg-white/90 backdrop-blur ring-1 ring-[--bg-300] p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-[--text-200]">Nome</label>
          <div className="text-[--text-100] font-medium">Usuário Teste</div>
        </div>
        <div>
          <label className="text-xs text-[--text-200]">E-mail</label>
          <div className="text-[--text-100] font-medium">email@dominio.com</div>
        </div>
      </div>
    </div>
  </section>
);

export const Config = () => (
  <section className="space-y-4">
    <header>
      <h1 className="text-2xl font-semibold mb-2 text-[--primary-300]">Configurações</h1>
      <p className="text-[--text-200]">Preferências da aplicação.</p>
    </header>
    <div className="rounded-xl bg-white/90 backdrop-blur ring-1 ring-[--bg-300] p-4">
      <ul className="list-disc pl-5 text-[--text-100]">
        <li>Notificações por e-mail</li>
        <li>Relatórios automáticos</li>
        <li>Exportar dados</li>
      </ul>
    </div>
  </section>
);


