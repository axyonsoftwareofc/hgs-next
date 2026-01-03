import { Globe, Award, Users, Target, BookOpen, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sobre Nós | Heinz-Georg Schaloske - Consultor Sênior de Exportação',
  description: 'Conheça Heinz-Georg Schaloske, especialista com mais de 15 anos de experiência em consultoria de exportação. 5 idiomas fluentes e expertise em múltiplos setores.',
};

export default function SobrePage() {
  const expertise = [
    {
      icon: Globe,
      title: '5 Idiomas Fluentes',
      items: ['Inglês', 'Espanhol', 'Francês', 'Alemão', 'Português']
    },
    {
      icon: Target,
      title: 'Especialização Setorial',
      items: ['Equipamentos Eletromédicos', 'Construção Civil', 'Publicidade', 'Inovações Tecnológicas']
    },
    {
      icon: BookOpen,
      title: 'Metodologias Comprovadas',
      items: ['Marketing Direto', 'Telemarketing Internacional', 'Gestão de Exportação', 'Certificação PME']
    }
  ];

  const advantages = [
    'Facilitação de informações de mercado verdadeiramente importantes para sua conquista de mercados estrangeiros',
    'Acesso direto a novos clientes de exportação com comunicação no idioma local',
    'Sem rodeios por subconsultores - atendimento direto e personalizado',
    'Mínimo risco de investimento com condições favoráveis',
    'Excelentes perspectivas de éxito baseadas em metodologia comprovada'
  ];

  const supportTeam = [
    'Consultores de empresas especializados',
    'Peritos sectoriais com conhecimento de mercado',
    'Especialistas em psicologia de vendas',
    'Tradutores e intérpretes certificados',
    'Designers web com foco em conversão'
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-900 to-primary-700 text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
              <Users className="h-12 w-12 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Seu Consultor de Exportação <span className="text-accent-300">Pessoal</span>
            </h1>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-8 max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold mb-2">Heinz-Georg Schaloske M.A.</h2>
              <p className="text-primary-100">Especialista em Expansão Internacional</p>
            </div>
            <p className="text-xl text-primary-100 mb-8">
              Mais de 15 anos conectando empresas alemãs e brasileiras aos mercados globais
            </p>
          </div>
        </div>
      </section>

      {/* Perfil Principal */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Coluna 1: Foto e Contato */}
            <div className="lg:col-span-1">
              <div className="bg-gray-100 rounded-2xl p-8 sticky top-8">
                <div className="w-48 h-48 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold">
                  HGS
                </div>
                <h3 className="text-2xl font-bold text-center text-gray-800 mb-2">Heinz-Georg Schaloske</h3>
                <p className="text-primary-600 font-semibold text-center mb-4">Consultor Sênior de Exportação</p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center">
                    <Globe className="h-5 w-5 text-primary-600 mr-3" />
                    <span className="text-gray-700">5 Idiomas Fluentes</span>
                  </div>
                  <div className="flex items-center">
                    <Award className="h-5 w-5 text-primary-600 mr-3" />
                    <span className="text-gray-700">Gerente Certificado PME</span>
                  </div>
                  <div className="flex items-center">
                    <Target className="h-5 w-5 text-primary-600 mr-3" />
                    <span className="text-gray-700">+15 Anos Experiência</span>
                  </div>
                </div>

                <Link
                  href="/contato"
                  className="block w-full bg-accent-500 hover:bg-accent-600 text-white font-semibold py-3 px-6 rounded-lg text-center transition-colors"
                >
                  Agendar Consulta
                </Link>
              </div>
            </div>

            {/* Coluna 2 e 3: Conteúdo */}
            <div className="lg:col-span-2 space-y-12">
              {/* Experiência */}
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">
                  <span className="text-primary-600">Experiência</span> Comprovada
                </h2>
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Gerente de Exportação</h3>
                    <p className="text-primary-600 font-semibold mb-3">Fabricante Alemão de Equipamentos Eletromédicos</p>
                    <p className="text-gray-600">
                      Muitos anos de experiência na gestão completa de exportação, desde a prospecção até a logística internacional.
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Aplicação de Marketing Direto</h3>
                    <p className="text-gray-600">
                      Aplicação exitosa das ferramentas do marketing direto e telemarketing nos sectores de construção civil, publicidade, investimento e promoção de inovações.
                    </p>
                  </div>
                </div>
              </div>

              {/* Especializações */}
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">
                  <span className="text-primary-600">Especializações</span> e Competências
                </h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {expertise.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div key={index} className="bg-white border border-gray-200 rounded-xl p-6">
                        <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                          <Icon className="h-6 w-6 text-primary-600" />
                        </div>
                        <h3 className="font-bold text-gray-800 mb-3">{item.title}</h3>
                        <ul className="space-y-2">
                          {item.items.map((skill, idx) => (
                            <li key={idx} className="text-gray-600 text-sm flex items-center">
                              <span className="w-2 h-2 bg-accent-500 rounded-full mr-2"></span>
                              {skill}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vantagens */}
      <section className="bg-gradient-to-r from-primary-50 to-accent-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
              <Award className="h-8 w-8 text-primary-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              ++ Suas <span className="text-primary-600">Vantagens</span> ++
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Trabalhando diretamente com um especialista experiente
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {advantages.map((advantage, index) => (
                <div key={index} className="flex items-start">
                  <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 text-lg">{advantage}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Equipe de Suporte */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Suportado por uma <span className="text-primary-600">Equipe de Competência</span>
              </h2>
              <p className="text-gray-600 mb-8">
                Embora o atendimento seja direto comigo, conto com uma rede especializada de profissionais para oferecer um serviço completo:
              </p>

              <div className="space-y-4">
                {supportTeam.map((member, index) => (
                  <div key={index} className="flex items-center">
                    <MessageSquare className="h-5 w-5 text-accent-500 mr-3" />
                    <span className="text-gray-700">{member}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-100 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-primary-800 mb-6">Por que Escolher Atendimento Personalizado?</h3>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-1">Conexão Direta</h4>
                  <p className="text-gray-600 text-sm">Você fala sempre com o especialista, não com atendentes.</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-1">Conhecimento Profundo</h4>
                  <p className="text-gray-600 text-sm">Quem gerencia seu projeto conhece cada detalhe desde o início.</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-1">Agilidade</h4>
                  <p className="text-gray-600 text-sm">Decisões rápidas sem passar por múltiplas camadas.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-gradient-to-r from-primary-800 to-primary-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pronto para Expandir com um Especialista ao Seu Lado?
          </h2>
          <p className="text-primary-100 max-w-2xl mx-auto mb-8 text-lg">
            Trabalhe diretamente com um consultor sênior que fala sua língua e entende seu negócio
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contato"
              className="bg-accent-500 hover:bg-accent-600 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors"
            >
              Agendar Consulta Gratuita
            </Link>
            <Link
              href="/servicos"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-8 rounded-lg text-lg backdrop-blur-sm transition-colors"
            >
              Ver Serviços Detalhados
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}