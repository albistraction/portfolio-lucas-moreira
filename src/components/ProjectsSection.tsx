import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Layers, Globe, Server, Terminal } from "lucide-react";

const projects = [
  {
    icon: Globe,
    title: "Aplicações Web",
    description: "Sites e aplicações web responsivos com React e Vite.js",
    tags: ["React", "Vite.js", "Tailwind"],
  },
  {
    icon: Server,
    title: "Back-end APIs",
    description: "APIs robustas e escaláveis com Node.js e bancos de dados",
    tags: ["Node.js", "REST API", "PostgreSQL"],
  },
  {
    icon: Layers,
    title: "Full-Stack",
    description: "Soluções completas do front-end ao back-end",
    tags: ["Full-Stack", "TypeScript", "Deploy"],
  },
  {
    icon: Terminal,
    title: "Automação",
    description: "Scripts e ferramentas de automação para fluxos de trabalho",
    tags: ["Scripts", "CLI", "Automação"],
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="px-6 py-24" ref={ref}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="font-serif-display text-3xl font-bold text-foreground sm:text-4xl"
            >
              Projetos em Destaque
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-2 text-sm text-muted-foreground"
            >
              Destaques do meu trabalho em Desenvolvimento de Software
            </motion.p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-muted-foreground/30"
            >
              <project.icon className="mb-4 h-8 w-8 text-muted-foreground transition-colors group-hover:text-foreground" />
              <h3 className="font-serif-display text-lg font-semibold text-foreground">
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
