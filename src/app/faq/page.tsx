import { Search, ChevronDown, HelpCircle, DollarSign, Target, Users, Globe, FileText, Handshake, Phone } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import FAQClient from './FAQClient';

export const metadata: Metadata = {
  title: 'FAQ | Perguntas Frequentes sobre Consultoria em Exportação',
  description: 'Encontre respostas para suas dúvidas sobre serviços de exportação, investimentos, especializações e processos da HGS Exportberatung.',
};

// Passamos apenas os NOMES dos ícones, não os componentes
const faqCategories = [
  {
    title: 'Sobre Nossos Serviços',
    iconName: 'HelpCircle', // Nome como string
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
    iconName: 'DollarSign',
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
    iconName: 'Globe',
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
    iconName: 'Users',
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

export default function FaqPage() {
  return <FAQClient faqCategories={faqCategories} />;
}