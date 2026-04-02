import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Front-End",
    skills: ["React", "Vite.js", "Tailwind CSS", "TypeScript"],
  },
  {
    title: "Back-End",
    skills: ["Node.js", "REST APIs", "PostgreSQL", "Express"],
  },
  {
    title: "Ferramentas",
    skills: ["Git", "Docker", "VS Code", "Linux"],
  },
  {
    title: "Outros",
    skills: ["JavaScript", "HTML/CSS", "Figma", "Responsivo"],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="px-6 py-24" ref={ref}>
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-serif-display text-3xl font-bold text-foreground sm:text-4xl"
        >
          Habilidades Técnicas
        </motion.h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className="rounded-xl border border-border bg-card p-6"
            >
              <h3 className="font-serif-display text-lg font-semibold text-foreground">
                {cat.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {cat.skills.map((skill) => (
                  <li key={skill} className="text-sm text-muted-foreground">
                    • {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
