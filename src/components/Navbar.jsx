import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const navLinkClass = ({ isActive }) =>
  `px-3 py-2 rounded-md text-sm font-medium transition-all ${
    isActive
      ? 'bg-white/20 text-white shadow-sm'
      : 'text-white/90 hover:text-white hover:bg-white/10'
  }`;

const Navbar = () => {
  const { logout, user } = useAuth();
  const { themeId, setThemeId, availableThemes } = useTheme();

  return (
    <nav className="w-full sticky top-0 z-40 bg-gradient-to-r from-[--primary-300] via-[--primary-300] to-[--primary-200]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/dashboard/painel" className="text-lg font-semibold text-white tracking-tight">
              MinhaApp
            </Link>
            <div className="hidden md:flex items-center gap-2">
              <NavLink to="/dashboard/painel" className={navLinkClass}>Painel</NavLink>
              <NavLink to="/dashboard/perfil" className={navLinkClass}>Perfil</NavLink>
              <NavLink to="/dashboard/config" className={navLinkClass}>Config</NavLink>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <select
              aria-label="Selecionar tema"
              value={themeId}
              onChange={(e) => setThemeId(e.target.value)}
              className="border border-white/20 rounded-md bg-white/10 text-white px-2 py-1 focus:outline-none focus:ring-2 focus:ring-white/40"
            >
              {availableThemes.map(t => (
                <option key={t.id} value={t.id} className="text-[--text-100]">{t.label}</option>
              ))}
            </select>
            <div className="hidden sm:block text-sm text-white">
              {user?.name || user?.email}
            </div>
            <button
              onClick={logout}
              className="px-3 py-2 rounded-md text-sm font-medium bg-white/15 hover:bg-white/25 text-white ring-1 ring-white/20"
            >
              Sair
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


