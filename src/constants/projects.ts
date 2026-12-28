import { StaticImageData } from "next/image";
import buronImg from "@/../public/projects/buron-app.webp";
import cabusBurgerImg from "@/../public/projects/cabus-burger.webp";
import melvinImg from "@/../public/projects/melvin.webp";
import oesteGafasAdminImg from "@/../public/projects/oeste-gafas-admin.webp";
import paderImg from "@/../public/projects/pader.webp";
import twitterBotImg from "@/../public/projects/twitter-bot.webp";

export interface Project {
  name: string;
  description: string;
  stack: string[];
  image?: StaticImageData;
  link?: string;
  githubLink?: string;
}

export const caseStudy = {
  name: "Oeste Gafas: the system behind a retail business",
  image: oesteGafasAdminImg,
  problem:
    "An eyewear business selling in person and online needed one reliable place for sales, stock and order status.",
  solution:
    "I designed and built an internal platform from scratch. Web orders enter through an API that checks them, records the sale and updates stock, so nobody has to retype them.",
  results: [
    { value: "400+", label: "products managed" },
    { value: "500", label: "sales in peak months" },
    { value: "Daily", label: "use in the operation" },
  ],
  flow: [
    { title: "Web order", detail: "Sent to a private API with key authentication" },
    { title: "Validation", detail: "Checks data and products, rejects duplicate orders" },
    { title: "Sale & stock", detail: "Records the sale and deducts stock, with rollback on failure" },
    { title: "Dashboard", detail: "The team follows sales, products and stats" },
  ],
  stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Zod", "n8n"],
  link: "https://admin.oestegafas.com.ar",
  githubLink: "https://github.com/HernanArevalo/oeste-admin-app",
};

export const projects: Project[] = [
  {
    name: "Twitter Bot · 270k followers",
    description:
      "A Python bot that posts song lyrics on a schedule. It runs unattended on GitHub Actions, with no server to maintain.",
    stack: ["Python", "Twitter API", "GitHub Actions"],
    image: twitterBotImg,
    link: "https://x.com/FrasesDeNTVG1",
    githubLink: "https://github.com/HernanArevalo/twitter-lyrics-bot",
  },
  {
    name: "MELVIN",
    description:
      "The website of my own 3D-printed trophy studio, with an order form and an admin panel that quotes each job from print time, filament and labor.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    image: melvinImg,
    link: "https://melvin3d.vercel.app",
    githubLink: "https://github.com/HernanArevalo/melvin-web",
  },
  {
    name: "Cabus Burgers",
    description:
      "Online ordering for a burger shop, with an admin panel for orders, products, payments and shipping.",
    stack: ["Next.js", "PostgreSQL", "Prisma"],
    image: cabusBurgerImg,
    link: "https://cabus-burgers.vercel.app",
    githubLink: "https://github.com/HernanArevalo/cabus-burgers",
  },
  {
    name: "Pader",
    description:
      "A padel platform where players sign up for tournaments, climb category rankings and find rivals at their level.",
    stack: ["Next.js"],
    image: paderImg,
    link: "https://www.pader.com.ar",
  },
  {
    name: "Instituto Padre Juan Burón",
    description:
      "A kindergarten website where staff publish news and activities by classroom from their own admin panel.",
    stack: ["Next.js", "Firebase", "TypeScript"],
    image: buronImg,
    link: "https://jardinburon.vercel.app/",
    githubLink: "https://github.com/HernanArevalo/blog-jardin-buron",
  },
];

export const moreProjects: Project[] = [
  {
    name: "Shipment tracking bot",
    description:
      "Checks a tracking page every 5 minutes and sends a Telegram message only when the status changes.",
    stack: ["Node.js", "Web scraping", "Telegram"],
    githubLink: "https://github.com/HernanArevalo/shipment-tracking-bot",
  },
  {
    name: "Gemini chat API",
    description:
      "A backend for an AI chat with streamed responses and image input, used by a React Native app.",
    stack: ["NestJS", "Gemini API", "React Native"],
    githubLink: "https://github.com/HernanArevalo/gemini-backend",
  },
  {
    name: "Oeste Gafas Wholesale",
    description:
      "A wholesale store with minimum quantities, server-side pricing, transactional stock and WhatsApp checkout.",
    stack: ["Next.js", "Prisma", "PostgreSQL"],
    link: "https://mayorista.oestegafas.com.ar",
    githubLink: "https://github.com/HernanArevalo/mayorista-oeste-gafas",
  },
];
