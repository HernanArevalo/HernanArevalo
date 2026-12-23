import { StaticImageData } from "next/image";
import angular from "@/../public/logos/angular.png";
import docker from "@/../public/logos/docker.png";
import firebase from "@/../public/logos/firebase.png";
import git from "@/../public/logos/git.png";
import javascript from "@/../public/logos/javascript.png";
import n8n from "@/../public/logos/n8n.webp";
import nextjs from "@/../public/logos/nextjs.png";
import nodejs from "@/../public/logos/nodejs.png";
import postgresql from "@/../public/logos/postgresql.png";
import prisma from "@/../public/logos/prisma.png";
import python from "@/../public/logos/python.png";
import react from "@/../public/logos/react.png";
import tailwind from "@/../public/logos/tailwind.png";
import typescript from "@/../public/logos/typescript.png";

interface Skill {
  name: string;
  icon?: StaticImageData;
}

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Automation & AI",
    skills: [
      { icon: n8n, name: "n8n" },
      { name: "AI integrations" },
      { name: "Gemini API" },
      { name: "Webhooks" },
      { name: "Web scraping" },
      { icon: python, name: "Python" },
    ],
  },
  {
    title: "Backend & Data",
    skills: [
      { icon: nodejs, name: "Node.js" },
      { name: "REST APIs" },
      { icon: postgresql, name: "PostgreSQL" },
      { name: "Supabase" },
      { icon: prisma, name: "Prisma" },
      { icon: firebase, name: "Firebase" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { icon: typescript, name: "TypeScript" },
      { icon: javascript, name: "JavaScript" },
      { icon: react, name: "React" },
      { icon: nextjs, name: "Next.js" },
      { name: "React Native" },
      { icon: angular, name: "Angular" },
      { icon: tailwind, name: "Tailwind CSS" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { icon: git, name: "Git" },
      { icon: docker, name: "Docker" },
      { name: "GitHub Actions" },
    ],
  },
];
