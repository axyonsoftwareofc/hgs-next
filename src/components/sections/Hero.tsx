import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-section">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Conectando <span className="text-gradient">Brasil</span> ao{' '}
          <span className="text-gradient">Mundo</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl">
          Consultoria especializada em exportaÃ§Ã£o para empresas que desejam
          expandir para os mercados da Alemanha e Europa.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/contato" className="btn-accent text-lg px-8 py-4">
            Solicitar Consultoria Gratuita
          </Link>
          <Link href="/servicos" className="btn-outline text-lg px-8 py-4">
            ConheÃ§a Nossos ServiÃ§os
          </Link>
        </div>
      </div>
    </section>
  );
}

