import { stackGroups, type Tech } from "@/data/stack";

const [featured, ...rest] = stackGroups;

const TechItem = ({ tech: t }: { tech: Tech }) => (
  <li>
    <span className="-mx-2 flex items-center gap-3 rounded-md px-2 py-2 transition-colors hover:bg-white/[0.04]">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-white/[0.04] ring-1 ring-white/[0.06]">
        <t.icon className="h-[18px] w-[18px]" style={{ color: t.color }} />
      </span>
      <span className="text-sm text-foreground/85">{t.name}</span>
    </span>
  </li>
);

const StackSection = () => {
  return (
    <section id="stack" className="border-t border-white/[0.06] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Stack</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          O que eu uso no trabalho e nos meus projetos.
        </p>

        {/* Microsoft ecosystem: the main block, full width */}
        <div className="mt-14 border-t border-white/10 pt-5">
          <h3 className="text-sm font-medium text-foreground">{featured.title}</h3>
          <ul className="mt-5 grid gap-x-10 gap-y-1 sm:grid-cols-2 lg:grid-cols-4">
            {featured.items.map((t) => (
              <TechItem key={t.name} tech={t} />
            ))}
          </ul>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((group) => (
            <div key={group.title} className="border-t border-white/10 pt-5">
              <h3 className="text-sm font-medium text-foreground">{group.title}</h3>
              <ul className="mt-5 space-y-1">
                {group.items.map((t) => (
                  <TechItem key={t.name} tech={t} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StackSection;
