import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { TemplateRouter } from "./templates/TemplateRouter";
import { AppDetail } from "./templates/AppDetail";
import "./styles/components.css";

export function App() {
  const preview =
    document.documentElement.dataset.standalone === "true"
      ? new URLSearchParams(window.location.search).get("template") ||
        document.documentElement.dataset.previewTemplate
      : new URLSearchParams(window.location.search).get("versao") === "anterior"
        ? "previous"
        : document.documentElement.dataset.previewTemplate;
  const templatePath = window.location.pathname.match(
    /^\/templates(?:\/([^/]+))?\/?$/,
  );
  const appPath = window.location.pathname.match(/^\/apps\/([^/]+)\/?$/);
  if (appPath) return <AppDetail slug={appPath[1]} />;
  if (preview === "portfolio")
    return <TemplateRouter id="estudio" preview={false} />;
  if ((preview && preview !== "previous") || templatePath) {
    return <TemplateRouter id={preview || templatePath?.[1] || "gallery"} />;
  }
  if (preview !== "previous")
    return <TemplateRouter id="estudio" preview={false} />;
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
