import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiTypescript,
  SiTailwindcss,
  SiRedux,
  SiFirebase,
  SiStrapi,
  SiPostgresql,
  SiVite,
  SiNestjs,
  SiPrisma,
  SiSwagger,
} from "react-icons/si";

import { GiBearFace } from "react-icons/gi";

export const techStack = [
  {
    name: "React",
    icon: FaReact,
    color: "#61DAFB",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
  },
  {
    name: "JavaScript",
    icon: FaJs,
    color: "#F7DF1E",
  },
  {
    name: "HTML5",
    icon: FaHtml5,
    color: "#E34F26",
  },
  {
    name: "CSS3",
    icon: FaCss3Alt,
    color: "#1572B6",
  },
  {
    name: "Tailwind",
    icon: SiTailwindcss,
    color: "#38BDF8",
  },
  {
    name: "Vite",
    icon: SiVite,
    color: "#646CFF",
  },
  {
    // Zustand has no official brand icon in the icon set we ship — its
    // real mascot is a bear, so this stands in rather than a fabricated
    // "brand" logo.
    name: "Zustand",
    icon: GiBearFace,
    color: "#D97706",
  },
  {
    name: "Redux",
    icon: SiRedux,
    color: "#764ABC",
  },
  {
    name: "Node.js",
    icon: FaNodeJs,
    color: "#5FA04E",
  },
  {
    name: "NestJS",
    icon: SiNestjs,
    color: "#E0234E",
  },
  {
    name: "Prisma",
    icon: SiPrisma,
    color: "#5A67D8",
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    color: "#336791",
  },
  {
    name: "Strapi",
    icon: SiStrapi,
    color: "#4945FF",
  },
  {
    name: "Firebase",
    icon: SiFirebase,
    color: "#FFCA28",
  },
  {
    name: "Swagger",
    icon: SiSwagger,
    color: "#85EA2D",
  },
  {
    name: "Git",
    icon: FaGitAlt,
    color: "#F05032",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    // Plain white was invisible on light backgrounds once the background
    // became user-selectable — a neutral gray reads on both.
    color: "#9CA3AF",
  },
];

// Concept-level skills with no natural "brand" icon — rendered as a
// separate pill row in the Skills section instead of being forced into
// the icon grid. Only includes what's verifiable from the Orbit CRM
// repository (JWT + refresh-token fields, Role model, Company-based
// tenancy) or the portfolio's own code (REST APIs via NestJS controllers).
export const securityConcepts = [
  "JWT Authentication",
  "Role-Based Authorization",
  "Refresh Tokens",
  "Multi-Tenant Architecture",
  "Tenant Isolation",
  "REST APIs",
];