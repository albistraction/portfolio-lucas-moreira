import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Projetos", href: "#projetos" },
  { label: "Stack", href: "#stack" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-2">
      {/* Floating bar: the content column plus 16px each side, so the side gears stay visible
          and the logo still lines up with the headline. */}
      <nav className="pointer-events-auto mx-auto mt-3 flex h-14 max-w-[74rem] items-center justify-between rounded-2xl border border-white/[0.08] bg-background/75 px-4 backdrop-blur-xl">
        <a href="#top" className="flex items-center" aria-label="Lucas Moreira Albino, início">
          <img src="/logos/logo-l-white.svg" alt="" className="-ml-1.5 h-10 w-10 sm:-ml-1" />
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-foreground md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="pointer-events-auto mt-2 rounded-2xl border border-white/[0.08] bg-background px-4 py-2 md:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-sm text-muted-foreground hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
