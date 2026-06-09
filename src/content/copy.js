export const content = {
  en: {
    meta: {
      title: 'BWEB Studio: Websites, Apps & Business Tools',
      description:
        'BWEB Studio designs and builds websites, apps, dashboards and business tools for brands and companies that want to grow. Boutique digital product studio working internationally.',
      lang: 'en',
    },
    nav: {
      links: [
        { id: 'work', label: 'Work' },
        { id: 'services', label: 'Services' },
        { id: 'process', label: 'Process' },
        { id: 'about', label: 'About' },
        { id: 'contact', label: 'Contact' },
      ],
      cta: 'Start a project',
      langLabel: 'Language',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      eyebrow: 'Boutique digital product studio · Working internationally',
      heading: 'Websites, apps and business tools designed to help brands grow.',
      sub: 'BWEB Studio is a boutique digital studio creating elegant websites, digital products, dashboards and internal tools for brands and companies that want to grow, working with teams across Europe and beyond.',
      primaryCta: 'Start a project',
      secondaryCta: 'View selected work',
    },
    services: {
      title: 'What we design and build',
      intro:
        'From refined websites to complex digital products, we combine strategy, UX/UI and development to create digital experiences that are useful, beautiful and ready to grow.',
      items: [
        {
          n: '01',
          title: 'Websites & Brand Presence',
          copy: 'Elegant, responsive websites for brands, professionals and businesses that need to look credible, premium and easy to contact.',
        },
        {
          n: '02',
          title: 'Digital Products & Apps',
          copy: 'Mobile apps, platforms and MVPs designed from the user experience to the technical architecture.',
        },
        {
          n: '03',
          title: 'Dashboards & Internal Tools',
          copy: 'Custom dashboards, admin panels and business tools that turn manual operations into clear digital systems.',
        },
        {
          n: '04',
          title: 'Automation & AI-assisted Systems',
          copy: 'Practical automations and intelligent workflows to save time, organize operations and support better decisions.',
        },
      ],
    },
    work: {
      title: 'Selected work',
      intro:
        'A selection of products, platforms and brand experiences created or developed by BWEB Studio.',
      items: [
        {
          id: 'goldenbook-go',
          href: '/work/goldenbook-go',
          featured: true,
          title: 'Goldenbook Go',
          category: 'Premium travel discovery platform',
          description:
            'A complete digital product for curated travel discovery in Portugal, combining a mobile app, public website, editorial content, recommendation flows, admin dashboards and business monetization tools.',
          tags: ['Mobile app', 'Web', 'Dashboard', 'Business portal', 'Recommendations'],
          cta: 'View case study',
        },
        {
          id: 'operia',
          href: '/work/operia',
          title: 'Operia',
          category: 'Employee operations dashboard',
          description:
            'A custom operations platform for teams, combining time tracking, schedules, absences, staff communication, performance analytics and role management in one clear system.',
          tags: ['Operations', 'Time tracking', 'Schedules', 'Analytics', 'Roles'],
          cta: 'View case study',
        },
        {
          id: 'boutique',
          href: '/work/boutique-websites',
          title: 'Boutique Websites',
          category: 'Brand presence for premium services',
          description:
            'Elegant, conversion-focused websites for boutique brands, personal brands and premium services, combining visual direction, responsive design, copy structure and clear contact flows.',
          tags: ['Website', 'Brand', 'UX/UI', 'Services', 'Responsive'],
          cta: 'View case study',
        },
        {
          id: 'editorial',
          href: '/work/creative-editorial',
          title: 'Creative & Editorial Platforms',
          category: 'Digital experiences for creative brands',
          description:
            'Visual websites, portfolio systems and case-study structures for creative studios, product designers and editorial brands that need a strong aesthetic presence.',
          tags: ['Editorial design', 'Portfolio', 'Motion', 'Case studies', 'Content structure'],
          cta: 'View case study',
        },
      ],
    },
    process: {
      title: 'How we work',
      steps: [
        {
          n: '01',
          title: 'Discovery',
          copy: 'We understand the business, audience, goals and constraints.',
        },
        {
          n: '02',
          title: 'Strategy & Structure',
          copy: 'We define the content, user flows and the right digital format.',
        },
        {
          n: '03',
          title: 'Design Direction',
          copy: 'We create the visual system, interface direction and experience.',
        },
        {
          n: '04',
          title: 'Development',
          copy: 'We build the product, website or tool with a scalable technical base.',
        },
        {
          n: '05',
          title: 'Launch & Support',
          copy: 'We prepare the launch, refine details and support future growth.',
        },
      ],
    },
    pricing: {
      title: 'Starting points',
      intro:
        'Every project is shaped around its goals, complexity and timeline. These starting points help new clients understand the typical investment range.',
      note: 'Final pricing depends on scope, content, integrations, languages and timeline.',
      fromLabel: 'From',
      includesLabel: 'Includes',
      items: [
        {
          title: 'Website Starter',
          price: '€1,200',
          summary: 'For landing pages or simple websites with a refined visual presence.',
          includes: 'Responsive design, basic structure, contact CTA, launch support.',
        },
        {
          title: 'Business Website',
          price: '€2,500',
          summary:
            'For companies that need a complete website with multiple sections, stronger storytelling and conversion flows.',
          includes: 'UX structure, visual direction, responsive development, SEO basics.',
        },
        {
          title: 'Custom Dashboard / Internal Tool',
          price: '€4,500',
          summary:
            'For businesses that need to digitize operations, admin panels, reporting or workflows.',
          includes: 'UX flows, interface design, development, data structure, deployment.',
        },
        {
          title: 'Digital Product / App',
          price: '€9,000',
          summary: 'For MVPs, apps, platforms or more complex digital products.',
          includes:
            'Product structure, UX/UI, development planning, integrations and launch support.',
        },
      ],
    },
    about: {
      title: 'A studio built by design and development',
      copy: 'BWEB Studio is led by Romina and Domingos, a developer and a UX/UI designer combining product thinking, visual taste and technical execution. We work with brands, founders and businesses that need more than a template: digital experiences that are elegant, functional and ready to evolve.',
      bullets: [
        'Based between Spain and Portugal',
        'Working in English, Portuguese and Spanish',
        'Design, development and product strategy in one team',
      ],
    },
    contact: {
      title: 'Have a project in mind?',
      copy: 'Tell us what you want to build. We will help you understand the best digital format, scope and next steps.',
      cta: 'Start a project',
      email: 'info@bwebstudio.com',
      form: {
        name: 'Name',
        email: 'Email',
        company: 'Company / Brand',
        projectType: 'Project type',
        projectTypeOptions: [
          'Website',
          'Digital product or app',
          'Dashboard / internal tool',
          'Automation / AI',
          'Other',
        ],
        budget: 'Budget range',
        budgetOptions: [
          'Under €2,000',
          '€2,000 – €5,000',
          '€5,000 – €10,000',
          '€10,000+',
          'Not sure yet',
        ],
        message: 'Message',
        send: 'Send message',
        sending: 'Sending…',
        success: 'Thank you. We will get back to you shortly.',
        selectPlaceholder: 'Select an option',
      },
    },
    footer: {
      tagline:
        'Digital products, websites and business tools for brands ready to grow.',
      navTitle: 'Navigation',
      langTitle: 'Languages',
      locationsTitle: 'Working from',
      locations: 'Spain & Portugal',
      rights: 'All rights reserved.',
    },
  },

  pt: {
    meta: {
      title: 'BWEB Studio: Websites, Apps & Ferramentas Digitais',
      description:
        'A BWEB Studio desenha e constrói websites, apps, dashboards e ferramentas digitais para marcas e empresas que querem crescer. Estúdio boutique de produto digital a trabalhar internacionalmente.',
      lang: 'pt',
    },
    nav: {
      links: [
        { id: 'work', label: 'Projetos' },
        { id: 'services', label: 'Serviços' },
        { id: 'process', label: 'Processo' },
        { id: 'about', label: 'Sobre' },
        { id: 'contact', label: 'Contacto' },
      ],
      cta: 'Começar um projeto',
      langLabel: 'Idioma',
      menuOpen: 'Abrir menu',
      menuClose: 'Fechar menu',
    },
    hero: {
      eyebrow: 'Estúdio boutique de produto digital · Trabalhamos internacionalmente',
      heading:
        'Websites, apps e ferramentas digitais desenhadas para ajudar marcas a crescer.',
      sub: 'A BWEB Studio é um estúdio digital boutique que cria websites elegantes, produtos digitais, dashboards e ferramentas internas para marcas e empresas que querem crescer, trabalhando com equipas na Europa e além.',
      primaryCta: 'Começar um projeto',
      secondaryCta: 'Ver projetos selecionados',
    },
    services: {
      title: 'O que desenhamos e construímos',
      intro:
        'De websites elegantes a produtos digitais complexos, combinamos estratégia, UX/UI e desenvolvimento para criar experiências digitais úteis, bonitas e preparadas para crescer.',
      items: [
        {
          n: '01',
          title: 'Websites & Presença Digital',
          copy: 'Websites elegantes e responsivos para marcas, profissionais e empresas que precisam de uma presença credível, premium e fácil de contactar.',
        },
        {
          n: '02',
          title: 'Produtos Digitais & Apps',
          copy: 'Apps móveis, plataformas e MVPs desenhados desde a experiência do utilizador até à arquitetura técnica.',
        },
        {
          n: '03',
          title: 'Dashboards & Ferramentas Internas',
          copy: 'Dashboards, painéis de administração e ferramentas de negócio que transformam processos manuais em sistemas digitais claros.',
        },
        {
          n: '04',
          title: 'Automação & Sistemas com IA',
          copy: 'Automações práticas e fluxos inteligentes para poupar tempo, organizar operações e apoiar melhores decisões.',
        },
      ],
    },
    work: {
      title: 'Projetos selecionados',
      intro:
        'Uma seleção de produtos, plataformas e experiências digitais criadas ou desenvolvidas pela BWEB Studio.',
      items: [
        {
          id: 'goldenbook-go',
          href: '/work/goldenbook-go',
          featured: true,
          title: 'Goldenbook Go',
          category: 'Plataforma premium de descoberta de viagens',
          description:
            'Um produto digital completo para descoberta curada em Portugal, combinando app móvel, website público, conteúdo editorial, fluxos de recomendação, dashboards administrativos e ferramentas de monetização para negócios.',
          tags: ['App móvel', 'Web', 'Dashboard', 'Portal business', 'Recomendações'],
          cta: 'Ver case study',
        },
        {
          id: 'operia',
          href: '/work/operia',
          title: 'Operia',
          category: 'Dashboard de operações para equipas',
          description:
            'Uma plataforma de operações para equipas, combinando registo horário, horários, ausências, comunicação interna, analytics de desempenho e gestão de permissões num sistema claro.',
          tags: ['Operações', 'Registo horário', 'Horários', 'Analytics', 'Permissões'],
          cta: 'Ver case study',
        },
        {
          id: 'boutique',
          href: '/work/boutique-websites',
          title: 'Websites Boutique',
          category: 'Presença digital para serviços premium',
          description:
            'Websites elegantes e orientados à conversão para marcas boutique, marcas pessoais e serviços premium, combinando direção visual, design responsivo, estrutura de copy e fluxos de contacto claros.',
          tags: ['Website', 'Marca', 'UX/UI', 'Serviços', 'Responsivo'],
          cta: 'Ver case study',
        },
        {
          id: 'editorial',
          href: '/work/creative-editorial',
          title: 'Plataformas Criativas & Editoriais',
          category: 'Experiências digitais para marcas criativas',
          description:
            'Websites visuais, sistemas de portfólio e estruturas de case study para estúdios criativos, designers de produto e marcas editoriais que precisam de uma presença estética forte.',
          tags: ['Design editorial', 'Portfólio', 'Motion', 'Case studies', 'Estrutura de conteúdo'],
          cta: 'Ver case study',
        },
      ],
    },
    process: {
      title: 'Como trabalhamos',
      steps: [
        {
          n: '01',
          title: 'Descoberta',
          copy: 'Entendemos o negócio, o público, os objetivos e as limitações.',
        },
        {
          n: '02',
          title: 'Estratégia & Estrutura',
          copy: 'Definimos o conteúdo, os fluxos de utilizador e o formato digital certo.',
        },
        {
          n: '03',
          title: 'Direção de Design',
          copy: 'Criamos o sistema visual, a direção de interface e a experiência.',
        },
        {
          n: '04',
          title: 'Desenvolvimento',
          copy: 'Construímos o produto, website ou ferramenta com uma base técnica escalável.',
        },
        {
          n: '05',
          title: 'Lançamento & Suporte',
          copy: 'Preparamos o lançamento, refinamos detalhes e apoiamos o crescimento futuro.',
        },
      ],
    },
    pricing: {
      title: 'Pontos de partida',
      intro:
        'Cada projeto é definido de acordo com os seus objetivos, complexidade e prazo. Estes pontos de partida ajudam novos clientes a entender o investimento típico.',
      note: 'O valor final depende do âmbito, conteúdo, integrações, idiomas e prazo.',
      fromLabel: 'A partir de',
      includesLabel: 'Inclui',
      items: [
        {
          title: 'Website Starter',
          price: '€1.200',
          summary: 'Para landing pages ou websites simples com uma presença visual cuidada.',
          includes: 'Design responsivo, estrutura base, CTA de contacto e apoio no lançamento.',
        },
        {
          title: 'Website Business',
          price: '€2.500',
          summary:
            'Para empresas que precisam de um website completo com várias secções, narrativa clara e fluxos de conversão.',
          includes: 'Estrutura UX, direção visual, desenvolvimento responsivo e SEO básico.',
        },
        {
          title: 'Dashboard / Ferramenta Interna',
          price: '€4.500',
          summary:
            'Para negócios que precisam de digitalizar operações, painéis de administração, reporting ou workflows.',
          includes: 'Fluxos UX, design de interface, desenvolvimento, estrutura de dados e deployment.',
        },
        {
          title: 'Produto Digital / App',
          price: '€9.000',
          summary: 'Para MVPs, apps, plataformas ou produtos digitais mais complexos.',
          includes: 'Estrutura de produto, UX/UI, planeamento técnico, integrações e apoio no lançamento.',
        },
      ],
    },
    about: {
      title: 'Um estúdio construído entre design e desenvolvimento',
      copy: 'A BWEB Studio é liderada por Romina e Domingos, uma developer e um designer UX/UI que combinam pensamento de produto, sensibilidade visual e execução técnica. Trabalhamos com marcas, fundadores e empresas que precisam de mais do que um template: experiências digitais elegantes, funcionais e preparadas para evoluir.',
      bullets: [
        'Base entre Espanha e Portugal',
        'Trabalho em inglês, português e espanhol',
        'Design, desenvolvimento e estratégia de produto numa só equipa',
      ],
    },
    contact: {
      title: 'Tem um projeto em mente?',
      copy: 'Conte-nos o que quer construir. Ajudamos a entender o melhor formato digital, o âmbito e os próximos passos.',
      cta: 'Começar um projeto',
      email: 'info@bwebstudio.com',
      form: {
        name: 'Nome',
        email: 'Email',
        company: 'Empresa / Marca',
        projectType: 'Tipo de projeto',
        projectTypeOptions: [
          'Website',
          'Produto digital ou app',
          'Dashboard / ferramenta interna',
          'Automação / IA',
          'Outro',
        ],
        budget: 'Orçamento aproximado',
        budgetOptions: [
          'Até €2.000',
          '€2.000 – €5.000',
          '€5.000 – €10.000',
          '€10.000+',
          'Ainda não sei',
        ],
        message: 'Mensagem',
        send: 'Enviar mensagem',
        sending: 'A enviar…',
        success: 'Obrigado. Entraremos em contacto em breve.',
        selectPlaceholder: 'Selecione uma opção',
      },
    },
    footer: {
      tagline:
        'Produtos digitais, websites e ferramentas de negócio para marcas prontas para crescer.',
      navTitle: 'Navegação',
      langTitle: 'Idiomas',
      locationsTitle: 'Trabalhamos a partir de',
      locations: 'Espanha & Portugal',
      rights: 'Todos os direitos reservados.',
    },
  },
};

export const SECTION_IDS = {
  work: 'work',
  services: 'services',
  process: 'process',
  about: 'about',
  contact: 'contact',
};
