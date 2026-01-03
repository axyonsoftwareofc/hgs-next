import { ArrowRight, CheckCircle, Globe, Users, FileText, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Home - HGS Exportberatung | Consultoria em Exportação',
  description: 'Conectamos empresas brasileiras aos mercados internacionais com estratégias personalizadas e suporte completo em exportação.',
};

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-12 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-100 to-accent-100 px-4 py-2 mb-6">
            <span className="text-sm font-semibold text-primary-700">
              Consultoria especializada desde 2005
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 mb-6">
            Abrimos o caminho para seus
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
              {' '}produtos em novos mercados
            </span>
          </h1>

          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Conectamos empresas brasileiras aos mercados internacionais com estratégias
            personalizadas e suporte completo em exportação.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contato"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary-600 to-accent-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-primary-600/20 transition-all hover:shadow-xl hover:scale-105"
            >
              Comece sua expansão
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/servicos"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-gray-300 px-8 py-4 text-lg font-semibold text-gray-700 transition-all hover:border-primary-300 hover:bg-primary-50"
            >
              Conheça nossos serviços
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              O que isso significa para você?
            </h2>
            <p className="text-lg text-gray-600">
              Resultados tangíveis para o crescimento do seu negócio
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Globe, title: 'Acesso a novos mercados', desc: 'Expansão para mercados estratégicos na Europa e além' },
              { icon: TrendingUp, title: 'Aumento do volume', desc: 'Crescimento sustentável do seu faturamento internacional' },
              { icon: Users, title: 'Novos clientes', desc: 'Rede de contatos com importadores qualificados' },
              { icon: CheckCircle, title: 'Processos otimizados', desc: 'Estratégias eficientes para exportação' },
              { icon: FileText, title: 'Documentação segura', desc: 'Conformidade com regulamentações internacionais' },
              { icon: '💼', title: 'Competitividade global', desc: 'Posicionamento forte no mercado internacional' },
            ].map((benefit, index) => (
              <div key={index} className="group bg-white rounded-2xl p-8 shadow-lg shadow-gray-200/50 border border-gray-100 hover:shadow-xl hover:border-primary-200 transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-100 to-accent-100 group-hover:from-primary-200 group-hover:to-accent-200">
                    {typeof benefit.icon === 'string' ? (
                      <span className="text-2xl">{benefit.icon}</span>
                    ) : (
                      <benefit.icon className="h-6 w-6 text-primary-600" />
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{benefit.title}</h3>
                </div>
                <p className="text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}