import { tech, type Tech } from "./stack";

export type Project = {
  id: string;
  name: string;
  logo: string;
  /** Optional cut of the logo for small sizes (the 24px index icon). Falls back to `logo`. */
  logoSmall?: string;
  /** Tint used behind the logo panel. */
  tint: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: Tech[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "sisflow",
    name: "SisFlow",
    logo: "/logos/sisflow-mark.svg",
    tint: "#0b1a2e",
    tagline: "Gestão de trabalho com uma esteira de desenvolvimento por IA.",
    description:
      "Plataforma multi-tenant com board Kanban, backlog, sprints e roadmap. Você abre um card no SisFlow ou no Azure DevOps, aperta play e um agente Claude Code implementa, testa, faz commit, abre o PR e move o card seguindo um workflow configurável.",
    highlights: [
      "Runner local que pega a tarefa da fila e trabalha numa worktree isolada",
      "Workflows com passos de agente, shell, git, aprovação e servidores MCP",
      "Integração com Azure DevOps, GitHub, GitLab e Jenkins",
    ],
    stack: [tech.java, tech.spring, tech.postgres, tech.redis, tech.rabbitmq, tech.docker, tech.azdo, tech.jenkins, tech.railway, tech.claude, tech.react],
    links: [{ label: "Código no GitHub", href: "https://github.com/albistraction/sisflow-ai" }],
  },
  {
    id: "dispeak",
    name: "Dispeak",
    logo: "/logos/dispeak.png",
    tint: "#151a10",
    tagline: "Salas de voz para conversar e assistir junto com os amigos.",
    description:
      "Voz, chat, transmissão de tela e um player sincronizado na mesma sala. Servidores, canais, amizades e mensagens privadas ficam num só lugar, no navegador ou no cliente nativo para Windows.",
    highlights: [
      "A mídia ao vivo nunca passa pelo backend: voz em WebRTC P2P, tela pelo SFU da Cloudflare",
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
    tint: "#15171C",
    tagline: "Tradutor de XML por DE-PARA, desenhado num editor visual.",
    description:
      "O autor liga um XSD de origem a um XSD de destino campo a campo, o serviço versiona o mapeamento e qualquer sistema converte o seu XML com uma única chamada HTTP. A conversão sai do código e vira um artefato testado antes de publicar.",
    highlights: [
      "Microsserviço multiempresa e sem estado, com snapshots em MongoDB",
      "Regras tipadas, coleções e tabelas de referência no editor",
      "Saída sempre validada contra o XSD de destino",
    ],
    stack: [tech.csharp, tech.net10, tech.aspnet, tech.mongodb, tech.docker, tech.otel],
    links: [{ label: "Código no GitHub", href: "https://github.com/albistraction/tradux" }],
  },
];
