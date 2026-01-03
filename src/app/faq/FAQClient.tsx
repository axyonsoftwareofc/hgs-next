'use client';

import { useState } from 'react';
import { Search, ChevronDown, HelpCircle, DollarSign, Target, Users, Globe, FileText, Handshake, Phone } from 'lucide-react';
import Link from 'next/link';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  title: string;
  iconName: string; // Mudamos para string
  questions: FAQItem[];
}

interface FAQClientProps {
  faqCategories: FAQCategory[];
}

// Mapeamento de nomes de ícones para componentes
const iconMap: Record<string, any> = {
  'HelpCircle': HelpCircle,
  'DollarSign': DollarSign,
  'Globe': Globe,
  'Users': Users,
  'Target': Target,
  'FileText': FileText,
  'Handshake': Handshake,
  'Phone': Phone,
  'Search': Search,
  'ChevronDown': ChevronDown,
};

export default function FAQClient({ faqCategories }: FAQClientProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev =>
      prev.includes(index)
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  // Filtrar perguntas baseadas na busca
  const filteredCategories = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(q =>
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900 transition-colors duration-300">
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
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500" />
            <input
              type="text"
              placeholder="Buscar perguntas ou palavras-chave..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 transition-colors"
            />
          </div>
          {searchTerm && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 text-center">
              {filteredCategories.reduce((acc, cat) => acc + cat.questions.length, 0)} resultados encontrados
            </p>
          )}
        </div>
      </section>

      {/* Categorias e Perguntas */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        {filteredCategories.map((category, catIndex) => {
          // Obter o componente de ícone do mapa
          const IconComponent = iconMap[category.iconName] || HelpCircle;

          return (
            <div key={catIndex} className="mb-12 last:mb-0">
              <div className="flex items-center mb-6">
                <div className="bg-primary-100 dark:bg-primary-900/30 rounded-lg p-3 mr-4">
                  <IconComponent className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-200">
                  {category.title}
                </h2>
              </div>

              <div className="space-y-4">
                {category.questions.map((item, index) => {
                  const itemIndex = catIndex * 10 + index;
                  const isOpen = openItems.includes(itemIndex);

                  return (
                    <div
                      key={index}
                      className="bg-white dark:bg-gray-900 rounded-xl shadow-md border border-gray-200 dark:border-gray-800 overflow-hidden transition-all duration-300 hover:shadow-lg dark:hover:shadow-gray-800/50"
                    >
                      <button
                        onClick={() => toggleItem(itemIndex)}
                        className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                      >
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 pr-8">
                          {item.question}
                        </h3>
                        <ChevronDown
                          className={`h-5 w-5 text-primary-600 dark:text-primary-400 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`}
                        />
                      </button>

                      <div
                        className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}
                      >
                        <div className="px-6 pb-5 pt-2 border-t border-gray-100 dark:border-gray-800">
                          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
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
            <HelpCircle className="h-16 w-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
              Nenhum resultado encontrado
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Não encontramos perguntas correspondentes à sua busca.
            </p>
            <button
              onClick={() => setSearchTerm('')}
              className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold transition-colors"
            >
              Limpar busca e ver todas as perguntas
            </button>
          </div>
        )}
      </section>

      {/* CTA de Contato */}
      <section className="container mx-auto px-4 py-12">
        <div className="bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl p-8 md:p-12 text-white text-center shadow-xl">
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
              className="bg-white text-accent-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors shadow-md hover:shadow-lg"
            >
              Falar com Especialista
            </Link>
            <a
              href="tel:+5511999999999"
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm font-semibold py-3 px-8 rounded-lg transition-colors border border-white/30 hover:border-white/50"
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
            className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-800 hover:border-primary-500 dark:hover:border-primary-400 transition-all duration-300 group hover:shadow-lg dark:hover:shadow-gray-800/50"
          >
            <FileText className="h-8 w-8 text-primary-600 dark:text-primary-400 mb-4 transition-colors" />
            <h3 className="font-bold text-gray-800 dark:text-gray-200 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              Nossos Serviços
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Conheça nossos pacotes completos para exportação
            </p>
          </Link>

          <Link
            href="/sobre"
            className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-800 hover:border-primary-500 dark:hover:border-primary-400 transition-all duration-300 group hover:shadow-lg dark:hover:shadow-gray-800/50"
          >
            <Target className="h-8 w-8 text-primary-600 dark:text-primary-400 mb-4 transition-colors" />
            <h3 className="font-bold text-gray-800 dark:text-gray-200 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              Nossa Expertise
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Conheça nosso consultor e sua experiência internacional
            </p>
          </Link>

          <Link
            href="/contato"
            className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-800 hover:border-primary-500 dark:hover:border-primary-400 transition-all duration-300 group hover:shadow-lg dark:hover:shadow-gray-800/50"
          >
            <Handshake className="h-8 w-8 text-primary-600 dark:text-primary-400 mb-4 transition-colors" />
            <h3 className="font-bold text-gray-800 dark:text-gray-200 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              Inicie Sua Jornada
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Entre em contato para uma consulta gratuita
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}