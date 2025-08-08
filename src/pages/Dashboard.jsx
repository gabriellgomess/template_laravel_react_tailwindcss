import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-[--bg-100] text-[--text-100]">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <aside className="hidden lg:block lg:col-span-1">
            <div className="sticky top-20 rounded-2xl bg-[--bg-200] ring-1 ring-[--bg-300] p-4 space-y-3">
              <h3 className="text-sm font-semibold text-[--text-200]">Atalhos</h3>
              <ul className="text-sm text-[--text-200] space-y-2">
                <li>Relatórios</li>
                <li>Últimas ações</li>
                <li>Suporte</li>
              </ul>
            </div>
          </aside>
          <section className="lg:col-span-3">
            <div className="rounded-2xl bg-white ring-1 ring-[--bg-300] p-6">
              <Outlet />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;


