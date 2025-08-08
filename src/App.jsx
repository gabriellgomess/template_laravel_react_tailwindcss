import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './routes/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import DashboardLayout from './pages/Dashboard';
import { Config, Painel, Perfil } from './pages/DashboardPages';

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />

            <Route element={<ProtectedRoute />}> 
              <Route path="/dashboard" element={<DashboardLayout />}> 
                <Route index element={<Navigate to="painel" replace />} />
                <Route path="painel" element={<Painel />} />
                <Route path="perfil" element={<Perfil />} />
                <Route path="config" element={<Config />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
