import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import OptimizedImage from '../../../components/ui/OptimizedImage';
import { formatDate } from '../../../lib/utils';
import {
  getPostBySlug,
  getAllPosts,
  getPostsByCategory,
  getRecentPosts
} from '../../../lib/posts';
import TableOfContents from '../../../components/blog/TableOfContents';

// 🚀 GERA PÁGINAS ESTÁTICAS NO BUILD
export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// 🎯 METADATA DINÂMICA PARA CADA POST
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Post não encontrado | Blog HGS Exportberatung',
      description: 'O artigo solicitado não foi encontrado.',
    };
  }

  return {
    title: `${post.title} | Blog HGS Exportberatung`,
    description: post.excerpt,
    keywords: post.tags,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Busca posts da mesma categoria (excluindo o atual)
  const postsByCategory = await getPostsByCategory(post.category);
  const relatedPosts = postsByCategory
    .filter(p => p.slug !== post.slug)
    .slice(0, 3);

  // Busca posts recentes para fallback
  const recentPosts = await getRecentPosts(5);
  const fallbackPosts = recentPosts
    .filter(p => p.slug !== post.slug)
    .slice(0, 3);

  // Posts para mostrar (dá preferência para mesma categoria)
  const postsToShow = relatedPosts.length > 0 ? relatedPosts : fallbackPosts;

  return (
    <article className="container mx-auto px-4 py-16 max-w-4xl">
      {/* BREADCRUMBS PARA SEO */}
      <nav className="text-sm text-gray-600 mb-8 dark:text-gray-400" aria-label="Navegação">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <a
              href="/"
              className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              Home
            </a>
          </li>
          <li>/</li>
          <li>
            <a
              href="/blog"
              className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              Blog
            </a>
          </li>
          <li>/</li>
          <li className="text-gray-900 dark:text-white font-medium" aria-current="page">
            {post.title}
          </li>
        </ol>
      </nav>

      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-gray-600 dark:text-gray-400 mb-6">
          <time dateTime={post.date} className="flex items-center gap-1">
            <span className="text-primary-600 dark:text-primary-400">📅</span>
            {formatDate(post.date)}
          </time>
          <span>•</span>
          <span className="flex items-center gap-1">
            <span className="text-primary-600 dark:text-primary-400">⏱️</span>
            {post.readingTime} min de leitura
          </span>
          <span>•</span>
          <div className="flex flex-wrap gap-2">
            <a
              href={`/blog/categoria/${post.category.toLowerCase()}`}
              className="bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 px-3 py-1 rounded-full text-sm hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-colors"
            >
              {post.category}
            </a>
            {post.tags.map((tag) => (
              <a
                key={tag}
                href={`/blog/tag/${tag.toLowerCase()}`}
                className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                #{tag}
              </a>
            ))}
          </div>
        </div>

        {post.image && (
          <div className="relative rounded-2xl overflow-hidden shadow-xl mb-8">
            <OptimizedImage
              src={post.image}
              alt={post.title}
              className="w-full h-auto aspect-video"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        )}
      </header>

      <div className="grid lg:grid-cols-4 gap-12">
        {/* CONTEÚDO PRINCIPAL */}
        <div className="lg:col-span-3">
          <div
            className="prose prose-lg dark:prose-invert max-w-none
                       prose-headings:text-gray-900 dark:prose-headings:text-white
                       prose-a:text-primary-600 dark:prose-a:text-primary-400
                       hover:prose-a:text-primary-700 dark:hover:prose-a:text-primary-300
                       prose-strong:text-gray-900 dark:prose-strong:text-white
                       prose-blockquote:border-primary-600 dark:prose-blockquote:border-primary-400
                       prose-blockquote:bg-primary-50 dark:prose-blockquote:bg-primary-900/20"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* AUTHOR BIO */}
          <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  HGS
                </div>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-xl mb-2">
                  Heinz-Georg Schaloske
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Consultor sênior de exportação com mais de 15 anos de experiência conectando
                  empresas brasileiras ao mercado europeu. Especialista em regulamentações
                  internacionais, logística e estratégias de expansão global.
                </p>
                <div className="flex gap-4 mt-4">
                  <a
                    href="/sobre"
                    className="text-primary-600 dark:text-primary-400 hover:underline text-sm font-medium"
                  >
                    Saiba mais sobre o autor →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SIDEBAR: TOC E RELATED */}
        <aside className="lg:col-span-1 space-y-8">
          <TableOfContents content={post.content} />

          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">
              📚 Artigos relacionados
            </h3>
            {postsToShow.length > 0 ? (
              <ul className="space-y-4">
                {postsToShow.map((related) => (
                  <li key={related.slug}>
                    <a
                      href={`/blog/${related.slug}`}
                      className="group block"
                    >
                      <div className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors font-medium">
                        {related.title}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        {formatDate(related.date)} • {related.readingTime} min
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                Em breve mais artigos relacionados serão publicados.
              </p>
            )}

            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <a
                href="/blog"
                className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium flex items-center gap-1"
              >
                Ver todos os artigos →
              </a>
            </div>
          </div>

          {/* CTA PARA CONSULTORIA */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl p-6 text-white">
            <h3 className="font-bold text-xl mb-3">Precisa de ajuda com exportação?</h3>
            <p className="text-white/90 text-sm mb-4">
              Agende uma consultoria gratuita e descubra como podemos ajudar sua empresa a exportar para a Europa.
            </p>
            <a
              href="/contato"
              className="inline-flex items-center justify-center bg-white text-primary-700 hover:bg-gray-100 font-medium px-4 py-2 rounded-lg text-sm transition-colors w-full"
            >
              Agendar consultoria
            </a>
          </div>
        </aside>
      </div>
    </article>
  );
}