import { hopeTheme } from 'vuepress-theme-hope'

import { campaignStatus, latestCampaign, toIsoDate } from '../crowdfunding.js'

const CROWDFUNDING_NOTICE = {
  de: { title: 'Crowdfunding 🪄✨', content: 'Mach mit bei unserem aktuellen Crowdfunding!', more: 'Mehr lesen', dismiss: 'Nein danke' },
  en: { title: 'Crowdfunding 🪄✨', content: 'Join our current crowdfunding campaign!', more: 'Read more', dismiss: 'No, thanks' },
  es: { title: 'Financiación colectiva 🪄✨', content: '¡Únete a nuestra campaña de crowdfunding actual!', more: 'Leer más', dismiss: 'No, gracias' },
  fr: { title: 'Financement participatif 🪄✨', content: 'Participez à notre financement participatif actuel !', more: 'En savoir plus', dismiss: 'Non, merci' },
}

// The WikiOcelot sidebar: same page grouping in every locale, only the group
// labels and the leading "/" (resolved against the locale's own "/xx/wiki/"
// prefix) differ. Leaf items are left as bare slugs so vuepress-theme-hope
// pulls each page's own frontmatter `title` as the sidebar label.
const WIKI_GROUPS = [
  { key: 'general', slugs: ['about-ocelot-social', 'screenshots', 'user-guide', 'faq', 'glossary', 'trouble-shooting'] },
  { key: 'account', slugs: ['user-account', 'login-and-logout', 'user-profile', 'invitations'] },
  { key: 'postsComments', slugs: ['posts', 'events', 'comments', 'text-editor', 'sharing-pictures-videos-and-audios', 'tags', 'notifications', 'shouts', 'observing'] },
  { key: 'users', slugs: ['following', 'mentions', 'muting-and-blocking', 'reporting', 'search', 'connecting', 'user-anonymous'] },
  { key: 'groups', slugs: ['groups'] },
  { key: 'chat', slugs: ['chat'] },
  { key: 'map', slugs: ['map'] },
]

const WIKI_GROUP_LABELS = {
  de: { general: 'Allgemein', account: 'Benutzerkonto', postsComments: 'Beiträge & Kommentare', users: 'Nutzer', groups: 'Gruppen', chat: 'Chat', map: 'Karte' },
  en: { general: 'General', account: 'User Account', postsComments: 'Posts & Comments', users: 'Users', groups: 'Groups', chat: 'Chat', map: 'Map' },
  es: { general: 'General', account: 'Cuenta de usuario', postsComments: 'Publicaciones y comentarios', users: 'Usuarios', groups: 'Grupos', chat: 'Chat', map: 'Mapa' },
  fr: { general: 'Général', account: 'Compte utilisateur', postsComments: 'Publications et commentaires', users: 'Utilisateurs', groups: 'Groupes', chat: 'Chat', map: 'Carte' },
}

const wikiSidebar = (locale) => [
  '',
  ...WIKI_GROUPS.map(({ key, slugs }) => ({
    text: WIKI_GROUP_LABELS[locale][key],
    children: slugs.map((slug) => `${slug}/`),
  })),
]

// Shown on all pages while the latest campaign is running (as of build time).
// The notice key changes with the campaign, so a dismissed notice reappears
// for the next one.
const crowdfundingNotices = () => {
  if (campaignStatus(latestCampaign, toIsoDate(new Date())) !== 'running') return []
  return Object.entries(CROWDFUNDING_NOTICE).map(([locale, text]) => ({
    path: `/${locale}/`,
    title: text.title,
    content: text.content,
    actions: [
      { text: text.more, link: `/${locale}/crowdfunding/`, type: 'primary' },
      { text: text.dismiss },
    ],
    showOnce: true,
    noticeKey: `crowdfunding-${latestCampaign.id}`,
  }))
}

