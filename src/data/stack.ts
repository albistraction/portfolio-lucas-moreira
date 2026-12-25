import type { IconType } from "react-icons";
import { DiMsqlServer } from "react-icons/di";
import { GrOracle } from "react-icons/gr";
import { TbBrandCSharp } from "react-icons/tb";
import { VscAzureDevops } from "react-icons/vsc";
import {
  SiClaude,
  SiCloudflare,
  SiDocker,
  SiDotnet,
  SiJenkins,
  SiMongodb,
  SiOpenjdk,
  SiOpentelemetry,
  SiPostgresql,
  SiRabbitmq,
  SiRailway,
  SiReact,
  SiRedis,
  SiSpringboot,
  SiWebrtc,
} from "react-icons/si";

export type Tech = {
  name: string;
  icon: IconType;
  /** Brand color, tuned so it stays legible on the dark background. */
  color: string;
};

export const tech = {
  csharp: { name: "C#", icon: TbBrandCSharp, color: "#A991FF" },
  dotnet: { name: ".NET 10 e .NET Framework", icon: SiDotnet, color: "#A991FF" },
  net10: { name: ".NET 10", icon: SiDotnet, color: "#A991FF" },
  aspnet: { name: "ASP.NET Core", icon: SiDotnet, color: "#A991FF" },
  ef: { name: "Entity Framework", icon: SiDotnet, color: "#A991FF" },
  java: { name: "Java", icon: SiOpenjdk, color: "#F89820" },
  spring: { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
  sqlserver: { name: "SQL Server", icon: DiMsqlServer, color: "#E8483B" },
  oracle: { name: "Oracle", icon: GrOracle, color: "#F2493B" },
  postgres: { name: "PostgreSQL", icon: SiPostgresql, color: "#5B8FD1" },
  mongodb: { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  redis: { name: "Redis", icon: SiRedis, color: "#FF4438" },
  rabbitmq: { name: "RabbitMQ", icon: SiRabbitmq, color: "#FF6600" },
  docker: { name: "Docker", icon: SiDocker, color: "#2496ED" },
  jenkins: { name: "Jenkins", icon: SiJenkins, color: "#E8A87C" },
  azdo: { name: "Azure DevOps", icon: VscAzureDevops, color: "#2F8CF0" },
  railway: { name: "Railway", icon: SiRailway, color: "#E5E5E5" },
  cloudflare: { name: "Cloudflare", icon: SiCloudflare, color: "#F38020" },
  webrtc: { name: "WebRTC", icon: SiWebrtc, color: "#E5E5E5" },
  otel: { name: "OpenTelemetry", icon: SiOpentelemetry, color: "#F5A800" },
  claude: { name: "Claude Code", icon: SiClaude, color: "#D97757" },
  react: { name: "React", icon: SiReact, color: "#61DAFB" },
} satisfies Record<string, Tech>;

export const stackGroups: { title: string; items: Tech[] }[] = [
  { title: "Back-end", items: [tech.csharp, tech.dotnet, tech.aspnet, tech.ef, tech.java, tech.spring] },
  { title: "Bancos de dados", items: [tech.sqlserver, tech.oracle, tech.postgres] },
  { title: "Infra e entrega", items: [tech.docker, tech.rabbitmq, tech.jenkins] },
];
