export const templateCatalog = [
  {
    id: "indice",
    number: "01",
    name: "Índice",
    subtitle: "Pessoal. Direto. Essencial.",
    description:
      "Uma coluna compacta, texto bem cuidado e projetos que aparecem cedo. Um portfólio que parece uma conversa.",
    characteristics: [
      "Página compacta",
      "Tipografia discreta",
      "Foco no conteúdo",
    ],
    references: [{ name: "Paco Coursey", url: "https://paco.me/" }],
  },
  {
    id: "contraste",
    number: "02",
    name: "Contraste",
    subtitle: "Clareza para quem recruta.",
    description:
      "Identidade fixa à esquerda, conteúdo à direita e uma paleta escura. Projetos, habilidades e trajetória fáceis de percorrer.",
    characteristics: [
      "Navegação lateral",
      "Tema escuro",
      "Perfil sempre visível",
    ],
    references: [
      { name: "Brittany Chiang", url: "https://brittanychiang.com/" },
    ],
  },
  {
    id: "estudio",
    number: "03",
    name: "Estúdio",
    subtitle: "Uma presença mais autoral.",
    description:
      "Tipografia serifada em grande escala, retrato em destaque e uma composição de projetos mais visual e expressiva.",
    characteristics: [
      "Serifada expressiva",
      "Composição ampla",
      "Imagens protagonistas",
    ],
    references: [
      { name: "Dennis Snellenberg", url: "https://www.dennissnellenberg.com/" },
      { name: "Rauno Freiberg", url: "https://rauno.me/" },
    ],
  },
] as const;
export type TemplateId = (typeof templateCatalog)[number]["id"];
const previews: Record<TemplateId, string> = {
  indice: "/templates/previews/indice.jpg",
  contraste: "/templates/previews/contraste.jpg",
  estudio: "/templates/previews/estudio.jpg",
};
export function templatePreview(id: TemplateId) {
  return previews[id];
}
export function templateHref(id?: TemplateId) {
  return document.documentElement.dataset.standalone === "true"
    ? id
      ? `?template=${id}`
      : "?template=gallery"
    : id
      ? `/templates/${id}`
      : "/templates";
}
