'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Moon, Sun } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  // Carregar tema ao montar
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const shouldBeDark = savedTheme === 'dark';

    setIsDark(shouldBeDark);

    // Garantir que o HTML tem a classe correta
    const html = document.documentElement;
    if (shouldBeDark) {
      html.classList.remove('light');
      html.classList.add('dark');
      html.style.colorScheme = 'dark';
    } else {
      html.classList.remove('dark');
      html.classList.add('light');
      html.style.colorScheme = 'light';
    }

    setMounted(true);

    // Log para debug
    console.log('Tema carregado:', savedTheme, 'isDark:', shouldBeDark);
    console.log('HTML classes:', html.className);
  }, []);

  // Alternar tema
  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);

    // Atualizar HTML
    const html = document.documentElement;

    if (newIsDark) {
      // Mudar para dark
      html.classList.remove('light');
      html.classList.add('dark');
      html.style.colorScheme = 'dark';
      localStorage.setItem('theme', 'dark');

      console.log('Trocado para DARK');
      console.log('HTML classes:', html.className);
    } else {
      // Mudar para light
      html.classList.remove('dark');
      html.classList.add('light');
      html.style.colorScheme = 'light';
      localStorage.setItem('theme', 'light');

      console.log('Trocado para LIGHT');
      console.log('HTML classes:', html.className);
    }
  };

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/servicos', label: 'Serviços' },
    { href: '/sobre', label: 'Sobre Nós' },
    { href: '/blog', label: 'Blog' },
    { href: '/faq', label: 'FAQ' },
    { href: '/contato', label: 'Contato' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-white dark:bg-gray-900 py-4'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg blur opacity-20 group-hover:opacity-30 transition-opacity duration-300" />
              <div className="relative bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-700 dark:to-primary-900 text-white w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xl">
                HGS
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gray-800 dark:text-gray-100 leading-tight">
                HGS Exportberatung
              </span>
              <span className="text-xs text-primary-600 dark:text-primary-400 font-medium">
                Consultoria em Exportação
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  pathname === item.href
                    ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30'
                    : 'text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* 🎯 BOTÃO DE TEMA COM DEBUG VISUAL */}
            <div className="relative">
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center justify-center min-w-[44px] min-h-[44px] group"
                aria-label={`Mudar para tema ${isDark ? 'claro' : 'escuro'}`}
                title={`Tema atual: ${isDark ? 'Escuro' : 'Claro'}. Clique para alternar`}
                disabled={!mounted}
              >
                {!mounted ? (
                  // Placeholder durante carregamento
                  <div className="h-5 w-5 bg-gray-300 dark:bg-gray-600 rounded-full animate-pulse" />
                ) : isDark ? (
                  <Sun className="h-5 w-5 text-yellow-500 transition-transform group-hover:rotate-45" />
                ) : (
                  <Moon className="h-5 w-5 text-gray-700 dark:text-gray-300 transition-transform group-hover:rotate-12" />
                )}
              </button>

              {/* Indicador visual pequeno */}
              {mounted && (
                <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${isDark ? 'bg-yellow-400' : 'bg-blue-500'}`} />
              )}
            </div>

            {/* CTA Button */}
            <Link
              href="/contato"
              className="ml-2 px-6 py-3 bg-gradient-to-r from-accent-500 to-accent-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:from-accent-600 hover:to-accent-700 transition-all duration-300 flex items-center space-x-2 group"
            >
              <Phone className="h-4 w-4" />
              <span>Solicitar Orçamento</span>
              <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-3">
            {/* 🎯 BOTÃO DE TEMA MOBILE */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center justify-center min-w-[44px] min-h-[44px]"
              aria-label="Alternar tema"
              disabled={!mounted}
            >
              {!mounted ? (
                <div className="h-5 w-5 bg-gray-300 dark:bg-gray-600 rounded-full animate-pulse" />
              ) : isDark ? (
                <Sun className="h-5 w-5 text-yellow-500" />
              ) : (
                <Moon className="h-5 w-5 text-gray-700 dark:text-gray-300" />
              )}
            </button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-gray-700 dark:text-gray-300" />
              ) : (
                <Menu className="h-6 w-6 text-gray-700 dark:text-gray-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                  pathname === item.href
                    ? 'bg-primary-600 dark:bg-primary-700 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <Link
                href="/contato"
                className="flex items-center justify-center w-full px-4 py-3 bg-gradient-to-r from-accent-500 to-accent-600 text-white font-semibold rounded-lg shadow hover:shadow-md transition-shadow"
                onClick={() => setIsMenuOpen(false)}
              >
                <Phone className="h-5 w-5 mr-2" />
                Solicitar Orçamento
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;