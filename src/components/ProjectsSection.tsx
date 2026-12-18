import { ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";

const ProjectsSection = () => {
  return (
    <section id="projetos" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Projetos</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Três produtos que eu desenho, codifico e coloco no ar sozinho, de ponta a ponta.
        </p>

        <div className="mt-16 space-y-24">
          {projects.map((p, i) => (
            <article
              key={p.id}
              id={p.id}
              className="grid scroll-mt-28 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16"
            >
              {/* Logo panel */}
              <div
                className={`relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl ring-1 ring-white/[0.08] ${
                  i % 2 === 1 ? "lg:order-2" : ""
                }`}
                style={{ backgroundColor: p.tint }}
              >
                <div className="bg-grid absolute inset-0 opacity-60" aria-hidden />
                <img src={p.logo} alt={`Logo do ${p.name}`} className="relative h-28 w-auto object-contain sm:h-36" />
              </div>

              {/* Text */}
              <div className="min-w-0">
                <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{p.name}</h3>
                <p className="mt-2 text-lg text-foreground/80">{p.tagline}</p>
                <p className="mt-5 leading-relaxed text-muted-foreground">{p.description}</p>

                <ul className="mt-6 space-y-2.5">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-[9px] h-px w-3 shrink-0 bg-white/30" aria-hidden />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <span
                      key={t.name}
                      className="inline-flex items-center gap-2 rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1.5 text-xs text-foreground/85"
                    >
                      <t.icon className="h-3.5 w-3.5" style={{ color: t.color }} />
                      {t.name}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-5">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-white/20 underline-offset-4 transition-colors hover:decoration-white/70"
                    >
                      {l.label}
                      <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
