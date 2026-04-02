import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Calendar, ArrowRight } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="px-6 py-24" ref={ref}>
      <div className="mx-auto max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-serif-display text-3xl font-bold text-foreground sm:text-4xl"
        >
          Sobre Mim
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-2 text-base text-muted-foreground"
        >
          Desenvolvedor de Software baseado em Gaspar, Brasil
        </motion.p>

        {/* Info bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex flex-wrap gap-6 rounded-xl border border-border bg-card p-5"
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            Gaspar, SC, Brasil
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            21 anos
          </div>
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 space-y-4 rounded-xl border border-border bg-card p-6"
        >
          <h3 className="font-serif-display text-lg font-semibold text-foreground">
            Quem Eu Sou
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Olá, eu sou Lucas, um Desenvolvedor de Software e moro em Gaspar, Brasil.
            Tenho 21 anos e gosto de criar aplicativos bonitos e flexíveis, tanto
            para web quanto para back-end.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Meu objetivo sempre é criar experiências seguras e performáticas.
            Construo aplicações com foco em qualidade, design limpo e código
            bem estruturado.
          </p>
        </motion.div>

        {/* Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 rounded-xl border border-border bg-card p-6"
        >
          <h3 className="font-serif-display text-lg font-semibold text-foreground">
            Tecnologias Recentes
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {["React", "Vite.js", "JavaScript", "TypeScript", "Node.js", "Tailwind CSS"].map(
              (tech) => (
                <div key={tech} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ArrowRight className="h-3 w-3 text-accent" />
                  {tech}
                </div>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
