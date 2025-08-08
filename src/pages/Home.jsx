import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[--bg-100] via-[--bg-200] to-[--bg-300] text-[--text-100] flex items-center justify-center px-4">
      <div className="max-w-3xl w-full text-center">
        <div className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-[--accent-100] text-[--text-100] mb-4">
          Pronto para usar em vários projetos
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight">
          Um boilerplate moderno com
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[--primary-300] via-[--primary-200] to-[--primary-300]"> autenticação</span>,
          rotas protegidas e temas
        </h1>
        <p className="text-[--text-200] mb-8">
          Construa aplicações rapidamente com um design elegante e componentes prontos.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/login"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[--primary-300] to-[--primary-200] text-white font-semibold shadow hover:opacity-95"
          >
            Entrar
          </Link>
          <Link
            to="/dashboard"
            className="px-6 py-3 rounded-xl bg-white text-[--primary-300] font-semibold shadow ring-1 ring-[--primary-100] hover:bg-[--bg-100]"
          >
            Ver Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;


