import { ExternalLink } from "lucide-react";
import OptimizationBlock from "@/components/OptimizationBlock";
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
          {projects.map((p) => (
            <article
              key={p.id}
              id={p.id}
              className="scroll-mt-28"
            >
              <div className="flex items-center gap-4">
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-lg ring-1 ring-white/10"
                  style={{ backgroundColor: p.tint }}
                >
                  <img src={p.logoSmall ?? p.logo} alt="" className="h-7 w-7 object-contain" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{p.name}</h3>
                  <p className="mt-1 text-foreground/80 sm:text-lg">{p.tagline}</p>
                </div>
              </div>

              {/* Product screen */}
              <figure className="mt-8">
                <div
                  className="rounded-2xl p-3 ring-1 ring-white/[0.08] sm:p-6 lg:p-10"
                  style={{ backgroundColor: p.tint }}
                >
                  <picture>
                    <source
                      media="(min-width: 640px)"
                      srcSet={p.shot.desktop.src}
                      width={p.shot.desktop.width}
                      height={p.shot.desktop.height}
                    />
                    <img
                      src={p.shot.mobile.src}
                      width={p.shot.mobile.width}
                      height={p.shot.mobile.height}
                      alt={p.shot.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full rounded-lg ring-1 ring-white/10"
                    />
                  </picture>
                </div>
                <figcaption className="mt-3 text-sm text-muted-foreground">Tela do app, com dados fictícios.</figcaption>
              </figure>

              {/* Text */}
              <div className="mt-8 grid gap-x-16 gap-y-8 lg:grid-cols-2">
                <div className="min-w-0">
                  <p className="leading-relaxed text-muted-foreground">{p.description}</p>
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
                <div className="min-w-0">
                <ul className="space-y-2.5">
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
                </div>
              </div>

              {p.optimization && <OptimizationBlock data={p.optimization} />}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
