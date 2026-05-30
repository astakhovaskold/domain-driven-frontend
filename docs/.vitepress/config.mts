import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Domain Driven Frontend',
  description: 'Architecture standard for enterprise frontend applications',
  lang: 'en-US',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#D9483F' }],
    ['meta', { property: 'og:title', content: 'Domain Driven Frontend' }],
    [
      'meta',
      {
        property: 'og:description',
        content: 'Architecture standard for enterprise frontend applications'
      }
    ],
    ['meta', { property: 'og:image', content: '/thumbnail.png' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'Domain Driven Frontend' }],
    [
      'meta',
      {
        name: 'twitter:description',
        content: 'Architecture standard for enterprise frontend applications'
      }
    ],
    ['meta', { name: 'twitter:image', content: '/thumbnail.png' }]
  ],
  cleanUrls: true,
  lastUpdated: true,
  metaChunk: true,
  locales: {
    en: {
      label: 'English',
      lang: 'en-US',
      title: 'Domain Driven Frontend',
      description: 'Architecture standard for enterprise frontend applications',
      link: '/en/',
      themeConfig: {
        sidebar: [
          {
            text: 'Domain Driven Frontend',
            items: [
              { text: 'Introduction', link: '/en/' },
              { text: '1. Principles and philosophy', link: '/en/principles' },
              { text: '2. Project structure', link: '/en/project-structure' },
              { text: '3. Layers and slices', link: '/en/layers-and-slices' },
              { text: '4. API and CRUD', link: '/en/api-and-crud' },
              { text: '5. Testing', link: '/en/testing' },
              { text: '6. Slice examples', link: '/en/slice-examples' },
              { text: '7. Path to micro-frontends', link: '/en/micro-frontends' }
            ]
          }
        ],
        outlineTitle: 'On this page',
        docFooter: {
          prev: 'Previous page',
          next: 'Next page'
        },
        lastUpdated: {
          text: 'Last updated'
        },
        footer: {
          message: 'Domain Driven Frontend',
          copyright:
            'Author: Askold Astakhov • astakhovaskold@gmail.com • aastakhov.com'
        }
      }
    },
    ru: {
      label: 'Русский',
      lang: 'ru-RU',
      title: 'Domain Driven Frontend',
      description: 'Архитектурный стандарт для enterprise frontend приложений',
      link: '/ru/',
      themeConfig: {
        sidebar: [
          {
            text: 'Domain Driven Frontend',
            items: [
              { text: 'Введение', link: '/ru/' },
              { text: '1. Принципы и философия', link: '/ru/principles' },
              { text: '2. Структура проекта', link: '/ru/project-structure' },
              { text: '3. Слои и срезы', link: '/ru/layers-and-slices' },
              { text: '4. API и CRUD', link: '/ru/api-and-crud' },
              { text: '5. Тестирование', link: '/ru/testing' },
              { text: '6. Примеры срезов', link: '/ru/slice-examples' },
              { text: '7. Путь к микрофронтам', link: '/ru/micro-frontends' }
            ]
          }
        ],
        outlineTitle: 'На этой странице',
        docFooter: {
          prev: 'Предыдущая страница',
          next: 'Следующая страница'
        },
        lastUpdated: {
          text: 'Обновлено'
        },
        footer: {
          message: 'Domain Driven Frontend',
          copyright:
            'Автор: Аскольд Астахов • astakhovaskold@gmail.com • aastakhov.com'
        }
      }
    }
  },
  themeConfig: {
    logo: '/logo.svg',
    search: {
      provider: 'local'
    },
    socialLinks: [],
    footer: {
      message: 'Domain Driven Frontend',
      copyright:
        'Author: Askold Astakhov • astakhovaskold@gmail.com • aastakhov.com'
    }
  }
});
