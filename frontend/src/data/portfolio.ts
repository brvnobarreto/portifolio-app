// Edite aqui sua apresentação, projetos e links.
// Conteúdo baseado no currículo de julho/2026, sem datas profissionais presumidas.
export const profile = {
  name: "Bruno Barreto",
  role: "Desenvolvedor full stack",
  email: "brunodesousa10@gmail.com",
  github: "https://github.com/brvnobarreto",
  linkedin: "https://www.linkedin.com/in/bruno-sousa-barreto",
  portrait: "/portrait.jpg",
  resume: "/curriculo-bruno-barreto.pdf",
  intro:
    "Estudante de Engenharia da Computação na UNIFOR. Transformo problemas do dia a dia em aplicações web e desktop, conectando interfaces em React a APIs em Node.js.",
  about: [
    "Sou Bruno de Sousa Barreto, estudante de Engenharia da Computação na Universidade de Fortaleza. Meu foco é desenvolvimento full stack, da interface que as pessoas usam aos dados que fazem tudo funcionar.",
    "Nos meus projetos, trabalho com React, TypeScript, Node.js e bancos relacionais e não relacionais. Tenho experiência prática com painéis de indicadores, documentação de obras e ferramentas de gestão de atividades.",
    "Busco oportunidades em desenvolvimento web para continuar aprendendo, colaborar com outras pessoas e construir soluções úteis. Este espaço reúne um pouco desse caminho.",
  ],
};
export interface PortfolioProject {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  highlights: string[];
  role: string;
  challenge: string;
  solution: string;
  screenshots: { src: string; label: string; alt: string }[];
  repository?: string;
  tone: "green" | "orange" | "purple";
}
export const projects: PortfolioProject[] = [
  {
    id: "gestao",
    number: "01",
    name: "Gestão à Vista",
    category: "PAINÉIS & INDICADORES",
    tone: "green",
    role: "Frontend, API REST e persistência de dados",
    challenge:
      "Reunir indicadores e informações de acompanhamento em uma visão fácil de consultar.",
    solution:
      "Um painel integrado a uma API própria, com indicadores, atualização de dados e visualização interativa.",
    screenshots: [
      {
        src: "/projects/gestao-demo-1.jpg",
        label: "Painel de progresso",
        alt: "Gestão à Vista: painel de obras civis, fundações e plataformas com indicadores demonstrativos.",
      },
      {
        src: "/projects/gestao-demo-2.jpg",
        label: "Indicadores de conexão",
        alt: "Gestão à Vista: acompanhamento de subestação, conexão e linhas de transmissão com dados demonstrativos.",
      },
    ],
    description:
      "Informação que vira decisão. Um sistema full stack para acompanhar indicadores, com painel administrativo e mapa interativo.",
    stack: ["React", "Vite", "Node.js", "Express", "MySQL"],
    highlights: [
      "Gestão e visualização de indicadores em uma aplicação web full stack.",
      "API REST com Node.js e Express, persistência em MySQL e endpoints para atualizar os dados em tempo real.",
      "Deploy e manutenção da aplicação em produção no Render.",
    ],
  },
  {
    id: "obrawiki",
    number: "02",
    name: "ObraWiki",
    category: "WEB & DESKTOP",
    tone: "orange",
    role: "Aplicação web e desktop, backend e integração",
    challenge:
      "Organizar a documentação de obras e facilitar o acesso às informações da equipe.",
    solution:
      "Um espaço web e desktop que reúne documentos, edição de conteúdo e ferramentas de organização, conectado a uma API própria.",
    screenshots: [
      {
        src: "/projects/obrawiki-demo-1.jpg",
        label: "Editor de documentos",
        alt: "ObraWiki: lista de documentos e editor de informações úteis, com um plano de obra fictício aberto.",
      },
      {
        src: "/projects/obrawiki-demo-2.jpg",
        label: "Quadro de atividades",
        alt: "ObraWiki: quadro de atividades com colunas A fazer, Em andamento e Concluído, preenchidas com exemplos.",
      },
    ],
    description:
      "Cada obra, uma fonte de conhecimento. Documentação e controle de informações em uma aplicação que vai do navegador ao desktop.",
    stack: ["React", "Electron", "Express", "MongoDB", "Mongoose"],
    highlights: [
      "Aplicação web e desktop com Electron para documentação e controle de informações de obras.",
      "Backend próprio em Express com modelagem de dados em Mongoose e MongoDB.",
      "Integração do frontend React com a API, com deploy no Render e MongoDB Atlas.",
    ],
  },
  {
    id: "alc",
    number: "03",
    name: "Activity Log Controller",
    category: "GESTÃO DE ATIVIDADES · UNIFOR",
    tone: "purple",
    role: "Interface, autenticação e integração com a API",
    challenge:
      "Centralizar os registros de atividades do DSG e facilitar seu acompanhamento pelos responsáveis.",
    solution:
      "Um sistema com dashboard, histórico de atividades, mapas e relatórios, apoiado por autenticação e backend próprio.",
    screenshots: [
      {
        src: "/projects/alc-demo-1.jpg",
        label: "Dashboard operacional",
        alt: "ALC: dashboard com indicadores de desempenho e gráficos de produtividade e carga de trabalho, com dados fictícios.",
      },
      {
        src: "/projects/alc-demo-2.jpg",
        label: "Registro de atividades",
        alt: "ALC: lista de atividades agrupadas por dia com local, descrição, nível e status demonstrativos.",
      },
    ],
    description:
      "Organização para o trabalho acontecer. Controle das atividades dos funcionários do DSG da Universidade de Fortaleza.",
    stack: ["TypeScript", "React", "Tailwind CSS", "Node.js", "Firebase"],
    repository: "https://github.com/brvnobarreto/activity-log-controller",
    highlights: [
      "Frontend em React 19 e TypeScript, com Tailwind CSS e componentes Radix UI.",
      "Mapas interativos com Leaflet e geração de relatórios em PDF e Excel.",
      "Backend Express com autenticação JWT, Firebase Admin e documentação da API com Swagger.",
    ],
  },
];

