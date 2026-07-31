import { pool, waitForDatabase } from "./pool";
import { migrate } from "./migrate";

/**
 * Populates the database with initial portfolio content. Skips seeding when
 * data already exists so it is safe to run repeatedly.
 */
async function seed(): Promise<void> {
  await waitForDatabase();
  await migrate();

  const conn = await pool.getConnection();
  try {
    const [rows] = await conn.query<any[]>("SELECT COUNT(*) AS count FROM profile");
    if (rows[0].count > 0) {
      console.log("Seed skipped: data already present.");
      return;
    }

    await conn.query(
      `INSERT INTO profile (name, headline, bio, location, email, github_url, linkedin_url)
       VALUES (:name, :headline, :bio, :location, :email, :github, :linkedin)`,
      {
        name: "Bruno Barreto",
        headline: "Desenvolvedor Full Stack",
        bio:
          "Desenvolvedor apaixonado por construir produtos web robustos e bem arquitetados. " +
          "Trabalho com Node.js, TypeScript, React e bancos relacionais, sempre buscando código limpo e escalável.",
        location: "Brasil",
        email: "brunodesousa10@gmail.com",
        github: "https://github.com/brvnobarreto",
        linkedin: "https://www.linkedin.com/in/bruno-sousa-barreto",
      }
    );

    const skills: [string, string, number, number][] = [
      ["TypeScript", "language", 5, 1],
      ["JavaScript", "language", 5, 2],
      ["Node.js", "backend", 5, 3],
      ["Express", "backend", 5, 4],
      ["React", "frontend", 4, 5],
      ["MySQL", "database", 4, 6],
      ["PostgreSQL", "database", 4, 7],
      ["MongoDB", "database", 4, 8],
      ["Docker", "devops", 4, 9],
      ["Tailwind CSS", "frontend", 4, 10],
      ["React Native", "frontend", 4, 11],
      ["Git", "tools", 5, 12],
      ["REST APIs", "backend", 5, 13],
    ];
    for (const [name, category, level, order] of skills) {
      await conn.query(
        `INSERT INTO skills (name, category, level, sort_order)
         VALUES (:name, :category, :level, :order)`,
        { name, category, level, order }
      );
    }

    const projects = [
      {
        title: "FleetCtrl",
        slug: "fleetctrl",
        description:
          "Sistema completo de gestão de frota de veículos com sincronização em tempo real: cadastro de veículos, controle de combustível, diário de bordo e histórico de manutenção. App Android nativo em Kotlin + Jetpack Compose, com backend Firebase Firestore.",
        tech: ["Kotlin", "Jetpack Compose", "Firebase"],
        repo: "https://github.com/brvnobarreto/FleetCtrl",
        live: null,
        featured: true,
        order: 1,
      },
      {
        title: "Activity Log Controller",
        slug: "activity-log-controller",
        description:
          "Sistema web para controle e gestão das atividades dos funcionários do DSG da UNIFOR, construído com TypeScript de ponta a ponta.",
        tech: ["TypeScript", "React", "Node.js"],
        repo: "https://github.com/brvnobarreto/activity-log-controller",
        live: null,
        featured: true,
        order: 2,
      },
      {
        title: "Acessibilidade Urbana",
        slug: "acessibilidade-urbana",
        description:
          "Aplicação para mapear e avaliar a acessibilidade de espaços urbanos, com banco PostgreSQL e ambiente containerizado com Docker.",
        tech: ["JavaScript", "React Native", "PostgreSQL", "Docker"],
        repo: "https://github.com/brvnobarreto/AcessibilidadeUrbana",
        live: null,
        featured: true,
        order: 3,
      },
      {
        title: "Inteligência Artificial Computacional",
        slug: "intel-artif-comp",
        description:
          "Repositório de algoritmos de IA desenvolvidos ao longo da disciplina de Inteligência Artificial Computacional: busca, otimização e aprendizado de máquina implementados em Python.",
        tech: ["Python"],
        repo: "https://github.com/brvnobarreto/intel-artif-comp",
        live: null,
        featured: false,
        order: 4,
      },
      {
        title: "Gestão à Vista",
        slug: "gestao-a-vista",
        description:
          "Dashboard operacional em tempo real com mapa interativo (Leaflet), monitoramento de clima e risco de raios, login com Google OAuth e integração com planilhas. Front React/Vite consumindo um BFF em Express, entregue via Docker e Caddy.",
        tech: ["React", "Vite", "Leaflet", "Express", "Tailwind CSS"],
        repo: null,
        live: null,
        featured: false,
        order: 5,
      },
      {
        title: "ObraWiki",
        slug: "obrawiki",
        description:
          "Hub e wiki de acompanhamento de obras industriais: documentos, engenharia, montagem, descarga, timelines e gráficos operacionais. Aplicação desktop/web em React + Electron com backend Express/MongoDB, em produção no Render com MongoDB Atlas.",
        tech: ["React", "Electron", "Express", "MongoDB", "Recharts"],
        repo: null,
        live: null,
        featured: false,
        order: 6,
      },
    ];
    for (const p of projects) {
      await conn.query(
        `INSERT INTO projects (title, slug, description, tech_stack, repo_url, live_url, featured, sort_order)
         VALUES (:title, :slug, :description, :tech, :repo, :live, :featured, :order)`,
        {
          title: p.title,
          slug: p.slug,
          description: p.description,
          tech: JSON.stringify(p.tech),
          repo: p.repo,
          live: p.live,
          featured: p.featured,
          order: p.order,
        }
      );
    }

    const experiences = [
      {
        role: "Desenvolvedor Full Stack",
        company: "Freelance / Projetos próprios",
        description:
          "Desenvolvimento de aplicações web e mobile de ponta a ponta, do design da API ao deploy em containers.",
        start: "2022-01-01",
        end: null,
        current: true,
        order: 1,
      },
      {
        role: "Desenvolvedor Backend",
        company: "Projetos acadêmicos e de pesquisa",
        description: "Construção de APIs REST e integração com bancos relacionais e NoSQL.",
        start: "2020-01-01",
        end: "2021-12-31",
        current: false,
        order: 2,
      },
    ];
    for (const e of experiences) {
      await conn.query(
        `INSERT INTO experiences (role, company, description, start_date, end_date, is_current, sort_order)
         VALUES (:role, :company, :description, :start, :end, :current, :order)`,
        e
      );
    }

    console.log("Seed complete.");
  } finally {
    conn.release();
  }
}

seed()
  .then(() => pool.end())
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
