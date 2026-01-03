// src/app/test-dark/page.tsx - VERSÃO SIMPLIFICADA E FUNCIONAL
'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function TestDarkPage() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen p-8 flex items-center justify-center">
        <div className="text-lg">Carregando tema...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 bg-white dark:bg-gray-950 transition-colors duration-300">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        🎯 Teste de Dark Mode
      </h1>

      <div className="max-w-2xl space-y-6">
        {/* Info Card */}
        <div className="p-6 bg-gray-100 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
            Informações do Tema
          </h2>
          <div className="space-y-2 text-gray-700 dark:text-gray-300">
            <p><strong>Tema atual:</strong> <span className="font-mono bg-gray-200 dark:bg-gray-800 px-2 py-1 rounded">{theme}</span></p>
            <p><strong>Tema do sistema:</strong> <span className="font-mono bg-gray-200 dark:bg-gray-800 px-2 py-1 rounded">{systemTheme}</span></p>
            <p className="text-sm opacity-75">
              O tema é salvo automaticamente no seu navegador.
            </p>
          </div>
        </div>

        {/* Controles */}
        <div className="p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">
            Controles do Tema
          </h3>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setTheme('light')}
              className={`px-5 py-2.5 rounded-lg font-medium transition-all ${
                theme === 'light'
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              ☀️ Light
            </button>

            <button
              onClick={() => setTheme('dark')}
              className={`px-5 py-2.5 rounded-lg font-medium transition-all ${
                theme === 'dark'
                  ? 'bg-gray-800 text-white shadow-lg'
                  : 'bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              🌙 Dark
            </button>

            <button
              onClick={() => setTheme('system')}
              className={`px-5 py-2.5 rounded-lg font-medium transition-all ${
                theme === 'system'
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              ⚙️ System
            </button>
          </div>
        </div>

        {/* Demo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl">
            <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-2">Card Demo</h4>
            <p className="text-gray-700 dark:text-gray-300">
              Este card usa cores que mudam automaticamente com o tema.
            </p>
            <button className="mt-4 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors">
              Botão Primary
            </button>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
            <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-2">Card com Borda</h4>
            <p className="text-gray-700 dark:text-gray-300">
              Bordas também se adaptam ao tema selecionado.
            </p>
            <button className="mt-4 px-4 py-2 border-2 border-primary-500 text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/30 rounded-lg transition-colors">
              Botão Outline
            </button>
          </div>
        </div>

        {/* Voltar para Home */}
        <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
          <a
            href="/"
            className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
          >
            ← Voltar para a página inicial
          </a>
        </div>
      </div>
    </div>
  );
}