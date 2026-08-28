export const projects = [
  {
    id: 1,
    title: "Orbit CRM",

    description:
      "A production-oriented multi-tenant SaaS CRM built with React, TypeScript, NestJS, Prisma and PostgreSQL — featuring JWT authentication with refresh-token support, role-based authorization and company-level tenant isolation, documented with a live Swagger/OpenAPI reference.",

    // No screenshot yet — ProjectCard shows a clean "coming soon"
    // placeholder (not a fake screenshot) whenever image is falsy.
    // To add it later: drop the file at /public/images/orbit-crm.jpg
    // and set image: "/images/orbit-crm.jpg" below.
    image: null,

    tech: [
      "React",
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Swagger/OpenAPI",
    ],

    live: "https://orbit-crm-eg.duckdns.org",

    github: "https://github.com/MOhammed-ELgabry/orbit-crm",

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

    live: "http://162.35.172.155/",

    github: "https://github.com/MOhammed-ELgabry/Book-Shop",

    featured: false,
  },

 {
  id: 3,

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

  live: "#",

  github: "https://github.com/MOhammed-ELgabry/pro-player",

  featured: false,
},

  {
    id: 4,
    title: "Portfolio",

    description:
      "Personal portfolio showcasing projects, skills and frontend expertise.",

    image: "/images/portfolio.jpg",

    tech: [
      "React",
      "Framer Motion",
      "Tailwind",
    ],

     live: "https://my-portfolio-black-delta-33.vercel.app/",

  github: "https://github.com/MOhammed-ELgabry/my-portfolio",

  featured: false,
  },
];