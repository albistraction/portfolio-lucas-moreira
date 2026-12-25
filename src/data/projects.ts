import { tech, type Tech } from "./stack";

export type Project = {
  id: string;
  name: string;
  logo: string;
  /** Optional cut of the logo for small sizes (the 24px index icon). Falls back to `logo`. */
  logoSmall?: string;
  /** Real product screens with demo data. `mobile` is a tighter crop, readable on a phone. */
  shot: {
    desktop: { src: string; width: number; height: number };
    mobile: { src: string; width: number; height: number };
    alt: string;
  };
  /** Tint used behind the screenshot. */
  tint: string;
  tagline: string;
  description: string;
  highlights: string[];
  /** Measured before/after of an optimization, shown as its own block below the text. */
  optimization?: {
    title: string;
    summary: string;
    before: string;
    after: string;
    unit: string;
    color: string;
    rows: { label: string; before: number; after: number }[];
  };
  stack: Tech[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "sisflow",
    name: "SisFlow",
    logo: "/logos/sisflow-mark.svg",
    shot: {
      desktop: { src: "/projects/sisflow.webp", width: 2200, height: 1007 },
      mobile: { src: "/projects/sisflow-mobile.webp", width: 800, height: 1330 },
      alt: "Board do SisFlow com cards em quatro colunas; os cards em revisão mostram a pipeline do pull request.",
    },
    tint: "#0b1a2e",
    tagline: "Gestão de trabalho com uma esteira de desenvolvimento por IA.",
    description:
      "Plataforma multi-tenant com board Kanban, backlog, sprints e roadmap. Você abre um card no SisFlow ou no Azure DevOps, aperta play e um agente Claude Code implementa, testa, faz commit, abre o PR e move o card seguindo um workflow configurável.",
    highlights: [
      "Runner local que pega a tarefa da fila e trabalha numa worktree isolada",
      "Workflows com passos de agente, shell, git, aprovação e servidores MCP",
      "Integração com Azure DevOps, GitHub, GitLab e Jenkins",
    ],
    optimization: {
      title: "78% menos memória com GraalVM",
      summary:
        "Os três serviços Spring Boot foram compilados para imagem nativa. O consumo total passou de 1.646 MB para 355 MB.",
      before: "JVM",
      after: "Nativo",
      unit: "MB",
      color: "#1E88E5",
      rows: [
        { label: "Tickets", before: 920, after: 213 },
        { label: "Autenticação", before: 478, after: 97 },
        { label: "Notificações", before: 248, after: 45 },
      ],
    },
    stack: [tech.java, tech.spring, tech.postgres, tech.redis, tech.rabbitmq, tech.docker, tech.azdo, tech.jenkins, tech.railway, tech.claude, tech.react],
    links: [{ label: "Código no GitHub", href: "https://github.com/albistraction/sisflow-ai" }],
  },
  {
    id: "dispeak",
    name: "Dispeak",
    logo: "/logos/dispeak.png",
    shot: {
      desktop: { src: "/projects/dispeak.webp", width: 2200, height: 1314 },
      mobile: { src: "/projects/dispeak-mobile.webp", width: 900, height: 815 },
      alt: "Sala de voz do Dispeak com quatro pessoas assistindo ao mesmo filme sincronizado e o botão de votar pausa.",
    },
    tint: "#151a10",
    tagline: "Salas de voz para conversar e assistir junto com os amigos.",
    description:
      "Voz, chat, transmissão de tela e um player sincronizado na mesma sala. Servidores, canais, amizades e mensagens privadas ficam num só lugar, no navegador ou no cliente nativo para Windows.",
    highlights: [
      "A mídia ao vivo nunca passa pelo backend: voz em WebRTC P2P, tela pelo SFU da Cloudflare",
      "Tela cifrada quadro a quadro no navegador: o servidor de mídia repassa sem conseguir ver",
      "Supressão de ruído escolhível em AudioWorklet, trocada sem cortar a voz",
      "Várias transmissões lado a lado, cada uma com o próprio volume",
    ],
    stack: [tech.csharp, tech.net10, tech.aspnet, tech.postgres, tech.webrtc, tech.cloudflare, tech.docker, tech.react],
    links: [
      { label: "dispeak.app", href: "https://dispeak.app" },
      { label: "Downloads", href: "https://github.com/albistraction/dispeak-releases" },
    ],
  },
  {
    id: "tradux",
    name: "Tradux",
    logo: "/logos/tradux.svg",
    logoSmall: "/logos/tradux-small.svg",
    shot: {
      desktop: { src: "/projects/tradux.webp", width: 2200, height: 1288 },
      mobile: { src: "/projects/tradux-mobile.webp", width: 1000, height: 538 },
      alt: "Editor do Tradux com os campos de origem, o DE-PARA para o destino, a regra de um item e, embaixo, o XML gerado com o teste aprovado.",
    },
    tint: "#15171C",
    tagline: "Tradutor de XML por DE-PARA, desenhado num editor visual.",
    description:
      "O autor liga um XSD de origem a um XSD de destino campo a campo, o serviço versiona o mapeamento e qualquer sistema converte o seu XML com uma única chamada HTTP. A conversão sai do código e vira um artefato testado antes de publicar.",
    highlights: [
      "Microsserviço multiempresa e sem estado, com snapshots em MongoDB",
      "Regras tipadas, coleções e tabelas de referência no editor",
      "Assistente com Claude que propõe o DE-PARA; o editor valida antes de aceitar",
      "Várias versões de layout no mesmo template, identificadas pelo próprio XML",
      "Saída sempre validada contra o XSD de destino",
    ],
    stack: [tech.csharp, tech.net10, tech.aspnet, tech.mongodb, tech.docker, tech.otel],
    links: [{ label: "Código no GitHub", href: "https://github.com/albistraction/tradux" }],
  },
];
