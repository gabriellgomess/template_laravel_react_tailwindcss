import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await login(email, password);
    if (res.ok) {
      navigate(from, { replace: true });
    } else {
      setError(res.message || 'Falha no login');
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-[--bg-100] text-[--text-100]">
      <div className="relative hidden md:block overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[--primary-300] via-[--primary-200] to-[--primary-100]" />
        <div className="absolute inset-0 mix-blend-overlay opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, white 2px, transparent 2px), radial-gradient(circle at 80% 30%, white 2px, transparent 2px), radial-gradient(circle at 50% 70%, white 2px, transparent 2px)', backgroundSize: '120px 120px' }} />
        <div className="relative z-10 h-full w-full flex items-center justify-center p-8">
          <div className="max-w-sm text-center text-white">
            <h2 className="text-3xl font-extrabold mb-2">Bem-vindo de volta</h2>
            <p className="text-white/90">Acesse sua conta para continuar.</p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-md bg-white p-6 md:p-8 rounded-2xl shadow-xl ring-1 ring-[--bg-300]">
          <h2 className="text-2xl font-semibold mb-1 text-[--primary-300]">Login</h2>
          <p className="text-sm text-[--text-200] mb-4">Use seu e-mail e senha cadastrados.</p>
          {error && (
            <div className="mb-3 text-sm text-red-700 bg-red-100 px-3 py-2 rounded">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">E-mail</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-[--bg-300] rounded-md px-3 py-2 bg-white text-[--text-100] focus:outline-none focus:ring-2 focus:ring-[--primary-200]"
                required
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Senha</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-[--bg-300] rounded-md px-3 py-2 bg-white text-[--text-100] focus:outline-none focus:ring-2 focus:ring-[--primary-200]"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-[--primary-300] to-[--primary-200] text-white font-semibold shadow hover:opacity-95 disabled:opacity-60"
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>
          <div className="text-sm text-[--text-200] mt-4">
            <Link to="/">Voltar para Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;


