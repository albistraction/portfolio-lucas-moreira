import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Easter egg: type "amizade" anywhere on the page.
 * 1. A friendship contract opens; the visitor writes their name and signs.
 * 2. A hand drops an orange to a handball player, who throws it at the screen
 *    (with a sound and a shake).
 *
 * Sprite measurements (fractions of each image) come from the cut-out script:
 * the orange's center and diameter inside hand.webp, and the ball's inside guy-*.webp.
 */

const SECRET = "amizade";
const HAND = { aspect: 0.5762, orangeX: 0.17509, orangeY: 0.2214, orangeD: 0.35616 };
const GUY = { aspect: 1.5, ballX: 0.48162, ballY: 0.13072, ballD: 0.15196 };
const ASSETS = ["/easter/hand.webp", "/easter/orange.webp", "/easter/guy-empty.webp", "/easter/guy-orange.webp"];

type Stage = "closed" | "contract" | "scene" | "end";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function loadSignatureFont() {
  if (document.getElementById("easter-font")) return;
  const link = document.createElement("link");
  link.id = "easter-font";
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Caveat:wght@600&display=swap";
  document.head.appendChild(link);
}

const EasterEgg = () => {
  const [stage, setStage] = useState<Stage>("closed");
  const [name, setName] = useState("");
  const [signed, setSigned] = useState(false);
  const run = useRef(0); // bumps on close so a running sequence stops

  const rootRef = useRef<HTMLDivElement>(null);
  const contractRef = useRef<HTMLDivElement>(null);
  const handRef = useRef<HTMLImageElement>(null);
  const dropRef = useRef<HTMLImageElement>(null);
  const shotRef = useRef<HTMLImageElement>(null);
  const guyRef = useRef<HTMLDivElement>(null);
  const guyOrangeRef = useRef<HTMLImageElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const close = useCallback(() => {
    run.current++;
    setStage("closed");
    setSigned(false);
    setName("");
  }, []);

  // Listen for the secret word.
  useEffect(() => {
    let typed = "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
      typed = (typed + e.key.toLowerCase()).slice(-SECRET.length);
      if (typed === SECRET) {
        typed = "";
        e.preventDefault(); // keep the last "e" out of the name field that is about to get focus
        loadSignatureFont();
        ASSETS.forEach((src) => (new Image().src = src));
        audioRef.current = new Audio("/easter/hit.mp3");
        audioRef.current.preload = "auto";
        setStage((s) => (s === "closed" ? "contract" : s));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  // Lock page scroll while open.
  useEffect(() => {
    if (stage === "closed") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [stage]);

  const playHit = () => {
    const a = audioRef.current;
    if (!a) return;
    a.currentTime = 0;
    a.play().catch(() => {});
  };

  const sign = async () => {
    if (!name.trim() || signed) return;
    const id = ++run.current;
    setSigned(true);
    await wait(1100);
    if (id !== run.current) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      playHit();
      setStage("end");
      return;
    }

    await contractRef.current?.animate(
      [{ transform: "none", opacity: 1 }, { transform: "translateY(40px) scale(.96)", opacity: 0 }],
      { duration: 350, easing: "ease-in", fill: "forwards" },
    ).finished;
    if (id !== run.current) return;
    setStage("scene");
  };

  // The hand, the drop and the throw.
  useEffect(() => {
    if (stage !== "scene") return;
    const id = run.current;
    const alive = () => id === run.current;
    const hand = handRef.current!;
    const drop = dropRef.current!;
    const shot = shotRef.current!;
    const guy = guyRef.current!;
    const guyOrange = guyOrangeRef.current!;
    const root = rootRef.current!;
    const flash = flashRef.current!;

    const W = window.innerWidth;
    const H = window.innerHeight;

    // Player: bottom center.
    const guyH = Math.min(H * 0.74, 680);
    const guyW = guyH / GUY.aspect;
    const guyLeft = W / 2 - guyW * GUY.ballX - guyW * 0.05;
    const guyTop = H - guyH;
    Object.assign(guy.style, { left: `${guyLeft}px`, top: `${guyTop}px`, width: `${guyW}px`, height: `${guyH}px` });
    const bx = guyLeft + GUY.ballX * guyW;
    const by = guyTop + GUY.ballY * guyH;
    const ballD = GUY.ballD * guyW;

    // Hand: its orange sits straight above the player's hand.
    const orangeD = ballD * 1.6;
    const handW = orangeD / HAND.orangeD;
    const oy = Math.max(orangeD * 0.6, by - H * 0.3);
    Object.assign(hand.style, {
      width: `${handW}px`,
      left: `${bx - HAND.orangeX * handW}px`,
      top: `${oy - HAND.orangeY * handW * HAND.aspect}px`,
    });

    // Orange sprites are sized to the ball and scaled from there.
    const size = ballD * 1.08;
    for (const el of [drop, shot]) {
      Object.assign(el.style, { width: `${size}px`, height: `${size}px`, left: `${bx - size / 2}px`, top: `${by - size / 2}px` });
    }
    const atHand = `translate(0px, ${oy - by}px) scale(${orangeD / size})`;
    drop.style.transform = atHand;
    shot.style.opacity = "0";
    guyOrange.style.opacity = "0";

    (async () => {
      await Promise.all([
        guy.animate([{ opacity: 0, transform: "translateY(30px)" }, { opacity: 1, transform: "none" }], {
          duration: 450, easing: "ease-out", fill: "both",
        }).finished,
        hand.animate([{ transform: "translateX(70vw)" }, { transform: "none" }], {
          duration: 650, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both",
        }).finished,
        drop.animate([{ transform: `translateX(70vw) ${atHand}` }, { transform: atHand }], {
          duration: 650, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both",
        }).finished,
      ]);
      if (!alive()) return;
      await wait(350);
      if (!alive()) return;

      // Let go.
      hand.style.transformOrigin = "90% 60%";
      hand.animate([{ transform: "none" }, { transform: "rotate(-7deg)" }], {
        duration: 220, easing: "ease-out", fill: "forwards",
      });
      await drop.animate(
        [{ transform: atHand }, { transform: "translate(0px, 0px) scale(1) rotate(160deg)" }],
        { duration: 620, easing: "cubic-bezier(.5,0,.95,.55)", fill: "forwards" },
      ).finished;
      if (!alive()) return;

      // Caught.
      drop.style.opacity = "0";
      guyOrange.style.opacity = "1";
      hand.animate([{ transform: "rotate(-7deg)" }, { transform: "translateX(70vw) rotate(-7deg)" }], {
        duration: 500, easing: "ease-in", fill: "forwards",
      });
      await guy.animate([{ transform: "none" }, { transform: "translateY(7px)" }, { transform: "none" }], {
        duration: 220, easing: "ease-out",
      }).finished;
      if (!alive()) return;

      // Wind up.
      await guy.animate([{ transform: "none" }, { transform: "rotate(-4deg) translate(-14px, 6px)" }], {
        duration: 380, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards",
      }).finished;
      if (!alive()) return;

      // Throw at the screen.
      guyOrange.style.opacity = "0";
      shot.style.opacity = "1";
      guy.animate([{ transform: "rotate(-4deg) translate(-14px, 6px)" }, { transform: "rotate(5deg) translate(10px, 0)" }], {
        duration: 200, easing: "ease-out", fill: "forwards",
      });
      const big = (Math.max(W, H) * 0.95) / size;
      const toCenter = `translate(${W / 2 - bx}px, ${H / 2 - by}px)`;
      await shot.animate(
        [{ transform: "none" }, { transform: `${toCenter} scale(${big}) rotate(620deg)` }],
        { duration: 430, easing: "cubic-bezier(.55,0,1,.45)", fill: "forwards" },
      ).finished;
      if (!alive()) return;

      // Impact.
      playHit();
      flash.animate([{ opacity: 0.75 }, { opacity: 0 }], { duration: 240, easing: "ease-out" });
      root.animate(
        [
          { transform: "translate(0,0)" },
          { transform: "translate(-14px, 9px)" },
          { transform: "translate(12px, -8px)" },
          { transform: "translate(-9px, -5px)" },
          { transform: "translate(7px, 6px)" },
          { transform: "translate(-3px, 2px)" },
          { transform: "translate(0,0)" },
        ],
        { duration: 420, easing: "linear" },
      );
      await wait(650);
      if (!alive()) return;
      // Stuck on the glass for a moment, then it slides off.
      await shot.animate(
        [
          { transform: `${toCenter} scale(${big}) rotate(620deg)`, opacity: 1 },
          { transform: `translate(${W / 2 - bx}px, ${H * 1.4 - by}px) scale(${big}) rotate(640deg)`, opacity: 0.2 },
        ],
        { duration: 1100, easing: "cubic-bezier(.5,0,.9,.5)", fill: "forwards" },
      ).finished;
      if (!alive()) return;
      setStage("end");
    })();
  }, [stage]);

  if (stage === "closed") return null;

  const today = new Date().toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
  const who = name.trim() || "________";

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Contrato de amizade"
      className="fixed inset-0 z-[100] overflow-hidden bg-black/90 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget && stage !== "scene") close();
      }}
    >
      {stage === "contract" && (
        <div className="grid h-full place-items-center overflow-y-auto p-4">
          <div
            ref={contractRef}
            className="relative w-full max-w-xl rounded-md bg-white px-7 py-8 font-mono text-[13px] leading-relaxed text-neutral-900 shadow-2xl sm:px-10"
          >
            <button
              onClick={close}
              className="absolute right-4 top-3 text-neutral-400 hover:text-neutral-900"
              aria-label="Fechar"
            >
              ×
            </button>
            <h2 className="text-center text-base font-bold tracking-widest">CONTRATO DE AMIZADE</h2>
            <p className="mt-6">
              Pelo presente instrumento, eu,{" "}
              <input
                autoFocus
                value={name}
                disabled={signed}
                onChange={(e) => setName(e.target.value.slice(0, 40))}
                onKeyDown={(e) => e.key === "Enter" && sign()}
                placeholder="seu nome"
                className="w-44 border-b border-neutral-900 bg-transparent px-1 font-bold outline-none placeholder:font-normal placeholder:text-neutral-400"
              />
              , doravante chamado(a) AMIGO(A), e Lucas Moreira Albino, doravante chamado LUCAS, firmamos
              amizade por prazo indeterminado, nas condições abaixo.
            </p>
            <p className="mt-4">
              <b>Cláusula primeira.</b> Como sinal de boa-fé, LUCAS entrega ao AMIGO(A) uma laranja.
            </p>
            <p className="mt-2">
              <b>Cláusula segunda.</b> A laranja não tem troca nem devolução.
            </p>
            <p className="mt-2">
              <b>Cláusula terceira.</b> Deploy na sexta-feira só com a assinatura das duas partes.
            </p>
            <p className="mt-6 text-neutral-500">Gaspar / Blumenau, {today}.</p>

            <div className="mt-8 grid grid-cols-2 gap-8 text-center">
              <div>
                <div
                  className="h-10 border-b border-neutral-900 text-3xl text-blue-800"
                  style={{ fontFamily: "Caveat, cursive" }}
                >
                  {signed ? who : ""}
                </div>
                <p className="mt-1 text-[11px] text-neutral-500">AMIGO(A)</p>
              </div>
              <div>
                <div className="flex h-10 items-end justify-center border-b border-neutral-900">
                  <img src="/logos/logo-l-white.svg" alt="" className="mb-1 h-8 w-8 invert" />
                </div>
                <p className="mt-1 text-[11px] text-neutral-500">LUCAS</p>
              </div>
            </div>

            {signed ? (
              <p
                className="pointer-events-none absolute bottom-24 right-8 rotate-[-12deg] rounded border-4 border-red-600 px-3 py-1 text-xl font-black tracking-widest text-red-600 opacity-90 animate-[stamp_.35s_cubic-bezier(.2,.8,.2,1)_both]"
              >
                ASSINADO
              </p>
            ) : (
              <button
                onClick={sign}
                disabled={!name.trim()}
                className="mt-8 w-full rounded-md bg-neutral-900 py-2.5 font-sans text-sm font-medium text-white transition-opacity disabled:opacity-30"
              >
                Assinar
              </button>
            )}
          </div>
        </div>
      )}

      {stage === "scene" && (
        <>
          <div ref={guyRef} className="absolute origin-bottom" style={{ opacity: 0 }}>
            <img src="/easter/guy-empty.webp" alt="" className="absolute inset-0 h-full w-full" />
            <img ref={guyOrangeRef} src="/easter/guy-orange.webp" alt="" className="absolute inset-0 h-full w-full" />
            {/* Blend the photo's black edges into the overlay. */}
            <div className="absolute inset-0 shadow-[inset_0_0_60px_40px_rgba(0,0,0,1)]" />
          </div>
          <img ref={dropRef} src="/easter/orange.webp" alt="" className="absolute" />
          <img ref={handRef} src="/easter/hand.webp" alt="" className="absolute max-w-none" />
          <img ref={shotRef} src="/easter/orange.webp" alt="" className="absolute z-10" />
          <div ref={flashRef} className="pointer-events-none absolute inset-0 z-20 bg-white opacity-0" />
          <button
            onClick={close}
            className="absolute right-5 top-5 z-30 text-sm text-white/50 hover:text-white"
          >
            Pular
          </button>
        </>
      )}

      {stage === "end" && (
        <div className="grid h-full place-items-center p-6 text-center">
          <div>
            <p className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Amizade selada, {name.trim()}.
            </p>
            <p className="mt-3 text-white/60">Chupe a laranja.</p>
            <button
              onClick={close}
              className="mt-8 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black hover:opacity-90"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EasterEgg;
