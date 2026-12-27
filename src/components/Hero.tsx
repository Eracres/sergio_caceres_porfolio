import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const badges = ["React", "Next.js", "TypeScript", "JavaScript", "Git/GitHub"];

export default function Hero() {
  return (
    <section className="py-14 sm:py-20">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_260px]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-sm font-medium text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            Disponible para oportunidades junior
          </p>

          <h1 className="mt-5 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Sergio Cáceres
            <span className="gradient-text block">Desarrollador Web</span>
            <span className="gradient-text block">Junior</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Desarrollo aplicaciones web con foco en frontend, componentes
            reutilizables y código bien estructurado. Estoy construyendo
            proyectos reales para demostrar mi trabajo y encontrar mi primera
            oportunidad en el sector.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="gradient-button rounded-lg px-6 py-3 text-sm font-medium"
            >
              Ver proyectos
            </Link>

            <a
              href={site.cvPath}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/15 px-6 py-3 text-sm font-medium text-white/90 transition hover:bg-white/10"
            >
              Descargar CV
            </a>

            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/15 px-6 py-3 text-sm font-medium text-white/90 transition hover:bg-white/10"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative h-64 w-56 overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_0_50px_rgba(168,85,247,0.22)] sm:h-72 sm:w-64">
            <Image
              src="/Foto_Prueba.webp"
              alt="Sergio Cáceres"
              fill
              sizes="(max-width: 768px) 224px, 256px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
