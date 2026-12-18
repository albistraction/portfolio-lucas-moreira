const Footer = () => {
  return (
    <footer className="border-t border-white/[0.06] px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 text-sm text-muted-foreground sm:flex-row">
        <p>Lucas Moreira Albino, {new Date().getFullYear()}</p>
        <p>Feito com React, TypeScript e Tailwind CSS</p>
      </div>
    </footer>
  );
};

export default Footer;
