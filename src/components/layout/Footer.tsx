'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Globe, FileText, Shield, CheckCircle } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const [mounted, setMounted] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const services = [
    { href: '/servicos', label: 'Pacotes de Serviços' },
    { href: '/servicos#basic', label: 'Pacote Basic' },
    { href: '/servicos#classic', label: 'Pacote Classic' },
    { href: '/servicos#premium', label: 'Pacote Premium' },
    { href: '/servicos/traducao', label: 'Serviços de Tradução' },
    { href: '/servicos/treinamento', label: 'Treinamento' },
  ];

  const company = [
    { href: '/sobre', label: 'Sobre Nós' },
    { href: '/faq', label: 'FAQ' },
    { href: '/referencias', label: 'Referências' },
    { href: '/blog', label: 'Blog' },
    { href: '/contato', label: 'Contato' },
    { href: '/trabalhe-conosco', label: 'Trabalhe Conosco' },
  ];

  const legal = [
    { href: '/termos', label: 'Termos de Uso' },
    { href: '/privacidade', label: 'Política de Privacidade' },
    { href: '/cookies', label: 'Política de Cookies' },
    { href: '/aviso-legal', label: 'Aviso Legal' },
  ];

  const certifications = [
    { label: 'Consultor Certificado PME', icon: CheckCircle },
    { label: 'Especialista em Exportação', icon: Shield },
    { label: 'Tradutor Certificado', icon: FileText },
  ];

  return (
    <footer className="bg-gradient-to-b from-primary-900 to-primary-950 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">

          {/* Column 1: Logo & Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-gradient-to-r from-primary-500 to-accent-500 text-white w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xl">
                HGS
              </div>
              <div>
                <h3 className="text-xl font-bold">HGS Exportberatung</h3>
                <p className="text-primary-300 text-sm">Desde 2005</p>
              </div>
            </div>
            <p className="text-primary-200 mb-6">
              Especialistas em consultoria de exportação, conectando empresas brasileiras
              aos mercados globais com expertise e resultados comprovados.
            </p>

            {/* Certifications */}
            <div className="space-y-3">
              {certifications.map((cert, index) => {
                const Icon = cert.icon;
                return (
                  <div key={index} className="flex items-center">
                    <Icon className="h-5 w-5 text-accent-400 mr-3" />
                    <span className="text-sm text-primary-200">{cert.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Nossos Serviços</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    href={service.href}
                    className="text-primary-200 hover:text-accent-300 transition-colors flex items-center group"
                  >
                    <span className="w-2 h-2 bg-accent-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Empresa</h3>
            <ul className="space-y-3">
              {company.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-primary-200 hover:text-accent-300 transition-colors flex items-center group"
                  >
                    <span className="w-2 h-2 bg-accent-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Entre em Contato</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <Phone className="h-5 w-5 text-accent-400 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-primary-200 font-medium">Telefone</p>
                  <a
                    href="tel:+5511999999999"
                    className="text-white hover:text-accent-300 transition-colors"
                  >
                    +55 (11) 99999-9999
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="h-5 w-5 text-accent-400 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-primary-200 font-medium">E-mail</p>
                  <a
                    href="mailto:contato@hgs-exportberatung.com"
                    className="text-white hover:text-accent-300 transition-colors break-all"
                  >
                    contato@hgs-exportberatung.com
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-accent-400 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-primary-200 font-medium">Escritório</p>
                  <p className="text-white">
                    Alemanha & Brasil
                  </p>
                  <p className="text-primary-300 text-sm">
                    Atendimento internacional
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Globe className="h-5 w-5 text-accent-400 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-primary-200 font-medium">Idiomas</p>
                  <p className="text-white">
                    Português, Inglês, Espanhol, Francês, Alemão
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-primary-300 text-sm text-center md:text-left">
              © {currentYear} HGS Exportberatung. Todos os direitos reservados.
            </div>

            <div className="flex flex-wrap justify-center gap-6">
              {legal.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="text-primary-300 hover:text-accent-300 text-sm transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="text-primary-300 text-sm text-center">
              Desenvolvido com ❤️ para o comércio internacional
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;