import type { Metadata, Viewport } from 'next';
import { Inter, Montserrat } from 'next/font/google';
import { Providers } from './providers';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import './globals.css';

// 🔥 FONTES OTIMIZADAS (Next.js cuida do loading)
const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
});

const montserrat = Montserrat({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-montserrat',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
});

// 📱 VIEWPORT PARA PWA/MOBILE
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#006dc6' },
    { media: '(prefers-color-scheme: dark)', color: '#00315d' },
  ],
  colorScheme: 'light dark',
};

// 🎯 METADATA AVANÇADA PARA SEO
export const metadata: Metadata = {
  title: {
    default: 'HGS Exportberatung | Consultoria Especializada em Exportação Brasil-Alemanha',
    template: '%s | HGS Exportberatung',
  },
  description: 'Consultoria completa em exportação para empresas brasileiras expandirem para Alemanha e Europa. Análise de mercado, prospecção internacional, treinamento e serviços de tradução técnica especializada.',
  keywords: [
    'exportação Brasil Alemanha',
    'consultoria exportação internacional',
    'internacionalização empresas brasileiras',
    'mercado europeu para empresas brasileiras',
    'expansão internacional Alemanha',
    'consultor exportação Heinz-Georg Schaloske',
    'serviços tradução técnica exportação',
    'treinamento exportação empresas',
  ],
  authors: [
    {
      name: 'Heinz-Georg Schaloske, M.A.',
      url: 'https://hgs-exportberatung.com/sobre'
    },
    {
      name: 'HGS Exportberatung GmbH',
      url: 'https://hgs-exportberatung.com'
    }
  ],
  creator: 'HGS Exportberatung',
  publisher: 'HGS Exportberatung GmbH',
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
    date: false,
    url: false,
  },
  metadataBase: new URL('https://www.hgs-exportberatung.com'),
  alternates: {
    canonical: '/',
    languages: {
      'pt-BR': '/',
      'de-DE': '/de',
      'en-US': '/en',
      'es-ES': '/es',
      'fr-FR': '/fr',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://www.hgs-exportberatung.com',
    title: 'HGS Exportberatung - Conectando Empresas Brasileiras à Alemanha',
    description: 'Especialistas em consultoria de exportação com mais de 15 anos de experiência no mercado Brasil-Alemanha. Resultados comprovados.',
    siteName: 'HGS Exportberatung',
    images: [
      {
        url: '/images/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'HGS Exportberatung - Consultoria em Exportação Brasil-Alemanha',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HGS Exportberatung | Consultoria em Exportação',
    description: 'Especialistas em expansão internacional para empresas brasileiras',
    creator: '@hgs_export',
    site: '@hgs_export',
    images: ['/images/twitter-card.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': 'large',
      'max-image-preview': 'large',
      'max-snippet': 300,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180' },
    ],
    shortcut: ['/favicon.ico'],
  },
  //manifest: '/manifest.json',
  category: 'Business Consulting',
};

// 📊 ANALYTICS (Descomente quando configurar)
// import { GoogleAnalytics } from '@next/third-parties/google';
// import { SpeedInsights } from '@vercel/speed-insights/next';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${montserrat.variable}`}
      suppressHydrationWarning // Evita warnings de hidratação com ThemeProvider
    >
      <head>

        {/* 📱 PWA CONFIG */}
        <meta name="application-name" content="HGS Exportberatung" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="HGS Export" />
        <meta name="mobile-web-app-capable" content="yes" />

        {/* 🎨 SPLASH SCREEN PARA PWA */}
        <link
          rel="apple-touch-startup-image"
          href="/splash/apple-splash-dark-2732x2048.jpg"
          media="(prefers-color-scheme: dark) and (device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
        />

        {/* 🏷️ SCHEMA MARKUP PARA SEO (exemplo) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              'name': 'HGS Exportberatung',
              'image': 'https://www.hgs-exportberatung.com/images/logo.png',
              '@id': 'https://www.hgs-exportberatung.com',
              'url': 'https://www.hgs-exportberatung.com',
              'telephone': '+49-2237-52265',
              'address': {
                '@type': 'PostalAddress',
                'streetAddress': 'Sindorfer Str 8a',
                'addressLocality': 'Kerpen',
                'postalCode': '50171',
                'addressCountry': 'DE'
              },
              'geo': {
                '@type': 'GeoCoordinates',
                'latitude': 50.871,
                'longitude': 6.6963
              },
              'openingHoursSpecification': {
                '@type': 'OpeningHoursSpecification',
                'dayOfWeek': [
                  'Monday',
                  'Tuesday',
                  'Wednesday',
                  'Thursday',
                  'Friday'
                ],
                'opens': '09:00',
                'closes': '18:00'
              },
              'sameAs': [
                'https://www.linkedin.com/company/hgs-exportberatung',
                'https://twitter.com/hgs_export'
              ]
            })
          }}
        />
      </head>
      <body className="min-h-screen bg-white text-gray-900 antialiased transition-colors duration-300 dark:bg-gray-950 dark:text-gray-100">
        <Providers>
          {/* 🎭 SKIP NAVIGATION PARA ACESSIBILIDADE */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 bg-primary-600 text-white px-4 py-2 rounded-lg"
          >
            Pular para conteúdo principal
          </a>

          <div className="flex min-h-screen flex-col">
            <Header />

            <main
              id="main-content"
              className="flex-grow transition-colors duration-300"
              role="main"
            >
              {children}
            </main>

            <Footer />
          </div>
        </Providers>

        {/* 📊 ANALYTICS (Descomente quando configurar) */}
        {/* <GoogleAnalytics gaId="G-XXXXXXXXXX" /> */}
        {/* <SpeedInsights /> */}

        {/* 🎯 VERIFICAÇÃO GOOGLE SEARCH CONSOLE (adicione seu código) */}
        {/* <meta name="google-site-verification" content="seu-codigo-aqui" /> */}
      </body>
    </html>
  );
}