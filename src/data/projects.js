export const projects = [
  {
    id: 1,
    title: "Orbit CRM",
    description:
      "A production-oriented multi-tenant SaaS CRM built with React, TypeScript, NestJS, Prisma and PostgreSQL — featuring JWT authentication with refresh-token support, role-based authorization and company-level tenant isolation, documented with a Swagger/OpenAPI reference.",
    image: "/images/orbit-crm.png",
    tech: [
      "React",
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Swagger/OpenAPI",
    ],
    live: "https://orbit-crm-eg.duckdns.org",
    github: null,
    featured: true,
  },

  {
    id: 2,
    title: "1stPro Book Store",
    description:
      "A modern full-stack bookstore built with React, Strapi, PostgreSQL, Zustand and Tailwind CSS.",
    image: "/images/bookstore.jpg",
    tech: [
      "React",
      "Tailwind",
      "Strapi",
      "PostgreSQL",
      "Zustand",
    ],
    live: "http://162.35.172.155",
    github: "https://github.com/MOhammed-ELgabry/Book-Shop",
    featured: false,
  },

  {
    id: 3,
    title: "Daily Fashion Store",
    description:
      "An Arabic-first storefront and a mobile-first admin dashboard for a Damietta tarha and makeup shop, built with Next.js 15 and exported to Cloudflare Workers. Products, store settings and shipping governorates are managed from a D1-backed dashboard, and orders arrive over WhatsApp.",
    image: "/images/daily-fashion.jpg",
    tech: [
      "Next.js",
      "React",
      "Tailwind",
      "Cloudflare Workers",
      "D1",
    ],
    live: "https://dailyfashion-eg.dailyfashion-eg.workers.dev/ar/",
    github: null,
    featured: false,
  },

  {
    id: 4,
    title: "دار — Dar",
    description:
      "A bilingual Arabic and English furniture showroom built with Next.js 15, TypeScript and Tailwind on the front end, and NestJS, Prisma and PostgreSQL on the back end. Full RTL support, a catalogue with size and option variants, a cart and order flow with deposits, custom-order requests, and an admin panel for products, orders and appointments. Private preview: password-protected while it is being shown to the showroom, and built as a working concept rather than a public store.",
    image: "/images/dar-showroom.jpg",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "NestJS",
      "Prisma",
      "PostgreSQL",
    ],
    live: null,
    github: null,
    featured: false,
  },

  {
    id: 5,
    title: "Pro Player",
    description:
      "A modern football platform currently under development featuring authentication, responsive UI and scalable architecture.",
    image: "/images/proplayer.jpg",
    tech: [
      "React",
      "Tailwind",
      "Strapi",
      "PostgreSQL",
      "Zustand",
    ],
    live: null,
    github: "https://github.com/MOhammed-ELgabry/pro-player",
    status: "In progress",
    featured: false,
  },
];
