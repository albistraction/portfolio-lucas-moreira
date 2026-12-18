import { SiGithub } from "react-icons/si";
import { Mail, MapPin } from "lucide-react";

const ContactSection = () => {
  return (
    <>
      <section id="sobre" className="border-t border-white/[0.06] px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Sobre mim</h2>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              Sou desenvolvedor de software com foco em backend e experiência com C# e .NET. Trabalho no
              desenvolvimento e na manutenção de sistemas corporativos.
            </p>
            <p>
              Gosto de desafios, porque com cada problema eu aprendo alguma coisa. Procuro entender o que o
              cliente precisa antes de propor uma solução, e me preocupo com a qualidade do que entrego.
            </p>
            <p>
              Valorizo o trabalho em equipe, a resiliência e o aprendizado contínuo. Estou sempre procurando
              formas de trabalhar com mais eficiência sem perder qualidade.
            </p>
            <p>
              Para mim, um bom desenvolvedor é quem sabe resolver problemas e construir soluções que façam
              diferença para quem usa.
            </p>
            <p className="flex items-center gap-2 text-base text-foreground/70">
              <MapPin className="h-4 w-4" />
              Gaspar / Blumenau, SC, Brasil
            </p>
          </div>
        </div>
      </section>

      <section id="contato" className="border-t border-white/[0.06] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-6xl">
            Tem um projeto em mente? Me manda uma mensagem.
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="mailto:lucasmoreiraprivado@proton.me"
              className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              lucasmoreiraprivado@proton.me
            </a>
            <a
              href="https://github.com/albistraction"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-5 py-3 text-sm text-foreground transition-colors hover:border-white/25"
            >
              <SiGithub className="h-4 w-4" />
              github.com/albistraction
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactSection;