export interface PortfolioApp {
  id: string;
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  detail: string;
  stack: string[];
  accent: "blue" | "green";
  status: string;
  features: string[];
}

export const apps: PortfolioApp[] = [
  {
    id: "pagamentos",
    slug: "pagamentos",
    name: "Pagamentos",
    eyebrow: "ORGANIZAÇÃO FINANCEIRA",
    description:
      "Organiza contas, boletos e vencimentos para deixar o mês sob controle.",
    detail:
      "Centraliza compromissos financeiros, ajuda a acompanhar pagamentos e reúne lembretes em uma experiência mobile prática.",
    stack: ["React Native", "Expo", "TypeScript", "Supabase"],
    accent: "blue",
    status: "Aplicativo em evolução",
    features: [
      "Organização de contas e boletos",
      "Acompanhamento de vencimentos",
      "Lembretes para manter o mês sob controle",
    ],
  },
  {
    id: "plant-app",
    slug: "brotaqui",
    name: "Brotaqui",
    eyebrow: "CUIDADO COM PLANTAS",
    description:
      "Ajuda a identificar plantas e manter uma rotina de cuidados para cada espécie.",
    detail:
      "Reúne jardim, agenda de rega e adubação, histórico de cuidados e identificação de espécies guiada por inteligência artificial.",
    stack: ["React Native", "Expo", "TypeScript", "Supabase", "OpenAI"],
    accent: "green",
    status: "Aplicativo em evolução",
    features: [
      "Jardim pessoal com histórico de cuidados",
      "Agenda de rega e adubação",
      "Identificação de espécies por foto",
    ],
  },
];

export const skillGroups = [
  {
    title: "Interface",
    items: [
      "React",
      "TypeScript",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "Electron",
    ],
  },
  {
    title: "Servidor & dados",
    items: ["Node.js", "Express", "MySQL", "MongoDB", "Firebase"],
  },
  {
    title: "Na caixa de ferramentas",
    items: ["Git & GitHub", "Docker", "Swagger", "Python", "Kotlin"],
  },
];
