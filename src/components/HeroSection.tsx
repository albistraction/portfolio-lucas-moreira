import { SiGithub } from "react-icons/si";
import { Mail } from "lucide-react";
import { projects } from "@/data/projects";
import { tech } from "@/data/stack";
import TypedName from "@/components/TypedName";

const heroStack = [
  tech.csharp,
  tech.aspnet,
  tech.mvc,
  tech.blazor,
  tech.ef,
  tech.azure,
  tech.iis,
  tech.sqlserver,
  tech.oracle,
  tech.jenkins,
];

const HeroSection = () => {
  return (
    <section id="top" className="relative px-6 pb-20 pt-36 md:pt-44">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1.35fr_1fr] lg:items-end">
        <div className="min-w-0">
          <TypedName />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Desenvolvedor back-end em Gaspar / Blumenau, SC.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projetos"
              className="rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Ver projetos
            </a>
            <a
              href="https://github.com/albistraction"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-5 py-2.5 text-sm text-foreground transition-colors hover:border-white/25"
            >
              <SiGithub className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="mailto:lucasmoreiraprivado@proton.me"
              className="inline-flex min-w-0 items-center gap-2 break-all rounded-lg px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="h-4 w-4" />
              lucasmoreiraprivado@proton.me
            </a>
          </div>
        </div>

        {/* Project index */}
        <ul className="min-w-0 divide-y divide-white/[0.06] border-y border-white/[0.06]">
          {projects.map((p) => (
            <li key={p.id}>
              <a href={`#${p.id}`} className="group flex items-center gap-4 py-4">
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-lg ring-1 ring-white/10"
                  style={{ backgroundColor: p.tint }}
                >
                  <img src={p.logoSmall ?? p.logo} alt="" className="h-6 w-6 object-contain" />
                </span>
                <span className="min-w-0">
                  <span className="block font-medium text-foreground">{p.name}</span>
                  <span className="block truncate text-sm text-muted-foreground transition-colors group-hover:text-foreground/80">
                    {p.tagline}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Stack strip */}
      <div className="mx-auto mt-20 max-w-6xl">
        <p className="text-sm text-muted-foreground">Com o que eu trabalho no dia a dia</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-5">
          {heroStack.map((t) => (
            <span key={t.name} className="flex items-center gap-2 text-sm text-foreground/80" title={t.name}>
              <t.icon className="h-5 w-5" style={{ color: t.color }} />
              {t.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
