import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { availableThemes, DEFAULT_THEME_ID } from '../theme/config';
import '../theme/themes.css';

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [themeId, setThemeId] = useState(() => {
    return localStorage.getItem('app.theme') || DEFAULT_THEME_ID;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeId);
    localStorage.setItem('app.theme', themeId);
  }, [themeId]);

  const value = useMemo(() => ({ themeId, setThemeId, availableThemes }), [themeId]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme deve ser usado dentro de ThemeProvider');
  return ctx;
};


