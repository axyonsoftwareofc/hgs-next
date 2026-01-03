import ServiceCard from '@/components/pages/services/ServiceCard';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nossos Serviços de Exportação | Pacotes Basic, Classic e Premium',
  description: 'Soluções completas para expansão internacional: desde análise de mercado até gestão completa de exportação. Escolha o pacote ideal para sua empresa.',
  keywords: ['exportação', 'consultoria', 'pacotes', 'basic', 'classic', 'premium', 'internacionalização'],
};

export default function ServicosPage() {
  const servicePackages = [
    {
      title: 'PACOTE BASIC',
      description: 'Ideal para empresas que estão começando na exportação',
      features: [
        'Sumário de informações de mercado já existentes nos países de destino',
        'Dados de contato de 5-10 possíveis importadores nos países de destino',
        'Perfis breves dos importadores selecionados',
      ],
      price: 'Sob Consulta',
      popular: false
    },
    {
      title: 'PACOTE CLASSIC',
      description: 'Solução completa para expansão internacional',
      features: [
        'Tudo do Pacote Basic +',
        'Complemento das informações com nossas próprias investigações',
        'Tradução, avaliação e compêndio das informações encontradas',
        'Preseleção de 10-15 possíveis importadores',
        'Contato telefônico com os importadores selecionados',
        'Redação e tradução de carta de venda',
        'Tradução de folheto no idioma do país',
        'Mailing para importadores interessados',
        'Chamadas de seguimento (10-15 dias)',
        'Assistência em negociações',
        'Relatório final completo'
      ],
      price: 'Sob Consulta',
      popular: true
    },
    {
      title: 'PACOTE PREMIUM',
      description: 'Solução premium com gestão completa de exportação',
      features: [
        'Tudo do Pacote Classic +',
        'Tradução do seu site web nos idiomas dos países',
        'Inscrição do site em diretórios e buscadores setoriais',
        'Gestão das demandas entrantes do site internacional',
        'Consultoria personalizada em tempo real',
      ],
      price: 'Sob Consulta',
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-900 to-primary-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-6">Nossos Serviços</h1>
          <p className="text-xl max-w-3xl mx-auto text-primary-100">
            Soluções completas em consultoria de exportação
          </p>
        </div>
      </section>

      {/* Pacotes de Serviços */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
            Pacotes de Promoção de Exportações
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Escolha o pacote ideal para sua empresa
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {servicePackages.map((pkg, index) => (
            <ServiceCard
              key={index}
              title={pkg.title}
              description={pkg.description}
              features={pkg.features}
              price={pkg.price}
              popular={pkg.popular}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/contato"
            className="inline-block bg-accent-500 hover:bg-accent-600 text-white font-semibold py-3 px-8 rounded-lg text-lg transition-colors shadow-md hover:shadow-lg"
          >
            Falar com Consultor
          </Link>
        </div>
      </section>

      {/* Botão Voltar */}
      <div className="container mx-auto px-4 pb-12">
        <Link
          href="/"
          className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Voltar para página inicial
        </Link>
      </div>
    </div>
  );
}