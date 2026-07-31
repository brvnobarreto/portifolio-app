import { useEffect, useState } from "react";
import { api } from "./api";
import type { Experience, Profile, Project } from "./types";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Timeline } from "./components/Timeline";
import { Contact } from "./components/Contact";
import { LogoStrip } from "./components/LogoStrip";
import { Footer } from "./components/Footer";
import "./styles/components.css";

interface PortfolioData {
  profile: Profile | null;
  projects: Project[];
  experiences: Experience[];
}

export function App() {
  const [data, setData] = useState<PortfolioData>({
    profile: null,
    projects: [],
    experiences: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    Promise.all([
      api.getProfile(),
      api.getProjects(),
      api.getExperiences(),
    ])
      .then(([profile, projects, experiences]) => {
        if (!active) return;
        setData({ profile, projects, experiences });
      })
      .catch((err: Error) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="app-state">
        <div className="spinner" aria-label="Carregando" />
      </div>
    );
  }

  if (error || !data.profile) {
    return (
      <div className="app-state">
        <div className="app-state__card card">
          <h2>Não foi possível carregar o portfólio</h2>
          <p>{error ?? "Perfil indisponível."}</p>
          <p className="app-state__hint">
            Verifique se a API está no ar em <code>/api/health</code>.
          </p>
        </div>
      </div>
    );
  }

  const { profile, projects, experiences } = data;

  return (
    <>
      <Navbar name={profile.name} email={profile.email} />
      <main>
        <Hero profile={profile} />
        <Projects projects={projects} />
        <Timeline experiences={experiences} />
        <Contact />
        <LogoStrip />
      </main>
      <Footer profile={profile} />
    </>
  );
}
