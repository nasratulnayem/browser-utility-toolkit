import React from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="futuretools-theme"
    >
      {children}
    </NextThemesProvider>
  );
}

function hasValidThemeproviderConfig(cfg) {
  return Boolean(cfg && typeof cfg === "object" && Object.keys(cfg).length > 0);
}
