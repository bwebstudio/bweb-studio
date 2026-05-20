export const BOUTIQUE_IMAGES = {
  teresa: {
    heroDesktop:      '/images/teresa-xavier-clean/teresa-hero-desktop-clean.png',
    serviceDesktop:   '/images/teresa-xavier-clean/teresa-service-desktop-clean.png',
    portfolioMobile:  '/images/teresa-xavier-clean/teresa-portfolio-mobile-clean.png',
  },
  topCreative: {
    heroDesktop:      '/images/topcreative-clean/topcreative-hero-desktop-clean.png',
    servicesDesktop:  '/images/topcreative-clean/topcreative-services-desktop-clean.png',
    heroMobile:       '/images/topcreative-clean/topcreative-hero-mobile-clean.png',
  },
};

export const caseBoutiqueWebsites = {
  en: {
    slug: 'boutique-websites',
    backToHome: '← Back',
    hero: {
      eyebrow: 'Category',
      title: 'Boutique Websites',
      kicker: 'Brand presence for premium services.',
      copy: 'Elegant, conversion-focused websites for boutique brands, personal brands and premium services — combining visual direction, responsive design, copy structure and clear contact flows.',
    },
    overview: {
      title: 'Premium services, clearly presented',
      copy: 'Boutique websites need to do more than look good. They need to make a service feel credible, desirable and easy to understand. For this kind of work, BWEB Studio combines visual direction, UX/UI, responsive development and clear content structure.',
    },
    examples: [
      {
        id: 'teresa',
        eyebrow: 'Teresa Xavier',
        title: 'Premium hosting and table styling website.',
        copy: 'A refined lifestyle-led website for a premium service brand, combining elegant typography, atmospheric imagery and a clear service journey.',
        hero: { src: BOUTIQUE_IMAGES.teresa.heroDesktop, alt: 'Teresa Xavier — hero' },
        gallery: [
          { src: BOUTIQUE_IMAGES.teresa.serviceDesktop, alt: 'Teresa Xavier — service page', kind: 'browser' },
          { src: BOUTIQUE_IMAGES.teresa.portfolioMobile, alt: 'Teresa Xavier — portfolio on mobile', kind: 'phone' },
        ],
      },
      {
        id: 'topcreative',
        eyebrow: 'Top Creative',
        title: 'Bold commercial website for a creative service brand.',
        copy: 'A graphic, high-impact website for a creative/commercial brand, focused on strong messaging, visual energy and service presentation.',
        hero: { src: BOUTIQUE_IMAGES.topCreative.heroDesktop, alt: 'Top Creative — hero' },
        gallery: [
          { src: BOUTIQUE_IMAGES.topCreative.servicesDesktop, alt: 'Top Creative — services page', kind: 'browser' },
          { src: BOUTIQUE_IMAGES.topCreative.heroMobile, alt: 'Top Creative — hero on mobile', kind: 'phone' },
        ],
      },
    ],
    capabilities: {
      title: 'What BWEB brings',
      items: [
        'Visual direction',
        'UX/UI structure',
        'Responsive development',
        'Copy and content hierarchy',
        'Contact and conversion flows',
      ],
    },
    finalCta: {
      title: 'Need a website that feels premium and works clearly?',
      copy: 'Let’s talk about what you want to build.',
      button: 'Start a project',
    },
  },

  pt: {
    slug: 'boutique-websites',
    backToHome: '← Voltar',
    hero: {
      eyebrow: 'Categoria',
      title: 'Websites Boutique',
      kicker: 'Presença digital para serviços premium.',
      copy: 'Websites elegantes e orientados à conversão para marcas boutique, marcas pessoais e serviços premium — combinando direção visual, design responsivo, estrutura de copy e fluxos de contacto claros.',
    },
    overview: {
      title: 'Serviços premium, apresentados com clareza',
      copy: 'Websites boutique precisam de fazer mais do que parecer bonitos. Precisam de tornar um serviço credível, desejável e fácil de compreender. Neste tipo de trabalho, a BWEB Studio combina direção visual, UX/UI, desenvolvimento responsivo e estrutura clara de conteúdo.',
    },
    examples: [
      {
        id: 'teresa',
        eyebrow: 'Teresa Xavier',
        title: 'Website premium de hosting e styling de mesa.',
        copy: 'Um website refinado e lifestyle para uma marca de serviços premium, combinando tipografia elegante, imagens atmosféricas e uma jornada de serviço clara.',
        hero: { src: BOUTIQUE_IMAGES.teresa.heroDesktop, alt: 'Teresa Xavier — hero' },
        gallery: [
          { src: BOUTIQUE_IMAGES.teresa.serviceDesktop, alt: 'Teresa Xavier — página de serviço', kind: 'browser' },
          { src: BOUTIQUE_IMAGES.teresa.portfolioMobile, alt: 'Teresa Xavier — portfólio em mobile', kind: 'phone' },
        ],
      },
      {
        id: 'topcreative',
        eyebrow: 'Top Creative',
        title: 'Website comercial bold para uma marca de serviços criativos.',
        copy: 'Um website gráfico e de alto impacto para uma marca criativa/comercial, focado em mensagem forte, energia visual e apresentação de serviços.',
        hero: { src: BOUTIQUE_IMAGES.topCreative.heroDesktop, alt: 'Top Creative — hero' },
        gallery: [
          { src: BOUTIQUE_IMAGES.topCreative.servicesDesktop, alt: 'Top Creative — página de serviços', kind: 'browser' },
          { src: BOUTIQUE_IMAGES.topCreative.heroMobile, alt: 'Top Creative — hero em mobile', kind: 'phone' },
        ],
      },
    ],
    capabilities: {
      title: 'O que a BWEB traz',
      items: [
        'Direção visual',
        'Estrutura UX/UI',
        'Desenvolvimento responsivo',
        'Copy e hierarquia de conteúdo',
        'Fluxos de contacto e conversão',
      ],
    },
    finalCta: {
      title: 'Precisa de um website com presença premium e funcionamento claro?',
      copy: 'Vamos conversar sobre o que quer construir.',
      button: 'Começar um projeto',
    },
  },
};
