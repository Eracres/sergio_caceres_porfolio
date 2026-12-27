import Container from "@/components/Container";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10">
      <Container>
        <div className="flex flex-col gap-4 py-8 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Sergio Cáceres</p>

          <nav className="flex flex-wrap gap-5" aria-label="Enlaces de contacto">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${site.email}`}
              className="transition hover:text-white"
            >
              Email
            </a>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
