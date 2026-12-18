import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * The headline "Lucas Moreira Albino", where the "L" is the logo's L and the
 * logo's small block is a terminal cursor. The cursor blinks inside the L,
 * slides out of it turning into a pipe as tall as a letter, types the rest of the name
 * and keeps blinking at the end.
 *
 * Geometry comes from the logo (viewBox 64 40 136 176): the L is 176 units
 * tall, the block is 32 x 44 at x 124 y 116, so its center sits 78 units
 * above the baseline.
 */

const LINE1 = "ucas Moreira";
const LINE2 = "Albino";
const TOTAL = LINE1.length + LINE2.length;
// While typing, the block becomes a thin terminal pipe: as tall as a capital
// letter (176 units), sitting on the baseline like a letter.
const PIPE_WIDTH = 0.06; // em
const CENTER_ABOVE_BASELINE = 88; // logo units

type Phase = "idle" | "leaving" | "typing" | "done";
type Box = { left: number; top: number; width: number; height: number };

const LogoL = ({ svgRef }: { svgRef: React.Ref<SVGSVGElement> }) => (
  <svg
    ref={svgRef}
    aria-hidden
    viewBox="64 40 136 176"
    className="inline-block fill-foreground"
    // Tailwind preflight sets svg { vertical-align: middle }; sit it on the baseline like a letter.
    style={{ verticalAlign: "baseline", height: "1cap", width: `${136 / 176}cap`, marginLeft: "0.083em", marginRight: "0.015em" }}
  >
    <path d="M64 40h40v136h96v40H64z" />
  </svg>
);

const TypedName = () => {
  const reduceMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [phase, setPhase] = useState<Phase>(reduceMotion ? "done" : "idle");
  const [typed, setTyped] = useState(reduceMotion ? TOTAL : 0);
  const [box, setBox] = useState<Box | null>(null);

  const h1Ref = useRef<HTMLHeadingElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);

  // Where the cursor should be right now, in px relative to the h1.
  const measure = useCallback(() => {
    const h1 = h1Ref.current?.getBoundingClientRect();
    const svg = svgRef.current?.getBoundingClientRect();
    if (!h1 || !svg) return;
    const unit = svg.height / 176;

    if (phase === "idle") {
      // Exactly where the block is drawn in the logo.
      setBox({
        left: svg.left - h1.left + (124 - 64) * unit,
        top: svg.top - h1.top + (116 - 40) * unit,
        width: 32 * unit,
        height: 44 * unit,
      });
      return;
    }

    const caret = caretRef.current?.getBoundingClientRect();
    if (!caret) return;
    const fontSize = parseFloat(getComputedStyle(h1Ref.current!).fontSize);
    const w = Math.max(2, PIPE_WIDTH * fontSize);
    const hgt = 176 * unit;
    const baseline = caret.bottom - h1.top;
    setBox({
      left: caret.left - h1.left + 0.05 * fontSize,
      top: baseline - CENTER_ABOVE_BASELINE * unit - hgt / 2,
      width: w,
      height: hgt,
    });
  }, [phase]);

  useLayoutEffect(measure, [measure, typed]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  // Timeline: two blinks in the logo, slide out, type, blink at the end.
  useEffect(() => {
    if (reduceMotion) return;
    if (phase === "idle") {
      const t = window.setTimeout(() => setPhase("leaving"), 1000);
      return () => window.clearTimeout(t);
    }
    if (phase === "leaving") {
      const t = window.setTimeout(() => setPhase("typing"), 300);
      return () => window.clearTimeout(t);
    }
  }, [phase, reduceMotion]);

  useEffect(() => {
    if (phase !== "typing") return;
    if (typed >= TOTAL) {
      setPhase("done");
      return;
    }
    const atLineBreak = typed === LINE1.length;
    const delay = atLineBreak ? 160 : LINE1[typed] === " " ? 70 : 28 + Math.random() * 34;
    const t = window.setTimeout(() => setTyped((n) => n + 1), delay);
    return () => window.clearTimeout(t);
  }, [phase, typed]);

  const line1 = LINE1.slice(0, typed);
  const line2 = LINE2.slice(0, Math.max(0, typed - LINE1.length));
  const onLine2 = typed > LINE1.length || (typed === LINE1.length && phase === "done");
  const caretMark = <span ref={caretRef} className="inline-block w-0" />;

  const transition =
    phase === "leaving"
      ? "left 280ms cubic-bezier(.2,.8,.2,1), top 280ms cubic-bezier(.2,.8,.2,1), width 280ms cubic-bezier(.2,.8,.2,1), height 280ms cubic-bezier(.2,.8,.2,1)"
      : phase === "typing"
        ? "left 40ms linear, top 100ms ease-out"
        : "none";

  return (
    <h1
      ref={h1Ref}
      className="relative min-h-[2.04em] text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-foreground sm:text-7xl"
    >
      <span className="sr-only">Lucas Moreira Albino</span>
      <span aria-hidden>
        <span className="whitespace-pre">
          <LogoL svgRef={svgRef} />
          {line1}
          {!onLine2 && caretMark}
        </span>
        <br />
        <span className="whitespace-pre">
          {line2}
          {onLine2 && caretMark}
        </span>
      </span>

      {box && (
        <span
          aria-hidden
          className={`pointer-events-none absolute bg-foreground ${
            phase === "idle" || (phase === "done" && !reduceMotion) ? "animate-caret" : ""
          }`}
          style={{ ...box, transition }}
        />
      )}
    </h1>
  );
};

export default TypedName;
