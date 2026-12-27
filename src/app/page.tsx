import Link from "next/link";
import Container from "@/components/Container";
import Hero from "@/components/Hero";
import FeaturedStack from "@/components/FeaturedStack";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

const workingPrinciples = [
  {
    number: "01",
    title: "Arquitectura",
    description:
      "Separación clara de datos, componentes y páginas. Código fácil de escalar.",
  },
  {
    number: "02",
    title: "UI/UX",
    description:
      "Interfaces limpias, responsive y centradas en la experiencia de usuario.",
  },
  {
    number: "03",
    title: "Calidad",
    description:
      "Tipado con TypeScript, componentes reutilizables y commits claros.",
  },
];

export default function HomePage() {
  const featured = projects.filter((project) => project.featured).slice(0, 2);

  return (
    <Container>
      <Hero />

      <FeaturedStack />

      <section className="mt-14 border-t border-white/10 pt-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="gradient-text text-3xl font-bold">
            Proyectos destacados
          </h2>
          <Link
            href="/projects"
            className="shrink-0 text-sm text-white/60 transition hover:text-white"
          >
            Ver todos →
          </Link>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="mt-14 border-t border-white/10 pt-10">
        <h2 className="gradient-text text-3xl font-bold">Cómo trabajo</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {workingPrinciples.map((principle) => (
            <article
              key={principle.number}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-purple-500/35"
            >
              <p className="text-sm font-semibold tracking-[0.2em] text-purple-300">
                {principle.number}
              </p>
              <h3 className="mt-4 font-medium">{principle.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/60">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 overflow-hidden rounded-3xl border border-purple-500/25 bg-purple-500/10 p-8 text-center sm:p-10">
        <h2 className="text-3xl font-bold">¿Hablamos de tu próximo proyecto?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-white/65">
          Busco mi primera oportunidad como desarrollador junior y también estoy
          abierto a colaborar en proyectos donde pueda aportar y seguir creciendo.
        </p>
        <Link
          href="/contact"
          className="gradient-button mt-7 inline-flex rounded-lg px-6 py-3 text-sm font-medium"
        >
          Ir a contacto
        </Link>
      </section>
    </Container>
  );
}
