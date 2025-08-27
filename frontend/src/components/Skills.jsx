import React from "react";
import { motion as Motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Code2, Atom, Server, Wind, GitBranch, Brain } from "lucide-react";

// Skills section displaying technologies with icons and optional proficiency bars.
// - Uses Shadcn Card + TailwindCSS
// - Responsive grid, hover effects, accessible progressbars

const skills = [
  { name: "JavaScript", icon: Code2, level: 85 },
  { name: "React", icon: Atom, level: 80 },
  { name: "Node.js", icon: Server, level: 75 },
  { name: "TailwindCSS", icon: Wind, level: 80 },
  { name: "Python", icon: Brain, level: 70 },
  { name: "Git", icon: GitBranch, level: 85 },
];

function Progress({ value, label }) {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(value) ? value : 0));
  return (
    <div className="mt-3" aria-label={`${label} proficiency`}>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted/60">
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
          style={{ width: `${clamped}%` }}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={clamped}
          aria-label={`${label} proficiency ${clamped}%`}
        />
      </div>
      <span className="sr-only">{clamped}%</span>
    </div>
  );
}

export default function Skills() {
  return (
  <section id="skills" aria-labelledby="skills-title" className="px-4 py-20 bg-slate-100 dark:bg-slate-900/40">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 text-center md:text-left">
          <h2 id="skills-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
            My Skills
          </h2>
          <p className="mt-2 text-muted-foreground">Technologies I work with</p>
        </header>

        <ul
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
          role="list"
          aria-label="Skill list"
        >
          {skills.map((skill, i) => {
            const IconComp = skill.icon;
            const { name, level } = skill;
            return (
            <Motion.li
              key={name}
              className="list-none"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Card
                className="group h-full cursor-default select-none border border-border/70 bg-card/70 px-4 py-4 transition-all duration-200 hover:scale-[1.02] hover:shadow-sm"
                aria-label={name}
              >
                <CardContent className="p-0">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <IconComp className="size-5" aria-hidden />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold">{name}</h3>
                      <p className="text-xs text-muted-foreground">Proficiency</p>
                    </div>
                  </div>
                  <Progress value={level} label={name} />
                </CardContent>
              </Card>
            </Motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
