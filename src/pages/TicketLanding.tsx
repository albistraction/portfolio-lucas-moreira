import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Ticket, Send, Clock, CheckCircle } from "lucide-react";

const TicketLanding = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Voltar ao site</span>
          </button>
          <Button size="sm" onClick={() => navigate("/ticket/login")} className="gap-2">
            Entrar
          </Button>
        </div>
      </div>

      {/* Hero */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 mb-8">
              <Ticket className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Sistema de Tickets</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-foreground font-serif-display mb-6">
              Abra seu <span className="text-primary">Ticket</span> aqui
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
              Precisa de suporte, tem uma dúvida ou quer solicitar um serviço? 
              Abra um ticket e nossa equipe entrará em contato o mais rápido possível.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => navigate("/ticket/register")} className="gap-2 text-base">
                <Send className="w-5 h-5" />
                Criar minha conta
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/ticket/login")} className="gap-2 text-base">
                Já tenho conta
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6 border-t border-border">
        <div className="mx-auto max-w-5xl">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-foreground font-serif-display text-center mb-16"
          >
            Como funciona?
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Ticket className="w-8 h-8 text-primary" />,
                title: "1. Crie sua conta",
                description: "Registre-se gratuitamente para acessar o sistema de tickets.",
              },
              {
                icon: <Send className="w-8 h-8 text-primary" />,
                title: "2. Abra um ticket",
                description: "Descreva sua necessidade e envie. É rápido e simples.",
              },
              {
                icon: <Clock className="w-8 h-8 text-primary" />,
                title: "3. Acompanhe",
                description: "Receba atualizações e acompanhe o status em tempo real.",
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="rounded-xl border border-border bg-card p-8 text-center"
              >
                <div className="flex justify-center mb-4">{step.icon}</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-border">
        <div className="mx-auto max-w-2xl text-center">
          <CheckCircle className="w-12 h-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-foreground font-serif-display mb-4">
            Pronto para começar?
          </h2>
          <p className="text-muted-foreground mb-8">
            Crie sua conta agora e abra seu primeiro ticket em menos de 1 minuto.
          </p>
          <Button size="lg" onClick={() => navigate("/ticket/register")} className="gap-2">
            <Send className="w-5 h-5" />
            Começar agora
          </Button>
        </div>
      </section>
    </div>
  );
};

export default TicketLanding;