export default hopeTheme({
  favicon: 'favicon.ico',
  logo: '/logo.svg',
  docsRepo: 'https://github.com/Ocelot-Social-Community/ocelot.social',
  repo: 'https://github.com/Ocelot-Social-Community/Ocelot-Social',
  docsBranch: 'master',
  docsDir: 'docs',
  editLink: true,
  lastUpdated: false,
  contributors: false,
  displayFooter: true,
  print: false,
  navbarLayout: {
    start: ["Brand"],
    center: ["Links"],
    end: ["Language", "Repo", "Outlook", "Search"],
  },
  locales: {
    // The key is the path for the locale to be nested under.
    // As a special case, the default locale can use '/' as its path.
    '/de/': {
      lang: 'de-DE',
      title: 'Ocelot.Social',
      description: 'Ocelot.Social – Freie und Open-Source-Software zum Erstellen und Betreiben deines eigenen sozialen Netzwerks.',
      copyright: '&copy; von <a href="https://busfaktor.org" target="_blank">busFaktor() e.V.</a> & Freunde | <a href="/de/imprint/">Impressum</a> | <a href="/de/privacy-policy/">Datenschutz</a>',
      footer: 'Unter der <a class="vt-link link link" href="https://opensource.org/licenses/MIT" target="_blank" rel="noopener noreferrer"><!--[-->MIT Lizenz<!--]--><!----></a> ausgeliefert.',
      navbar: [
        {
          text: 'News',
          link: '/de/news/'
        },
        {
          text: 'Funktionen',
          link: '/de/features/'
        },
        {
          text: 'Crowdfunding',
          link: '/de/crowdfunding/'
        },
        {
          text: 'Roadmap',
          link: '/de/roadmap/'
        },
        {
          text: 'Einstieg',
          children: [
            { text: 'Loslegen', link: '/de/get-started/' },
            { text: 'Mitmachen', link: '/de/contribute/' },
          ],
        },
        {
          text: 'Wissen',
          children: [
            { text: 'WikiOcelot', link: '/de/wiki/' },
            { text: 'Benutzeranleitung (WikiOcelot)', link: '/de/wiki/user-guide/' },
            { text: 'Benutzer-FAQ (WikiOcelot)', link: '/de/wiki/faq/' },
            { text: 'Dokumentation für Entwickler (docs.ocelot.social)', link: 'https://docs.ocelot.social/' },
          ],
        },
        {
          text: 'Info',
          children: [
            { text: 'Kontakt', link: '/de/contact/' },
            { text: 'Spenden', link: '/de/donate/' },
            { text: 'Impressum', link: '/de/imprint/' },
            { text: 'Datenschutz', link: '/de/privacy-policy/' },
          ],
        },
      ],
      sidebar: {
        '/de/wiki/': wikiSidebar('de'),
      },
    },
    '/en/': {
      lang: 'en-US', // this will be set as the lang attribute on <html>
      title: 'Ocelot.Social',
      description: 'Ocelot.Social – Free and open source software to create and run your own social network.',
      copyright: '&copy; by <a href="https://busfaktor.org" target="_blank">busFaktor() e.V.</a> & Friends | <a href="/en/imprint/">Imprint</a> | <a href="/en/privacy-policy/">Privacy Policy</a>',
      footer: 'Released under the <a class="vt-link link link" href="https://opensource.org/licenses/MIT" target="_blank" rel="noopener noreferrer"><!--[-->MIT License<!--]--><!----></a>.',
      navbar: [
        {
          text: 'News',
          link: '/en/news/'
        },
        {
          text: 'Features',
          link: '/en/features/'
        },
        {
          text: 'Crowdfunding',
          link: '/en/crowdfunding/'
        },
        {
          text: 'Roadmap',
          link: '/en/roadmap/'
        },
        {
          text: 'Get Involved',
          children: [
            { text: 'Get Started', link: '/en/get-started/' },
            { text: 'Contribute', link: '/en/contribute/' },
          ],
        },
        {
          text: 'Resources',
          children: [
            { text: 'WikiOcelot', link: '/en/wiki/' },
            { text: 'User Guide (WikiOcelot)', link: '/en/wiki/user-guide/' },
            { text: 'User FAQ (WikiOcelot)', link: '/en/wiki/faq/' },
            { text: 'Documentation for Developers (docs.ocelot.social)', link: 'https://docs.ocelot.social/' },
          ],
        },
        {
          text: 'Info',
          children: [
            { text: 'Contact', link: '/en/contact/' },
            { text: 'Donate', link: '/en/donate/' },
            { text: 'Imprint', link: '/en/imprint/' },
            { text: 'Privacy Policy', link: '/en/privacy-policy/' },
          ],
        },
      ],
      sidebar: {
        '/en/wiki/': wikiSidebar('en'),
      },
    },
    '/es/': {
      lang: 'es-ES', // se establecerá como el atributo lang en <html>
      title: 'Ocelot.Social',
      description: 'Ocelot.Social: software libre y de código abierto para crear y gestionar tu propia red social.',
      copyright: '&copy; por <a href="https://busfaktor.org" target="_blank">busFaktor() e.V.</a> & Amigos | <a href="/es/imprint/">Aviso legal</a> | <a href="/es/privacy-policy/">Política de Privacidad</a>',
      footer: 'Liberado bajo la <a class="vt-link link link" href="https://opensource.org/licenses/MIT" target="_blank" rel="noopener noreferrer"><!--[-->Licencia MIT<!--]--><!----></a>.',
      navbar: [
        {
          text: 'Noticias',
          link: '/es/news/'
        },
        {
          text: 'Funcionalidades',
          link: '/es/features/'
        },
        {
          text: 'Crowdfunding',
          link: '/es/crowdfunding/'
        },
        {
          text: 'Roadmap',
          link: '/es/roadmap/'
        },
        {
          text: 'Participar',
          children: [
            { text: 'Empezar', link: '/es/get-started/' },
            { text: 'Contribuir', link: '/es/contribute/' },
          ],
        },
        {
          text: 'Recursos',
          children: [
            { text: 'WikiOcelot', link: '/es/wiki/' },
            { text: 'Guía del usuario (WikiOcelot)', link: '/es/wiki/user-guide/' },
            { text: 'Preguntas frecuentes de usuarios (WikiOcelot)', link: '/es/wiki/faq/' },
            { text: 'Documentación para desarrolladores (docs.ocelot.social)', link: 'https://docs.ocelot.social/' },
          ],
        },
        {
          text: 'Info',
          children: [
            { text: 'Contacto', link: '/es/contact/' },
            { text: 'Donar', link: '/es/donate/' },
            { text: 'Aviso legal', link: '/es/imprint/' },
            { text: 'Política de privacidad', link: '/es/privacy-policy/' },
          ],
        },
      ],
      sidebar: {
        '/es/wiki/': wikiSidebar('es'),
      },
    },
    
    '/fr/': {
      lang: 'fr-FR',
      title: 'Ocelot.Social',
      description: 'Ocelot.Social - Logiciel open source et gratuit pour créer et gérer votre propre réseau social.',
      copyright: '&copy; par <a href="https://busfaktor.org" target="_blank">busFaktor() e.V.</a> & amis | <a href="/fr/imprint/">Mentions légales</a> | <a href="/fr/privacy-policy/">Protection des données</a>',
      footer: 'Publié sous la <a class="vt-link link link" href="https://opensource.org/licenses/MIT" target="_blank" rel="noopener noreferrer"><!--[-->licence MIT<!--]--><!----></a>.',
      navbar: [
        {
          text: 'Actualités',
          link: '/fr/news/'
        },
        {
          text: 'Fonctionnalités',
          link: '/fr/features/'
        },
        {
          text: 'Financement participatif',
          link: '/fr/crowdfunding/'
        },
        {
          text: 'Roadmap',
          link: '/fr/roadmap/'
        },
        {
          text: 'Participer',
          children: [
            { text: 'Commencer', link: '/fr/get-started/' },
            { text: 'Contribuer', link: '/fr/contribute/' },
          ],
        },
        {
          text: 'Ressources',
          children: [
            { text: 'WikiOcelot', link: '/fr/wiki/' },
            { text: 'Guide d’utilisation (WikiOcelot)', link: '/fr/wiki/user-guide/' },
            { text: 'FAQ des utilisateurs (WikiOcelot)', link: '/fr/wiki/faq/' },
            { text: 'Documentation pour les développeurs (docs.ocelot.social)', link: 'https://docs.ocelot.social/' },
          ],
        },
        {
          text: 'Infos',
          children: [
            { text: 'Contact', link: '/fr/contact/' },
            { text: 'Donner', link: '/fr/donate/' },
            { text: 'Mentions légales', link: '/fr/imprint/' },
            { text: 'Protection des données', link: '/fr/privacy-policy/' },
          ],
        },
      ],
      sidebar: {
        '/fr/wiki/': wikiSidebar('fr'),
      },
    }
  },
  mdEnhance: {
    align: true,
    demo: true,
    sub: true,
    sup: true,
    vPre: true,
  },
  
  plugins: {
    notice: crowdfundingNotices(),
    blog: {
      excerptLength: 0,
    },
    redirect: {
      autoLocale: true,
      defaultBehavior: 'defaultLocale',
      defaultLocale: '/de/',

      localeConfig: {
        '/de/': ['de-DE', 'de'],
        '/en/': ['en-US', 'en'],
        '/es/': ['es-ES', 'es'],
        '/fr/': ['fr-FR', 'fr'],
      },
      localeFallback: false,

      // Redirect to English for pages missing in other locales
      config: (app) => {
        const fallback = '/en/'
        const locales = ['/de/', '/es/', '/fr/']
        const pagePaths = new Set(app.pages.map((p) => p.path))
        const enPages = app.pages.filter((p) => p.path.startsWith(fallback)).map((p) => p.path)
        // The former "Learn" page is gone; its content now lives in the "Knowledge" menu.
        const redirects = {
          '/de/learn/': '/de/wiki/',
          '/en/learn/': '/en/wiki/',
          '/es/learn/': '/es/wiki/',
          '/fr/learn/': '/fr/wiki/',
        }

        for (const locale of locales) {
          for (const enPath of enPages) {
            const localePath = enPath.replace(fallback, locale)
            if (!pagePaths.has(localePath)) {
              redirects[localePath] = enPath
            }
          }
        }

        return redirects
      },
    },
    slimsearch: {
      indexContent: true,
      autoSuggestions: true,
    },
    seo: {
      fallbackImage: '/logo.svg',
      hostname: 'https://ocelot.social/'
    }
  },
  iconAssets: "fontawesome",
})
