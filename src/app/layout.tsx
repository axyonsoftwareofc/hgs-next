import type { Metadata, Viewport } from 'next';
import { Inter, Montserrat } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import './globals.css';

// 🔥 FONTES
const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#006dc6' },
    { media: '(prefers-color-scheme: dark)', color: '#00315d' },
  ],
};

export const metadata: Metadata = {
  title: {
    default: 'HGS Exportberatung | Consultoria Especializada em Exportação Brasil-Alemanha',
    template: '%s | HGS Exportberatung',
  },
  description: 'Consultoria completa em exportação para empresas brasileiras expandirem para Alemanha e Europa.',
  metadataBase: new URL('https://www.hgs-exportberatung.com'),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR"
    className={`light ${inter.variable} ${montserrat.variable}`}
    suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Script executado IMEDIATAMENTE para prevenir flash
              (function() {
                try {
                  // 1. Remover qualquer classe dark/light existente
                  document.documentElement.classList.remove('dark', 'light');

                  // 2. Carregar preferência do usuário
                  var savedTheme = localStorage.getItem('theme');

                  // 3. Se não tem tema salvo, usar light como padrão
                  if (!savedTheme) {
                    savedTheme = 'light';
                    localStorage.setItem('theme', 'light');
                  }

                  // 4. Aplicar tema salvo
                  document.documentElement.classList.add(savedTheme);

                  // 5. IMPORTANTE: Desabilitar detecção automática do sistema
                  // Isso força o tema manual, ignorando preferências do sistema
                  document.documentElement.style.colorScheme = savedTheme;

                } catch (e) {
                  // Fallback seguro
                  document.documentElement.classList.add('light');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-white text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100 transition-colors duration-300">
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}