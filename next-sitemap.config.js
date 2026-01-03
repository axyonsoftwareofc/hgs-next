// next-sitemap.config.js
module.exports = {
  siteUrl: 'https://hgs-exportberatung.com',
  generateRobotsTxt: true,

  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/*', '/admin/*']
      }
    ]
  },

  // Prioridades específicas para seu site
  priority: {
    '/': 1.0,
    '/servicos': 0.9,
    '/contato': 0.9,
    '/sobre': 0.8,
    '/blog': 0.7,
    '/faq': 0.6
  },

  changefreq: {
    '/': 'daily',
    '/blog': 'daily',
    '/servicos': 'weekly',
    '/sobre': 'monthly'
  },

  // Excluir páginas de teste
  exclude: ['/test-dark', '/api/*']
};