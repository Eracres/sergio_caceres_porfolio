"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/types/project";

type Props = {
  project: Project;
};

export default function ProjectCard({ project }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className="h-full"
    >
      <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:shadow-[0_0_30px_rgba(168,85,247,0.18)]">
        <Link
          href={`/projects/${project.slug}`}
          className="relative block aspect-[16/10] overflow-hidden"
          aria-label={`Ver detalles de ${project.title}`}
        >
          <Image
            src={project.image}
            alt={`Imagen del proyecto ${project.title}`}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80" />
        </Link>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-2xl font-semibold text-white transition group-hover:text-purple-300">
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </h2>

            {project.featured ? (
              <span className="shrink-0 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
                Destacado
              </span>
            ) : null}
          </div>

          <p className="mt-3 text-white/60">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-white/70"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
            <Link
              href={`/projects/${project.slug}`}
              className="text-sm text-purple-400 transition hover:text-purple-300"
            >
              Ver detalles →
            </Link>

            <div className="flex gap-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/10 bg-black/20 px-3 py-1.5 text-xs text-white/70 transition hover:border-purple-500/40 hover:text-white"
              >
                GitHub
              </a>
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="gradient-button rounded-lg px-3 py-1.5 text-xs font-medium"
                >
                  Demo
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
