import React from "react";
import { motion as Motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

import portfolio1 from "@/assets/portfolio1.jpg";
import portfolio2 from "@/assets/portfolio2.jpg";
import portfolio3 from "@/assets/portfolio3.jpg";
import portfolio4 from "@/assets/portfolio4.jpg";
import portfolio5 from "@/assets/portfolio5.png";
import portfolio6 from "@/assets/portfolio6.jpg";

const projects = [
  {
    title: "Project One",
    description: "A modern web app built with React and TailwindCSS.",
    image: portfolio1,
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Project Two",
    description: "Responsive UI with Shadcn components and smooth animations.",
    image: portfolio2,
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Project Three",
    description: "Full-stack app with Node.js backend and REST API.",
    image: portfolio3,
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Project Four",
    description: "Portfolio layout showcasing projects and skills.",
    image: portfolio4,
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Project Five",
    description: "Dashboard with charts and authentication.",
    image: portfolio5,
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Project Six",
    description: "Landing page with high performance and accessibility.",
    image: portfolio6,
    liveUrl: "#",
    codeUrl: "#",
  },
];

function ProjectCard({ project }) {
  const { title, description, image, liveUrl, codeUrl } = project;

  return (
    <Card className="group relative flex h-full flex-col overflow-hidden border border-slate-200/70 bg-white shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg dark:border-slate-800/70 dark:bg-slate-900">
      {/* Image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <img
          src={image}
          alt={`${title} screenshot`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {/* Optional hover overlay with info */}
        <div
          className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/60 via-black/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden
        >
          <h3 className="text-base font-semibold leading-tight text-white">{title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-white/90">{description}</p>
        </div>
      </div>

      {/* Content */}
      <CardContent className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-base font-semibold leading-tight text-slate-900 dark:text-slate-100">{title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{description}</p>

        <div className="mt-4 flex items-center gap-2">
          {liveUrl && (
            <Button
              asChild
              size="sm"
              className="gap-1 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${title} live`}
              >
                <ExternalLink className="size-4" />
                View Live
              </a>
            </Button>
          )}
          {codeUrl && (
            <Button
              asChild
              size="sm"
              variant="outline"
              className="gap-1 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <a
                href={codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${title} code`}
              >
                <Github className="size-4" />
                View Code
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="bg-gray-50 px-4 py-20 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl">
        <Motion.header
          className="mb-10 text-center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
        >
          <h2
            id="projects-title"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            My Projects
          </h2>
          <p className="mt-2 text-muted-foreground">
            Some of my recent work
          </p>
        </Motion.header>

        <ul
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3"
          role="list"
          aria-label="Project list"
        >
          {projects.map((p, i) => (
            <Motion.li
              key={p.title}
              className="list-none"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={p} />
            </Motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
