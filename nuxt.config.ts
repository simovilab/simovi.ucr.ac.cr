// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxt/content',
    '@vueuse/nuxt',
    'nuxt-og-image',
    'nuxt-studio',
    '@nuxtjs/i18n',
    '@comark/nuxt'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  compatibilityDate: '2024-07-11',

  nitro: {
    externals: {
      inline: ['unhead']
    },
    prerender: {
      routes: [
        '/'
      ],
      crawlLinks: true
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  i18n: {
    baseUrl: 'https://simovi.ucr.ac.cr',
    defaultLocale: 'es',
    locales: [
      { code: 'es', name: 'Español', language: 'es-CR', file: 'es.json' },
      { code: 'en', name: 'English', language: 'en-US', file: 'en.json' },
      { code: 'pt', name: 'Português', language: 'pt-BR', file: 'pt.json' }
    ],
    strategy: 'prefix_except_default',
    customRoutes: 'config',
    pages: {
      'research': { es: '/investigacion', en: '/research', pt: '/pesquisa' },
      'development': { es: '/desarrollo', en: '/development', pt: '/desenvolvimento' },
      'services': { es: '/servicios', en: '/services', pt: '/servicos' },
      'teaching': { es: '/docencia', en: '/teaching', pt: '/ensino' },
      'teaching-slug': { es: '/docencia/[slug]', en: '/teaching/[slug]', pt: '/ensino/[slug]' },
      'team': { es: '/equipo', en: '/team', pt: '/equipe' },
      'partners': { es: '/alianzas', en: '/partners', pt: '/parcerias' },
      'news': { es: '/noticias', en: '/news', pt: '/noticias' },
      'news-slug': { es: '/noticias/[slug]', en: '/news/[slug]', pt: '/noticias/[slug]' },
      'about': { es: '/acerca', en: '/about', pt: '/sobre' },
      'contact': { es: '/contacto', en: '/contact', pt: '/contato' },
      'blog': { es: '/blog', en: '/blog', pt: '/blog' },
      'blog-slug': { es: '/blog/[slug]', en: '/blog/[slug]', pt: '/blog/[slug]' }
    }
  }
})
