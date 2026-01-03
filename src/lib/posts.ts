// src/lib/posts.ts - Sistema simples de blog
export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  tags: string[];
  readingTime: string;
  image: string;
}

// Posts de exemplo (vocÃª pode migrar para um CMS depois)
const posts: BlogPost[] = [
  {
    slug: 'guia-exportacao-alemanha',
    title: 'Guia Completo para ExportaÃ§Ã£o para a Alemanha',
    excerpt: 'Tudo o que vocÃª precisa saber para exportar com sucesso para o mercado alemÃ£o.',
    content: '# ConteÃºdo do post sobre exportaÃ§Ã£o para Alemanha...',
    date: '2024-12-20',
    author: 'JoÃ£o Silva',
    category: 'ExportaÃ§Ã£o',
    tags: ['Alemanha', 'ExportaÃ§Ã£o', 'Guia'],
    readingTime: '5 min',
    image: '/images/blog/exportacao-alemanha.jpg'
  },
  {
    slug: 'certificacoes-internacionais',
    title: 'CertificaÃ§Ãµes Internacionais NecessÃ¡rias para Exportar',
    excerpt: 'As principais certificaÃ§Ãµes que sua empresa precisa para exportar.',
    content: '# ConteÃºdo sobre certificaÃ§Ãµes...',
    date: '2024-12-18',
    author: 'Maria Santos',
    category: 'CertificaÃ§Ãµes',
    tags: ['CertificaÃ§Ãµes', 'ISO', 'Qualidade'],
    readingTime: '4 min',
    image: '/images/blog/certificacoes.jpg'
  }
];

export async function getAllPosts(): Promise<BlogPost[]> {
  // Simula uma chamada assÃ­ncrona
  return Promise.resolve(posts);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const post = posts.find(p => p.slug === slug);
  return Promise.resolve(post || null);
}

export async function getPostsByCategory(category: string): Promise<BlogPost[]> {
  const filtered = posts.filter(p => p.category === category);
  return Promise.resolve(filtered);
}

export async function getRecentPosts(limit: number = 3): Promise<BlogPost[]> {
  const sorted = [...posts].sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  return Promise.resolve(sorted.slice(0, limit));
}

