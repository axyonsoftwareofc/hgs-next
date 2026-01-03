'use client';

import { ThemeProvider } from 'next-themes';
import { ReactNode, useEffect, useState } from 'react';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  const [mounted, setMounted] = useState(false);

  // Evita hidratação mismatch no SSR
  useEffect(() => {
    setMounted(true);
  }, []);

  // Enquanto não monta no client, mostra versão sem tema
  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system" // light, dark ou system
      enableSystem={true}
      disableTransitionOnChange={false}
      storageKey="hgs-theme"
    >
      {children}
    </ThemeProvider>
  );
}