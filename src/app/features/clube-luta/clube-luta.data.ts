export type ClubeLutaSpeaker = {
  name: string;
  role: string;
  bio: string[];
  linkedin?: string;
};

export type ClubeLutaVideo = {
  /** Identificador fixo: nunca mude depois de publicar (liga o fórum e o "assistido" ao vídeo). */
  id: string;
  title: string;
  description: string;
  date: string; // ex.: '2026-03-12'
  url: string;
  tags?: string[];
  speaker?: ClubeLutaSpeaker;
};

/**
 * Roadmap dos encontros do Clube da Luta, do mais antigo para o mais recente.
 * Aceita links do YouTube (watch, youtu.be, live) ou arquivos .mp4 em /public/clube.
 */
export const CLUBE_LUTA_VIDEOS: readonly ClubeLutaVideo[] = [
  {
    id: 'apresentacao',
    title: 'Apresentação do Clube da Luta',
    description: 'Em menos de 1 minuto: por que o Clube da Luta existe, o que ele é e como funciona (WhatsApp, Discord, check-in diário, sala de estudos e reunião aos sábados às 10h).',
    date: '2026-12-10',
    url: '/clube/apresentacao.mp4',
    tags: ['apresentação'],
  },
  {
    id: 'como-aprender-a-aprender',
    title: 'Como aprender a aprender',
    description: 'Como estudar de forma eficiente e transformar o que você aprende em evolução de carreira.',
    date: '2026-12-10',
    url: 'https://youtu.be/b4M2S_-iwnA',
    tags: ['estudo', 'carreira'],
    speaker: {
      name: 'Carlos França',
      role: 'Lead Software Engineer no Nubank (App Observability)',
      bio: [
        'Combina desenvolvimento de software, arquitetura e liderança técnica, com experiência em pesquisa, empreendedorismo, consultoria e empresas de diferentes portes.',
        'Começou como pesquisador em Itaipu e já trabalhou com sistemas legados, fundou uma startup de prevenção de acidentes de trânsito e criou uma consultoria que entregou mais de 50 projetos. Também participou de projetos internacionais e liderou times em startups e grandes empresas de tecnologia.',
        'No Nubank, liderou o time do framework de Server-Driven UI e contribuiu com a modularização do aplicativo, a adoção do Design System e o acompanhamento de performance e estabilidade. Automatizou a migração de uma biblioteca em mais de 200 microsserviços.',
        'Gosta de entender problemas, discutir alternativas e transformar decisões técnicas em soluções que façam sentido para o produto e para quem vai mantê-las. Compartilha experiências sobre engenharia de software, liderança técnica e carreira.',
      ],
      linkedin: 'https://www.linkedin.com/in/chfranca/',
    },
  },
  {
    id: 'como-usar-bots-para-conseguir-vagas',
    title: 'Como usar bots para conseguir vagas',
    description: 'Como automatizar a busca por vagas com bots e chegar primeiro nas oportunidades.',
    date: '2026-12-10',
    url: 'https://youtu.be/QRDLeqhLo0U',
    tags: ['vagas', 'automação'],
    speaker: {
      name: 'Célio',
      role: 'Estagiário de Engenharia de Software no Nubank (AI Core) · UNICAMP',
      bio: [
        'Estudante de Sistemas de Informação na UNICAMP, com formatura prevista para dezembro de 2027.',
        'No Nubank, trabalha full stack em sistemas de GenAI usados em cinco países. Construiu a maior parte de um novo serviço de datasets versionados e com controle de acesso para avaliação de modelos, publicou uma funcionalidade que mede a precisão de revisores com testes cegos e reduziu em cerca de 60% o custo de input de um fluxo de rotulagem com LLM em produção, reestruturando os prompts para caching.',
        'Antes, na ioasys, foi um dos principais desenvolvedores do app nativo para iOS do Inhotim, integrando as APIs de ingressos da Sympla e corrigindo bugs de sincronização.',
        'Tecnologias recentes: Clojure, TypeScript, React, Python, Swift, SwiftUI, SQL, Databricks, REST APIs e Git.',
      ],
      linkedin: 'https://www.linkedin.com/in/devcelio/',
    },
  },
  {
    id: 'como-devs-estao-trabalhando-com-ia',
    title: '[CASE] Como devs estão trabalhando com IA',
    description: 'David compartilha, na prática, como devs estão usando IA no dia a dia de trabalho.',
    date: '2026-12-15',
    url: 'https://youtu.be/uRlZ1S_1EKo',
    tags: ['ia', 'produtividade'],
  },
  {
    id: 'trajetoria-dev-meli',
    title: '[CASE] Trajetória de um dev do Meli',
    description: 'Matheus conta sua trajetória como dev no Meli (Mercado Livre), dos desafios do dia a dia aos aprendizados de carreira.',
    date: '2026-12-17',
    url: 'https://youtu.be/uMX8gB0M0VI',
    tags: ['carreira', 'trajetória'],
  },
];
