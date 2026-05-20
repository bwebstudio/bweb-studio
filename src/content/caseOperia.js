// Real Operia screenshots.
export const OPERIA_IMAGES = {
  analytics: '/images/operia/operia-analytics.png',   // desktop analytics
  dashboard: '/images/operia/operia-dashboard.png',   // desktop employee home
  mobile:    '/images/operia/operia-mobile.png',      // mobile analytics
  roles:     '/images/operia/operia-roles.png',       // mobile team / roles
};

export const caseOperia = {
  en: {
    slug: 'operia',
    backToHome: '← Back',
    hero: {
      eyebrow: 'Case study',
      title: 'Operia',
      kicker: 'Employee operations dashboard for teams and growing businesses.',
      copy: 'A custom internal platform built by BWEB Studio that brings together time tracking, schedules, absences, team communication, performance analytics and role management — in one clear system.',
    },
    heroImage: {
      src: OPERIA_IMAGES.dashboard,
      alt: 'Operia — employee operations dashboard',
    },
    context: {
      title: 'The context',
      blocks: [
        {
          label: 'The challenge',
          copy: 'Growing teams across multiple locations end up coordinating schedules, absences and performance in spreadsheets, chat threads and paper. Information is everywhere — and nowhere.',
        },
        {
          label: 'The approach',
          copy: 'Operia replaces those fragmented tools with one structured digital workflow. It is designed to make daily operations clear for managers, fast for employees and reliable for the business.',
        },
      ],
    },
    features: [
      {
        id: 'analytics',
        eyebrow: 'Performance analytics',
        title: 'Numbers that stay close to the people behind them.',
        copy: 'Operia surfaces delays, absences, extra hours and team performance across stores or locations. Every metric is tied to a manager and a context — so the data leads to a conversation, not to a spreadsheet.',
        image: { src: OPERIA_IMAGES.analytics, alt: 'Operia — performance analytics dashboard' },
      },
      {
        id: 'mobile',
        eyebrow: 'Mobile experience',
        title: 'Operations that work where the team works.',
        copy: 'Employees and managers handle shifts, absences, team permissions and day-to-day operations from anywhere — with the same clarity as the desktop dashboard. The mobile experience is treated as a first-class product, not a fallback.',
        images: [
          { src: OPERIA_IMAGES.mobile, alt: 'Operia — mobile performance' },
          { src: OPERIA_IMAGES.roles, alt: 'Operia — team roles and permissions' },
        ],
      },
    ],
    outcomes: {
      title: 'What Operia delivers',
      items: [
        'A single source of truth for daily operations',
        'Role-based views for managers, employees and admins',
        'Real-time visibility across locations and teams',
      ],
    },
    finalCta: {
      title: 'Have an internal product like this in mind?',
      copy: 'Let’s talk about what you want to build.',
      button: 'Start a project',
    },
  },

  pt: {
    slug: 'operia',
    backToHome: '← Voltar',
    hero: {
      eyebrow: 'Case study',
      title: 'Operia',
      kicker: 'Dashboard de operações para equipas e empresas em crescimento.',
      copy: 'Uma plataforma interna custom criada pela BWEB Studio que reúne registo horário, horários, ausências, comunicação interna, analytics de desempenho e gestão de permissões — num só sistema claro.',
    },
    heroImage: {
      src: OPERIA_IMAGES.dashboard,
      alt: 'Operia — dashboard de operações para equipas',
    },
    context: {
      title: 'O contexto',
      blocks: [
        {
          label: 'O desafio',
          copy: 'Equipas em crescimento, espalhadas por várias lojas e locais, acabam a coordenar horários, ausências e desempenho entre folhas de cálculo, conversas de chat e papel. A informação está em todo o lado — e em lado nenhum.',
        },
        {
          label: 'A abordagem',
          copy: 'A Operia substitui essas ferramentas dispersas por um fluxo digital estruturado. Foi desenhada para tornar as operações diárias claras para gestores, rápidas para colaboradores e fiáveis para o negócio.',
        },
      ],
    },
    features: [
      {
        id: 'analytics',
        eyebrow: 'Analytics de desempenho',
        title: 'Números próximos das pessoas por trás deles.',
        copy: 'A Operia evidencia atrasos, ausências, horas extra e desempenho por equipa, loja ou localização. Cada métrica está ligada a um gestor e a um contexto — para que os dados levem a uma conversa, não a uma folha de cálculo.',
        image: { src: OPERIA_IMAGES.analytics, alt: 'Operia — dashboard de analytics de desempenho' },
      },
      {
        id: 'mobile',
        eyebrow: 'Experiência mobile',
        title: 'Operações que funcionam onde a equipa trabalha.',
        copy: 'Colaboradores e gestores tratam de turnos, ausências, permissões e operações diárias a partir de qualquer lugar — com a mesma clareza do dashboard desktop. A experiência mobile é tratada como produto principal, não como fallback.',
        images: [
          { src: OPERIA_IMAGES.mobile, alt: 'Operia — desempenho em mobile' },
          { src: OPERIA_IMAGES.roles, alt: 'Operia — equipa e permissões em mobile' },
        ],
      },
    ],
    outcomes: {
      title: 'O que a Operia entrega',
      items: [
        'Uma fonte única de verdade para as operações diárias',
        'Vistas por perfil para gestores, colaboradores e admins',
        'Visibilidade em tempo real entre equipas e localizações',
      ],
    },
    finalCta: {
      title: 'Tem um produto interno como este em mente?',
      copy: 'Vamos conversar sobre o que quer construir.',
      button: 'Começar um projeto',
    },
  },
};
