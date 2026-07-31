import type { Profile } from "../types";

export function Footer({ profile }: { profile: Profile }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          © {year} {profile.name}. Feito com Node, Express, MySQL e React.
        </p>
        <div className="footer__links">
          {profile.githubUrl && (
            <a href={profile.githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}
          {profile.linkedinUrl && (
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
          <a href="#top">Voltar ao topo</a>
        </div>
      </div>
    </footer>
  );
}
