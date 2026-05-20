export const EDITORIAL_IMAGES = {
  eve: {
    workCamera:    '/images/eve-studio-clean/eve-work-camera-clean.png',
    workGrid:      '/images/eve-studio-clean/eve-work-grid-clean.png',
    heroContent:   '/images/eve-studio-clean/eve-hero-content-clean.png',
    mobileAbout:   '/images/eve-studio-clean/eve-mobile-about-clean.png',
  },
  domingos: {
    hero:    '/images/domingos-portfolio-clean/domingos-portfolio-hero-clean.png',
    concept: '/images/domingos-portfolio-clean/domingos-portfolio-concept-clean.png',
  },
};

export const caseCreativeEditorial = {
  en: {
    slug: 'creative-editorial',
    backToHome: '← Back',
    hero: {
      eyebrow: 'Category',
      title: 'Creative & Editorial Platforms',
      kicker: 'Digital experiences for creative brands.',
      copy: 'Visual websites, portfolio systems and case-study structures for creative studios, product designers and editorial brands that need a strong aesthetic presence.',
    },
    overview: {
      title: 'A point of view, expressed digitally',
      copy: 'Creative platforms need to express a point of view. They are not only websites; they are systems for presenting work, building desire and shaping how a brand is perceived. BWEB Studio creates editorial digital experiences with strong visual rhythm, case-study logic and responsive execution.',
    },
    examples: [
      {
        id: 'eve',
        eyebrow: 'EVE Studio',
        title: 'Creative studio website and editorial brand platform.',
        copy: 'An editorial, fashion-like digital presence for a creative studio, built around typography, visual content, motion potential and case-study structure.',
        hero: { src: EDITORIAL_IMAGES.eve.workCamera, alt: 'EVE Studio — work cover image' },
        gallery: [
          { src: EDITORIAL_IMAGES.eve.workGrid, alt: 'EVE Studio — work grid', kind: 'browser' },
          { src: EDITORIAL_IMAGES.eve.heroContent, alt: 'EVE Studio — editorial hero', kind: 'browser' },
          { src: EDITORIAL_IMAGES.eve.mobileAbout, alt: 'EVE Studio — about on mobile', kind: 'phone' },
        ],
      },
      {
        id: 'domingos',
        eyebrow: 'Domingos Portfolio',
        title: 'Product design portfolio system.',
        copy: 'A minimal portfolio system designed to present product design work, case studies and decision-driven interfaces with clarity and restraint. Used internally as a reference for portfolio and case-study structure.',
        hero: { src: EDITORIAL_IMAGES.domingos.hero, alt: 'Domingos portfolio — hero' },
        gallery: [
          { src: EDITORIAL_IMAGES.domingos.concept, alt: 'Domingos portfolio — concept page', kind: 'browser' },
        ],
      },
    ],
    capabilities: {
      title: 'What BWEB brings',
      items: [
        'Editorial design systems',
        'Portfolio and case-study structure',
        'Visual storytelling',
        'Motion-ready layouts',
        'Responsive experience',
      ],
    },
    finalCta: {
      title: 'Need a digital presence with a stronger point of view?',
      copy: 'Let’s talk about what you want to build.',
      button: 'Start a project',
    },
  },

  pt: {
    slug: 'creative-editorial',
    backToHome: '← Voltar',
    hero: {
      eyebrow: 'Categoria',
      title: 'Plataformas Criativas & Editoriais',
      kicker: 'Experiências digitais para marcas criativas.',
      copy: 'Websites visuais, sistemas de portfólio e estruturas de case study para estúdios criativos, designers de produto e marcas editoriais que precisam de uma presença estética forte.',
    },
    overview: {
      title: 'Um ponto de vista, expresso digitalmente',
      copy: 'Plataformas criativas precisam de expressar um ponto de vista. Não são apenas websites; são sistemas para apresentar trabalho, criar desejo e moldar a perceção de uma marca. A BWEB Studio cria experiências digitais editoriais com ritmo visual forte, lógica de case study e execução responsiva.',
    },
    examples: [
      {
        id: 'eve',
        eyebrow: 'EVE Studio',
        title: 'Website de estúdio criativo e plataforma editorial de marca.',
        copy: 'Uma presença digital editorial, com linguagem próxima da moda, para um estúdio criativo — construída através de tipografia, conteúdo visual, potencial de motion e estrutura de case studies.',
        hero: { src: EDITORIAL_IMAGES.eve.workCamera, alt: 'EVE Studio — cover de trabalho' },
        gallery: [
          { src: EDITORIAL_IMAGES.eve.workGrid, alt: 'EVE Studio — grelha de trabalhos', kind: 'browser' },
          { src: EDITORIAL_IMAGES.eve.heroContent, alt: 'EVE Studio — hero editorial', kind: 'browser' },
          { src: EDITORIAL_IMAGES.eve.mobileAbout, alt: 'EVE Studio — about em mobile', kind: 'phone' },
        ],
      },
      {
        id: 'domingos',
        eyebrow: 'Domingos Portfolio',
        title: 'Sistema de portfólio de product design.',
        copy: 'Um sistema de portfólio minimalista desenhado para apresentar trabalho de product design, case studies e interfaces orientadas à decisão com clareza e contenção. Usado internamente como referência para estrutura de portfólio e case studies.',
        hero: { src: EDITORIAL_IMAGES.domingos.hero, alt: 'Portfólio Domingos — hero' },
        gallery: [
          { src: EDITORIAL_IMAGES.domingos.concept, alt: 'Portfólio Domingos — página de conceito', kind: 'browser' },
        ],
      },
    ],
    capabilities: {
      title: 'O que a BWEB traz',
      items: [
        'Sistemas de design editorial',
        'Estrutura de portfólio e case studies',
        'Storytelling visual',
        'Layouts preparados para motion',
        'Experiência responsiva',
      ],
    },
    finalCta: {
      title: 'Precisa de uma presença digital com um ponto de vista mais forte?',
      copy: 'Vamos conversar sobre o que quer construir.',
      button: 'Começar um projeto',
    },
  },
};
