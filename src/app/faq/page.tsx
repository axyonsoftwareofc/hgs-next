'use client';

import { useState } from 'react';
import { Search, ChevronDown, HelpCircle, DollarSign, Target, Users, Globe, FileText, Handshake, Phone } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export default function FaqPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev =>
      prev.includes(index)
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  const faqCategories = [
    {
      title: 'Sobre Nossos Serviços',
      icon: HelpCircle,
      questions: [
        {
          question: 'Por que contratar uma assessoria em exportação?',
          answer: 'A globalização exige que empresas de todos os portes se preparem para a concorrência internacional. Nossa assessoria especializada apoia seu departamento de exportação na conquista de novos mercados, oferecendo prospecção sistemática e estratégica que muitas vezes é negligenciada na rotina diária. Transformamos oportunidades perdidas em resultados concretos.'
        },
        {
          question: 'Para quem nossos serviços são indicados?',
          answer: 'Especialmente para pequenas e médias empresas que estão expandindo seus negócios internacionalmente. Somos a alternativa econômica e eficiente para participações em feiras internacionais ou contratação de novos colaboradores. Oferecemos suporte completo e personalizado para sua estratégia de exportação.'
        },
        {
          question: 'Quais são as principais vantagens de trabalhar com a HGS?',
          answer: 'Oferecemos um serviço completo e direto: desde investigações de mercado até contato com clientes internacionais. Nossa estrutura enxuta permite comunicação rápida, flexibilidade, curtas vias de decisão e preços competitivos. Você tem um único ponto de contato especializado.'
        }
      ]
    },
    {
      title: 'Investimento e Retorno',
      icon: DollarSign,
      questions: [
        {
          question: 'O que está incluído nos diferentes pacotes de serviços?',
          answer: 'Trabalhamos com soluções modulares que podem ser personalizadas conforme suas necessidades e orçamento. Desde a simples identificação de importadores até estratégias completas de entrada em mercados internacionais. Você controla cada etapa do investimento com total transparência.'
        },
        {
          question: 'Como funciona a remuneração dos serviços?',
          answer: 'Trabalhamos com honorários que podem ser por hora, diários ou pacotes fechados, conforme o projeto. Oferecemos três pacotes principais (Basic, Classic, Premium) com preços vantajosos, além de orçamentos personalizados. Entre em contato para receber nossa tabela completa.'
        },
        {
          question: 'Há garantia de sucesso nos projetos?',
          answer: 'Atuamos com transparência total. Após análise detalhada, fornecemos uma avaliação realista das perspectivas. Só iniciamos projetos quando identificamos um número significativo de potenciais importadores. Entretanto, fatores como preço, inovação e concorrência influenciam os resultados finais.'
        }
      ]
    },
    {
      title: 'Especialização e Mercados',
      icon: Globe,
      questions: [
        {
          question: 'Temos especialização em setores ou países específicos?',
          answer: 'Temos vasta experiência em múltiplos setores, com destaque para equipamentos médico-farmacêuticos e produtos para venda à distância. Para estes segmentos, possuímos bancos de dados abrangentes e contatos qualificados. Atuamos globalmente, com foco em mercados europeus e americanos.'
        },
        {
          question: 'A HGS assume representação comercial?',
          answer: 'Normalmente trabalhamos com honorários pelos serviços prestados. Os clientes conquistados através do nosso trabalho são seus desde a primeira venda. Para relações de longo prazo, oferecemos a possibilidade de contratos de agenciamento, com condições especiais para clientes recorrentes.'
        }
      ]
    },
    {
      title: 'Processo e Colaboração',
      icon: Users,
      questions: [
        {
          question: 'Como iniciar nossa cooperação?',
          answer: 'Basta entrar em contato por telefone ou através do formulário online. Realizamos uma consulta inicial gratuita para entender seu projeto e objetivos. Juntos, definiremos a melhor estratégia para sua expansão internacional.'
        },
        {
          question: 'Quais informações são necessárias para começar?',
          answer: 'Precisamos conhecer seus produtos, vantagens competitivas e mercados atuais. Quanto mais informações sobre qualidade, diferenciais e canais de distribuição, mais precisa será nossa atuação. Seu conhecimento do negócio combinado com nossa expertise é a fórmula do sucesso.'
        },
        {
          question: 'Posso ver exemplos de trabalhos realizados?',
          answer: 'Sim! Podemos enviar por e-mail exemplos de estudos de mercado, listas de importadores, cartas de venda e cases de sucesso. Isso dará uma visão clara da qualidade e do impacto dos nossos serviços.'
        }
      ]
    }
  ];

  // Filtrar perguntas baseadas na busca
  const filteredCategories = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(q =>
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-800 to-primary-900 text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
              <HelpCircle className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Perguntas <span className="text-accent-300">Frequentes</span>
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Encontre respostas claras para suas dúvidas sobre consultoria em exportação
            </p>
          </div>
        </div>
      </section>

      {/* Busca */}
      <section className="container mx-auto px-4 -mt-8 relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar perguntas ou palavras-chave..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-xl shadow-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          {searchTerm && (
            <p className="text-sm text-gray-600 mt-2 text-center">
              {filteredCategories.reduce((acc, cat) => acc + cat.questions.length, 0)} resultados encontrados
            </p>
          )}
        </div>
      </section>

      {/* Categorias e Perguntas */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        {filteredCategories.map((category, catIndex) => {
          const Icon = category.icon;
          return (
            <div key={catIndex} className="mb-12 last:mb-0">
              <div className="flex items-center mb-6">
                <div className="bg-primary-100 rounded-lg p-3 mr-4">
                  <Icon className="h-6 w-6 text-primary-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                  {category.title}
                </h2>
              </div>

              <div className="space-y-4">
                {category.questions.map((item, index) => {
                  const itemIndex = catIndex * 10 + index; // ID único
                  const isOpen = openItems.includes(itemIndex);

                  return (
                    <div
                      key={index}
                      className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden"
                    >
                      <button
                        onClick={() => toggleItem(itemIndex)}
                        className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                      >
                        <h3 className="text-lg font-semibold text-gray-800 pr-8">
                          {item.question}
                        </h3>
                        <ChevronDown
                          className={`h-5 w-5 text-primary-600 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`}
                        />
                      </button>

                      <div
                        className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}
                      >
                        <div className="px-6 pb-5 pt-2 border-t border-gray-100">
                          <p className="text-gray-600 leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Se nenhum resultado na busca */}
        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <HelpCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Nenhum resultado encontrado
            </h3>
            <p className="text-gray-600 mb-6">
              Não encontramos perguntas correspondentes à sua busca.
            </p>
            <button
              onClick={() => setSearchTerm('')}
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              Limpar busca e ver todas as perguntas
            </button>
          </div>
        )}
      </section>

      {/* CTA de Contato */}
      <section className="container mx-auto px-4 py-12">
        <div className="bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl p-8 md:p-12 text-white text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
            <Phone className="h-8 w-8" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ainda tem dúvidas?
          </h2>
          <p className="text-accent-100 mb-8 max-w-2xl mx-auto">
            Nossa equipe está pronta para esclarecer qualquer questão sobre nossos serviços de consultoria em exportação.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contato"
              className="bg-white text-accent-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              Falar com Especialista
            </Link>
            <a
              href="tel:+5511999999999"
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              Ligar Agora
            </a>
          </div>
        </div>
      </section>

      {/* Links Rápidos */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Link
            href="/servicos"
            className="bg-white rounded-xl p-6 shadow-md border border-gray-200 hover:border-primary-500 transition-colors group"
          >
            <FileText className="h-8 w-8 text-primary-600 mb-4" />
            <h3 className="font-bold text-gray-800 mb-2 group-hover:text-primary-600">
              Nossos Serviços
            </h3>
            <p className="text-gray-600 text-sm">
              Conheça nossos pacotes completos para exportação
            </p>
          </Link>

          <Link
            href="/sobre"
            className="bg-white rounded-xl p-6 shadow-md border border-gray-200 hover:border-primary-500 transition-colors group"
          >
            <Target className="h-8 w-8 text-primary-600 mb-4" />
            <h3 className="font-bold text-gray-800 mb-2 group-hover:text-primary-600">
              Nossa Expertise
            </h3>
            <p className="text-gray-600 text-sm">
              Conheça nosso consultor e sua experiência internacional
            </p>
          </Link>

          <Link
            href="/contato"
            className="bg-white rounded-xl p-6 shadow-md border border-gray-200 hover:border-primary-500 transition-colors group"
          >
            <Handshake className="h-8 w-8 text-primary-600 mb-4" />
            <h3 className="font-bold text-gray-800 mb-2 group-hover:text-primary-600">
              Inicie Sua Jornada
            </h3>
            <p className="text-gray-600 text-sm">
              Entre em contato para uma consulta gratuita
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}