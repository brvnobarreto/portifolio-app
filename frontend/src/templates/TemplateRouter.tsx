import { useState } from "react";
import type { PortfolioProject } from "../data/portfolio";
import { IndexTemplate } from "./IndexTemplate";
import { ContrastTemplate } from "./ContrastTemplate";
import { StudioTemplate } from "./StudioTemplate";
import { TemplateGallery } from "./TemplateGallery";
import { CaseDialog, PreviewBar } from "./shared";
import "./templates.css";
import "./studio-origin.css";

export function TemplateRouter({
  id,
  preview = true,
}: {
  id: string;
  preview?: boolean;
}) {
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  if (id !== "indice" && id !== "contraste" && id !== "estudio")
    return <TemplateGallery />;
  return (
    <div className={`concept-page concept-page--${id}`}>
      <a className="skip-link" href="#template-main">
        Pular para o conteúdo
      </a>
      {preview && <PreviewBar current={id} />}
      {id === "indice" ? (
        <IndexTemplate onOpen={setSelected} />
      ) : id === "contraste" ? (
        <ContrastTemplate onOpen={setSelected} />
      ) : (
        <StudioTemplate onOpen={setSelected} />
      )}
      <CaseDialog project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
