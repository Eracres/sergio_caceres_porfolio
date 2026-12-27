import Container from "@/components/Container";
import type { IconType } from "react-icons";
import {
  SiCss,
  SiDocker,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

type Tech = {
  name: string;
  icon: IconType;
  color: string;
};

type SectionProps = {
  title: string;
  techs: Tech[];
};

const frontend: Tech[] = [
  { name: "HTML", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS", icon: SiCss, color: "#1572B6" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
];

const backend: Tech[] = [
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
];

const database: Tech[] = [
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
];

const tools: Tech[] = [
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
];

function StackSection({ title, techs }: SectionProps) {
  return (
    <section className="mt-14 border-t border-white/10 pt-10">
      <h2 className="text-center text-2xl font-semibold text-white/90">
        {title}
      </h2>

      <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {techs.map((tech) => {
          const Icon = tech.icon;

          return (
            <div
              key={tech.name}
              className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-white/5 p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:bg-white/10"
            >
              <Icon aria-hidden="true" size={56} color={tech.color} />
              <p className="mt-3 text-sm text-white/70">{tech.name}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function StackPage() {
  return (
    <Container>
      <section className="py-10 text-center">
        <h1 className="gradient-text text-5xl font-bold">Mis habilidades</h1>

        <p className="mx-auto mt-4 max-w-2xl text-white/60">
          Tecnologías que utilizo en mis proyectos y con las que sigo creciendo
          como desarrollador web.
        </p>
      </section>

      <StackSection title="Frontend" techs={frontend} />
      <StackSection title="Backend" techs={backend} />
      <StackSection title="Base de datos" techs={database} />
      <StackSection title="Herramientas" techs={tools} />
    </Container>
  );
}
