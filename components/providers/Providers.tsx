'use client';

import { ReactNode, useEffect } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { darkTheme } from '@/lib/theme';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  useEffect(() => {
    document.documentElement.classList.add('dark');
    const hash = window.location.hash;
    if (hash) {
      // The hero adapts to reduced motion and Blueprint loads asynchronously and changes the offset of all following sections.
      const target = document.getElementById(hash.slice(1));
      const blueprint = document.getElementById('blueprint');
      if (!target || !blueprint || !('ResizeObserver' in window)) return undefined;
      const observer = new ResizeObserver(() => {
        if (location.hash === hash) target.scrollIntoView({ behavior: 'instant' });
      });
      observer.observe(blueprint);
      const hero = document.getElementById('hero-section');
      if (hero) observer.observe(hero);
      const events = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'hashchange'];
      const stop = () => {
        observer.disconnect();
        events.forEach(event => window.removeEventListener(event, stop));
        clearTimeout(timer);
      };
      const timer = setTimeout(stop, 5000);
      events.forEach(event => window.addEventListener(event, stop, { passive: true }));
      return stop;
    }
    // Next.js puede restaurar scroll después de hidratación — forzamos top aquí
    // y de nuevo en el siguiente tick por si algún efecto lo mueve después.
    window.scrollTo({ top: 0, behavior: 'instant' });
    const t = setTimeout(() => window.scrollTo({ top: 0, behavior: 'instant' }), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <MuiThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Header />
      {children}
      <Footer />
    </MuiThemeProvider>
  );
}
