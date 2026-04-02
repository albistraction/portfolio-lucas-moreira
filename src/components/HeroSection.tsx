import { motion } from "framer-motion";
import { Code, BookOpen, User, ChevronDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-20 text-center"
    >
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-5 py-2 text-xs text-muted-foreground"
      >
        <Code className="h-3.5 w-3.5" />
        Desenvolvedor de Software
      </motion.div>

      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.7 }}
        className="font-serif-display text-5xl font-bold leading-tight text-foreground sm:text-7xl md:text-8xl"
      >
        Lucas Moreira
        <br />
        Albino
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
      >
        Desenvolvedor de software baseado em Gaspar, SC, especializado na criação
        de aplicações web e back-end excepcionais. Construo experiências seguras,
        performáticas e bonitas.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-6 py-3 text-sm text-foreground transition-colors hover:bg-muted"
        >
          <Code className="h-4 w-4" />
          Ver Projetos
          <span className="ml-1">→</span>
        </a>
        <a
          href="#about"
          className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-foreground transition-colors hover:bg-secondary"
        >
          <BookOpen className="h-4 w-4" />
          Sobre Mim
        </a>
        <a
          href="#contact"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <User className="mr-1 inline h-4 w-4" />
          Contato
        </a>
      </motion.div>

      {/* Enterprise link */}
      <motion.a
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.5 }}
        href="mailto:lucasmoreiraprivado@proton.me"
        className="mt-6 text-sm text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
      >
        Entre em contato →
      </motion.a>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-10"
      >
        <ChevronDown className="h-6 w-6 animate-bounce text-muted-foreground" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
