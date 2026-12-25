import type { Project } from "@/data/projects";

type Props = { data: NonNullable<Project["optimization"]> };

const OptimizationBlock = ({ data }: Props) => {
  const max = Math.max(...data.rows.map((r) => r.before));

  return (
    <div className="mt-12 grid gap-x-16 gap-y-8 border-t border-white/[0.08] pt-10 lg:grid-cols-2">
      <div className="min-w-0">
        <h4 className="text-xl font-semibold tracking-tight text-foreground">{data.title}</h4>
        <p className="mt-3 leading-relaxed text-muted-foreground">{data.summary}</p>
      </div>

      <dl className="space-y-6">
        {data.rows.map((r) => (
          <div key={r.label}>
            <dt className="flex items-baseline justify-between gap-4 text-sm font-medium text-foreground">
              {r.label}
              <span className="text-muted-foreground">−{Math.round((1 - r.after / r.before) * 100)}%</span>
            </dt>
            {[
              { name: data.before, value: r.before, color: "rgb(255 255 255 / 0.28)" },
              { name: data.after, value: r.after, color: data.color },
            ].map((b) => (
              <dd
                key={b.name}
                className="mt-2 grid grid-cols-[3.25rem_1fr_4rem] items-center gap-3 text-sm text-muted-foreground"
              >
                <span>{b.name}</span>
                <span
                  className="h-2 rounded-sm"
                  style={{ width: `${(b.value / max) * 100}%`, backgroundColor: b.color }}
                  aria-hidden
                />
                <span className="text-right tabular-nums text-foreground/85">
                  {b.value} {data.unit}
                </span>
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </div>
  );
};

export default OptimizationBlock;
