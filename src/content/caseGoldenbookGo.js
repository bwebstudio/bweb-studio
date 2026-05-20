// Real Goldenbook Go screenshots. Dashboard exports use the cleaned versions
// (no top browser/system bar) provided in /public/images/goldenbook-go.
export const IMAGES = {
  app1: '/images/goldenbook-go/app-gb1.png',     // App place detail
  app2: '/images/goldenbook-go/app-gb2.png',     // App concierge
  app3: '/images/goldenbook-go/app-gb3.png',     // App discovery / home
  web1: '/images/goldenbook-go/web-gb-1.png',    // Public web hero
  web2: '/images/goldenbook-go/web-gb-2.png',    // Public web discovery
  dash1: '/images/goldenbook-go/dash-gb1-clean.png',           // Admin places/listing
  dash2: '/images/goldenbook-go/dash-gb2-clean.png',           // Admin analytics
  biz1:  '/images/goldenbook-go/dash-gb-business1-clean.png',  // Business overview
  biz2:  '/images/goldenbook-go/dash-gb-business2-clean.png',  // Business promote
};

export const caseGoldenbookGo = {
  en: {
    slug: 'goldenbook-go',
    backToHome: '← Back',
    hero: {
      eyebrow: 'Case study',
      title: 'Goldenbook Go',
      kicker: 'Premium travel discovery platform for Portugal.',
      copy: 'A complete digital product combining mobile discovery, editorial curation, concierge-style recommendations, a public web experience, internal dashboards and a business portal for monetization.',
    },
    overview: {
      title: 'What we built',
      copy: 'Goldenbook Go was designed as more than a travel guide. It is a complete product ecosystem: a mobile app for users, a public website for discovery and acquisition, an internal dashboard for operations, and a business portal for venues that want to manage their presence and promote visibility.',
    },
    pillars: {
      title: 'Product pillars',
      items: [
        {
          id: 'mobile',
          title: 'Mobile App',
          copy: 'A refined mobile experience for discovering curated places, receiving contextual recommendations and exploring Portugal through an editorial lens.',
          images: [
            { src: IMAGES.app1, alt: 'Goldenbook Go mobile app — place detail screen', kind: 'phone' },
            { src: IMAGES.app2, alt: 'Goldenbook Go mobile app — concierge screen', kind: 'phone' },
            { src: IMAGES.app3, alt: 'Goldenbook Go mobile app — discovery home screen', kind: 'phone' },
          ],
        },
        {
          id: 'web',
          title: 'Public Web',
          copy: 'A public web experience designed to communicate the brand, showcase destinations and convert visitors into app users.',
          images: [
            { src: IMAGES.web1, alt: 'Goldenbook Go public website — hero', kind: 'browser' },
            { src: IMAGES.web2, alt: 'Goldenbook Go public website — discovery section', kind: 'browser' },
          ],
        },
        {
          id: 'dashboard',
          title: 'Internal Dashboard',
          copy: 'An internal dashboard for managing places, categories, editorial content, analytics and operational workflows.',
          images: [
            { src: IMAGES.dash1, alt: 'Goldenbook Go admin dashboard — places listing', kind: 'browser' },
            { src: IMAGES.dash2, alt: 'Goldenbook Go admin dashboard — analytics', kind: 'browser' },
          ],
        },
        {
          id: 'business',
          title: 'Business Portal',
          copy: 'A business-facing portal where venues can understand their presence, performance and promotion opportunities.',
          images: [
            { src: IMAGES.biz1, alt: 'Goldenbook Go business portal — overview', kind: 'browser' },
            { src: IMAGES.biz2, alt: 'Goldenbook Go business portal — promote / placements', kind: 'browser' },
          ],
        },
      ],
    },
    capabilities: {
      title: 'Product capabilities',
      items: [
        'Curated place discovery',
        'Editorial place profiles',
        'Contextual recommendations',
        'Concierge-style discovery flows',
        'Public web experience',
        'Admin dashboard',
        'Analytics and performance metrics',
        'Business portal',
        'Sponsored visibility and monetization tools',
        'Multi-language product structure',
      ],
    },
    gallery: {
      title: 'Selected screens',
      copy: 'A closer look at the product ecosystem.',
      // Phones first (one symmetric row), then landscapes in pairs.
      items: [
        { src: IMAGES.app3, alt: 'Mobile app — discovery home', kind: 'phone' },
        { src: IMAGES.app1, alt: 'Mobile app — place detail', kind: 'phone' },
        { src: IMAGES.app2, alt: 'Mobile app — concierge', kind: 'phone' },
        { src: IMAGES.web1, alt: 'Public website — hero', kind: 'browser' },
        { src: IMAGES.web2, alt: 'Public website — discovery section', kind: 'browser' },
        { src: IMAGES.dash1, alt: 'Admin dashboard — places listing', kind: 'browser' },
        { src: IMAGES.dash2, alt: 'Admin dashboard — analytics', kind: 'browser' },
        { src: IMAGES.biz1, alt: 'Business portal — overview', kind: 'browser' },
        { src: IMAGES.biz2, alt: 'Business portal — promote / placements', kind: 'browser' },
      ],
    },
    why: {
      title: 'Why it matters',
      copy: 'Goldenbook Go demonstrates BWEB Studio’s ability to design and build a complete digital ecosystem — from user-facing experiences to internal operations and business monetization. It shows how brand, product, UX and technology can work together in one coherent platform.',
    },
    finalCta: {
      title: 'Have a product like this in mind?',
      copy: 'Let’s talk about what you want to build.',
      button: 'Start a project',
    },
  },

  pt: {
    slug: 'goldenbook-go',
    backToHome: '← Voltar',
    hero: {
      eyebrow: 'Case study',
      title: 'Goldenbook Go',
      kicker: 'Plataforma premium de descoberta de viagens em Portugal.',
      copy: 'Um produto digital completo que combina descoberta mobile, curadoria editorial, recomendações estilo concierge, experiência web pública, dashboards internos e um portal business para monetização.',
    },
    overview: {
      title: 'O que construímos',
      copy: 'A Goldenbook Go foi desenhada como mais do que um guia de viagens. É um ecossistema completo de produto: uma app móvel para utilizadores, um website público para descoberta e aquisição, um dashboard interno para operações e um portal business para espaços que querem gerir a sua presença e aumentar visibilidade.',
    },
    pillars: {
      title: 'Pilares do produto',
      items: [
        {
          id: 'mobile',
          title: 'App Móvel',
          copy: 'Uma experiência móvel refinada para descobrir espaços curados, receber recomendações contextuais e explorar Portugal através de uma visão editorial.',
          images: [
            { src: IMAGES.app1, alt: 'App Goldenbook Go — detalhe de espaço', kind: 'phone' },
            { src: IMAGES.app2, alt: 'App Goldenbook Go — concierge', kind: 'phone' },
            { src: IMAGES.app3, alt: 'App Goldenbook Go — descoberta / home', kind: 'phone' },
          ],
        },
        {
          id: 'web',
          title: 'Web Pública',
          copy: 'Uma experiência web pública desenhada para comunicar a marca, apresentar destinos e converter visitantes em utilizadores da app.',
          images: [
            { src: IMAGES.web1, alt: 'Website público Goldenbook Go — hero', kind: 'browser' },
            { src: IMAGES.web2, alt: 'Website público Goldenbook Go — secção descoberta', kind: 'browser' },
          ],
        },
        {
          id: 'dashboard',
          title: 'Dashboard Interno',
          copy: 'Um dashboard interno para gerir espaços, categorias, conteúdo editorial, analytics e fluxos operacionais.',
          images: [
            { src: IMAGES.dash1, alt: 'Dashboard admin — listagem de espaços', kind: 'browser' },
            { src: IMAGES.dash2, alt: 'Dashboard admin — analytics', kind: 'browser' },
          ],
        },
        {
          id: 'business',
          title: 'Portal Business',
          copy: 'Um portal para negócios onde os espaços podem compreender a sua presença, desempenho e oportunidades de promoção.',
          images: [
            { src: IMAGES.biz1, alt: 'Portal business — overview', kind: 'browser' },
            { src: IMAGES.biz2, alt: 'Portal business — promover / colocações', kind: 'browser' },
          ],
        },
      ],
    },
    capabilities: {
      title: 'Capacidades do produto',
      items: [
        'Descoberta curada de espaços',
        'Perfis editoriais de lugares',
        'Recomendações contextuais',
        'Fluxos de descoberta estilo concierge',
        'Experiência web pública',
        'Dashboard administrativo',
        'Métricas de analytics e desempenho',
        'Portal business',
        'Ferramentas de visibilidade patrocinada e monetização',
        'Estrutura multi-idioma',
      ],
    },
    gallery: {
      title: 'Ecrãs selecionados',
      copy: 'Um olhar mais próximo sobre o ecossistema do produto.',
      // Phones primeiro (linha simétrica), depois landscapes em pares.
      items: [
        { src: IMAGES.app3, alt: 'App móvel — descoberta / home', kind: 'phone' },
        { src: IMAGES.app1, alt: 'App móvel — detalhe de espaço', kind: 'phone' },
        { src: IMAGES.app2, alt: 'App móvel — concierge', kind: 'phone' },
        { src: IMAGES.web1, alt: 'Website público — hero', kind: 'browser' },
        { src: IMAGES.web2, alt: 'Website público — secção descoberta', kind: 'browser' },
        { src: IMAGES.dash1, alt: 'Dashboard admin — listagem de espaços', kind: 'browser' },
        { src: IMAGES.dash2, alt: 'Dashboard admin — analytics', kind: 'browser' },
        { src: IMAGES.biz1, alt: 'Portal business — overview', kind: 'browser' },
        { src: IMAGES.biz2, alt: 'Portal business — promover / colocações', kind: 'browser' },
      ],
    },
    why: {
      title: 'Porque importa',
      copy: 'A Goldenbook Go demonstra a capacidade da BWEB Studio de desenhar e construir um ecossistema digital completo — desde experiências para utilizadores até operações internas e monetização para negócios. Mostra como marca, produto, UX e tecnologia podem trabalhar juntos numa plataforma coerente.',
    },
    finalCta: {
      title: 'Tem um produto como este em mente?',
      copy: 'Vamos conversar sobre o que quer construir.',
      button: 'Começar um projeto',
    },
  },
};
