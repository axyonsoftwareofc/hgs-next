// src/app/blog/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog | HGS Exportberatung',
  description: 'Artigos e dicas sobre exportação e internacionalização',
};

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-primary-800 mb-8">Blog</h1>
      <p className="text-gray-600 mb-8">
        Em breve: artigos sobre exportação, mercado internacional e negócios.
      </p>
      <Link
        href="/"
        className="text-primary-600 hover:text-primary-700 font-medium"
      >
        ← Voltar para Home
      </Link>
    </div>
  );
}