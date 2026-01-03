'use client';

import { Home, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <AlertCircle className="h-16 w-16 text-primary-600 mb-6" />
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        404 - Página Não Encontrada
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        A página que você está procurando não existe ou foi movida.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-600 to-accent-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-shadow"
      >
        <Home size={20} />
        Voltar para Home
      </Link>
    </div>
  );
}