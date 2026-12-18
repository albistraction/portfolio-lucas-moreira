import type { IconType } from "react-icons";
import { DiMsqlServer } from "react-icons/di";
import { GrOracle } from "react-icons/gr";
import { BsWindows } from "react-icons/bs";
import { TbBrandCSharp, TbBrandPowershell, TbBrandVisualStudio } from "react-icons/tb";
import { VscAzure, VscAzureDevops } from "react-icons/vsc";
import {
  SiBlazor,
  SiClaude,
  SiCloudflare,
  SiDocker,
  SiDotnet,
  SiGit,
  SiGithubactions,
  SiJavascript,
  SiJenkins,
  SiMongodb,
  SiNuget,
  SiOpenjdk,
  SiOpentelemetry,
  SiPostgresql,
  SiRabbitmq,
  SiRailway,
  SiReact,
  SiRedis,
  SiSpringboot,
  SiSwagger,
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
  netfx: { name: ".NET Framework 4.5", icon: SiDotnet, color: "#A991FF" },
  net10: { name: ".NET 10", icon: SiDotnet, color: "#A991FF" },
  net11: { name: ".NET 11", icon: SiDotnet, color: "#A991FF" },
  aspnet: { name: "ASP.NET Core", icon: SiDotnet, color: "#A991FF" },
  mvc: { name: "ASP.NET MVC", icon: SiDotnet, color: "#A991FF" },
  webapi: { name: "ASP.NET Web API", icon: SiDotnet, color: "#A991FF" },
  webforms: { name: "ASP.NET Web Forms", icon: SiDotnet, color: "#A991FF" },
  razor: { name: "Razor Pages", icon: SiDotnet, color: "#A991FF" },
  blazor: { name: "Blazor", icon: SiBlazor, color: "#A991FF" },
  ef: { name: "Entity Framework", icon: SiDotnet, color: "#A991FF" },
  linq: { name: "LINQ", icon: SiDotnet, color: "#A991FF" },
  signalr: { name: "SignalR", icon: SiDotnet, color: "#A991FF" },
  wcf: { name: "WCF", icon: SiDotnet, color: "#A991FF" },
  iis: { name: "IIS", icon: BsWindows, color: "#4CC2FF" },
  azure: { name: "Azure", icon: VscAzure, color: "#2F8CF0" },
  vs: { name: "Visual Studio", icon: TbBrandVisualStudio, color: "#C59BFF" },
  nuget: { name: "NuGet", icon: SiNuget, color: "#4FA3E0" },
  swagger: { name: "Swagger", icon: SiSwagger, color: "#85EA2D" },
  powershell: { name: "PowerShell", icon: TbBrandPowershell, color: "#5B9BD5" },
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
  actions: { name: "GitHub Actions", icon: SiGithubactions, color: "#4B9BFF" },
  azdo: { name: "Azure DevOps", icon: VscAzureDevops, color: "#2F8CF0" },
  git: { name: "Git", icon: SiGit, color: "#F05032" },
  railway: { name: "Railway", icon: SiRailway, color: "#E5E5E5" },
  cloudflare: { name: "Cloudflare", icon: SiCloudflare, color: "#F38020" },
  webrtc: { name: "WebRTC", icon: SiWebrtc, color: "#E5E5E5" },
  otel: { name: "OpenTelemetry", icon: SiOpentelemetry, color: "#F5A800" },
  claude: { name: "Claude Code", icon: SiClaude, color: "#D97757" },
  javascript: { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  react: { name: "React", icon: SiReact, color: "#61DAFB" },
} satisfies Record<string, Tech>;

export const stackGroups: { title: string; items: Tech[] }[] = [
  {
    title: "Ecossistema Microsoft",
    items: [
      tech.csharp, tech.netfx, tech.net10, tech.net11,
      tech.aspnet, tech.mvc, tech.webapi, tech.webforms,
      tech.razor, tech.blazor, tech.ef, tech.linq,
      tech.signalr, tech.wcf, tech.iis, tech.azure,
      tech.vs, tech.nuget, tech.swagger, tech.powershell,
    ],
  },
  {
    title: "Bancos de dados",
    items: [tech.sqlserver, tech.oracle, tech.postgres, tech.mongodb, tech.redis],
  },
  {
    title: "CI/CD e infra",
    items: [tech.jenkins, tech.azdo, tech.actions, tech.docker, tech.rabbitmq, tech.git, tech.otel],
  },
  {
    title: "Também uso",
    items: [tech.java, tech.spring, tech.javascript, tech.react, tech.claude],
  },
];
