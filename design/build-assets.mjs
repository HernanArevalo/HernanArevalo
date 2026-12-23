// Genera los CV en PDF y la imagen para redes: node design/build-assets.mjs
// El email del CV se toma de la variable de entorno CV_EMAIL; si falta, se omite.
// Requiere Microsoft Edge (o definir BROWSER_PATH con otro Chromium).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const browser = process.env.BROWSER_PATH ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const cvEmail = process.env.CV_EMAIL;
if (!cvEmail) console.warn("CV_EMAIL no está definida: los CV se generan sin email.");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cv-"));

const skills = {
  auto: "n8n, Webhooks, Gemini API, Web scraping",
  back: "Node.js, REST APIs, PostgreSQL, Supabase, Prisma, Docker",
  front: "React, Next.js, Tailwind CSS, Angular, React Native",
  lang: "TypeScript, JavaScript, Python",
};
const github = "https://github.com/HernanArevalo";

const cvs = {
  en: {
    title: "AI Automation Engineer | Fullstack Developer",
    h: ["Summary", "Skills", "Experience", "Selected projects", "Education", "Languages"],
    summary:
      "Developer focused on automation and applied AI, and advanced Systems Engineering student. I build internal systems, API integrations and n8n workflows that replace manual work, using TypeScript, Node.js, Next.js and PostgreSQL. Background in web development and IT support.",
    skills: [
      ["Automation & AI", skills.auto + ", AI integrations, workflow optimization"],
      ["Backend & data", skills.back],
      ["Frontend", skills.front],
      ["Programming languages", skills.lang],
    ],
    jobs: [
      ["Fullstack Developer", "Oeste Gafas", "2025 – Present", [
        "Designed and built from scratch the internal sales and stock system behind daily operations: <b>400+ products</b> and up to <b>500 sales a month</b>, with real-time traceability.",
        "Developed APIs and integrations between systems to centralize operational data, and optimized workflows with <b>n8n and AI</b>.",
        "Built an order API that validates web orders, rejects duplicates, updates stock and rolls back on failure.",
        "Design, develop and maintain the business's web applications with React, Next.js, TypeScript and PostgreSQL.",
      ]],
      ["IT Support", "Oeste Gafas", "2024", [
        "Resolved an average of <b>15 critical incidents a week</b>, reducing team downtime by <b>20%</b>.",
        "Supported the migration to new tools and digital processes, and maintained software, hardware and infrastructure.",
      ]],
      ["Frontend Developer", "Freelance", "2022 – 2024", [
        "Built custom web applications for clients, from gathering requirements to deployment.",
        "Designed and integrated APIs and business logic for independent digital products.",
      ]],
    ],
    projects: [
      ["Twitter Bot", "twitter-lyrics-bot", "Scheduled posting bot for an account with 270k followers. Python, GitHub Actions."],
      ["Shipment Tracking Bot", "shipment-tracking-bot", "Checks a shipment every 5 minutes and sends Telegram alerts on changes. Node.js."],
      ["Gemini Chat API", "gemini-backend", "AI chat backend with streamed responses and image input. NestJS, Gemini API."],
      ["Cabus Burgers", "cabus-burgers", "Online ordering with an admin panel. Next.js, PostgreSQL, Prisma."],
    ],
    edu: [
      ["Systems Engineering, Universidad Tecnológica Nacional (UTN)", "2022 – Present"],
      ["Manual QA, Santex", "2026"],
      ["DEV xAcademy, Santex", "2024 – 2025"],
      ["Next.js Development, Udemy", "2024"],
      ["React.js Development, Udemy", "2023"],
      ["Argentina Programa, Ministry of Economy", "2022"],
    ],
    langs: "Spanish: native. English: B2 (Facultad de Lenguas, UNC).",
  },
  es: {
    title: "AI Automation Engineer | Desarrollador Fullstack",
    h: ["Resumen", "Habilidades", "Experiencia laboral", "Proyectos destacados", "Educación", "Idiomas"],
    summary:
      "Desarrollador enfocado en automatización e IA aplicada, y estudiante avanzado de Ingeniería en Sistemas. Construyo sistemas internos, integraciones de APIs y flujos en n8n que reemplazan trabajo manual, con TypeScript, Node.js, Next.js y PostgreSQL. Experiencia previa en desarrollo web y soporte IT.",
    skills: [
      ["Automatización e IA", skills.auto + ", integraciones con IA, optimización de flujos"],
      ["Backend y datos", skills.back],
      ["Frontend", skills.front],
      ["Lenguajes", skills.lang],
    ],
    jobs: [
      ["Fullstack Developer", "Oeste Gafas", "2025 – actualidad", [
        "Diseñé e implementé desde cero el sistema interno de ventas y stock que soporta la operación diaria: <b>más de 400 productos</b> y hasta <b>500 ventas mensuales</b>, con trazabilidad en tiempo real.",
        "Desarrollé APIs e integraciones entre sistemas para centralizar la información operativa, y optimicé flujos de trabajo con <b>n8n e IA</b>.",
        "Construí una API de pedidos que valida las ventas web, rechaza duplicados, actualiza el stock y revierte los cambios si algo falla.",
        "Diseño, desarrollo y mantengo las aplicaciones web del negocio con React, Next.js, TypeScript y PostgreSQL.",
      ]],
      ["Soporte IT", "Oeste Gafas", "2024", [
        "Resolví un promedio de <b>15 incidencias críticas semanales</b> y reduje los tiempos de inactividad del equipo en un <b>20%</b>.",
        "Asistí en la migración a nuevas herramientas y procesos digitales, y mantuve software, hardware e infraestructura.",
      ]],
      ["Frontend Developer", "Autónomo", "2022 – 2024", [
        "Desarrollé aplicaciones web a medida para clientes, desde el relevamiento de requerimientos hasta el despliegue.",
        "Diseñé e integré APIs y lógica de negocio para productos digitales independientes.",
      ]],
    ],
    projects: [
      ["Twitter Bot", "twitter-lyrics-bot", "Bot de publicación programada para una cuenta con 270 mil seguidores. Python, GitHub Actions."],
      ["Shipment Tracking Bot", "shipment-tracking-bot", "Consulta un envío cada 5 minutos y avisa los cambios por Telegram. Node.js."],
      ["Gemini Chat API", "gemini-backend", "Backend de chat con IA, con respuestas en streaming y entrada de imágenes. NestJS, Gemini API."],
      ["Cabus Burgers", "cabus-burgers", "Pedidos online con panel de administración. Next.js, PostgreSQL, Prisma."],
    ],
    edu: [
      ["Ingeniería en Sistemas de Información, Universidad Tecnológica Nacional (UTN)", "2022 – actualidad"],
      ["QA Manual, Santex", "2026"],
      ["DEV xAcademy, Santex", "2024 – 2025"],
      ["Next.js Development, Udemy", "2024"],
      ["React.js Development, Udemy", "2023"],
      ["Argentina Programa, Ministerio de Economía", "2022"],
    ],
    langs: "Español: nativo. Inglés: B2 (Facultad de Lenguas, UNC).",
  },
};

const row = (left, right) => `<div class="row"><span>${left}</span><span class="date">${right}</span></div>`;

const cvHtml = (lang, c) => `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>Hernán Arévalo - CV</title><style>
@page{size:A4;margin:12mm 15mm}*{box-sizing:border-box}
body{font:9.8pt/1.38 "Segoe UI",Arial,sans-serif;color:#1b1b1b;margin:0}
h1{font-size:22pt;margin:0;line-height:1.15}.title{font-size:13pt;margin:1mm 0 1.5mm}
a{color:#17653a;text-decoration:none}
h2{font-size:11pt;color:#17653a;border-bottom:1px solid #17653a;margin:3.6mm 0 1.6mm;break-after:avoid}
p{margin:0 0 1mm}ul{margin:.6mm 0 2mm;padding-left:5mm}.job{break-inside:avoid}
.row{display:flex;justify-content:space-between;gap:8mm}.date{white-space:nowrap}
</style><body><h1>Hernán Arévalo</h1><p class="title">${c.title}</p>
<p>${["Córdoba, Argentina", cvEmail, "+54 351 6148912"].filter(Boolean).join(" · ")}<br>
<a href="https://hernanarevalo.com.ar">hernanarevalo.com.ar</a> · <a href="https://www.linkedin.com/in/hernanarevalo">linkedin.com/in/hernanarevalo</a> · <a href="${github}">github.com/HernanArevalo</a></p>
<h2>${c.h[0]}</h2><p>${c.summary}</p>
<h2>${c.h[1]}</h2>${c.skills.map(([k, v]) => `<p><b>${k}:</b> ${v}</p>`).join("")}
<h2>${c.h[2]}</h2>${c.jobs.map(([r, co, d, pts]) => `<div class="job">${row(`<b>${r}</b>, ${co}`, d)}<ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul></div>`).join("")}
<h2>${c.h[3]}</h2>${c.projects.map(([n, repo, d]) => `<p><a href="${github}/${repo}"><b>${n}</b></a>: ${d}</p>`).join("")}
<h2>${c.h[4]}</h2>${c.edu.map(([e, d]) => row(e, d)).join("")}
<h2>${c.h[5]}</h2><p>${c.langs}</p></body></html>`;

const run = (name, html, args) => {
  const file = path.join(tmp, `${name}.html`);
  fs.writeFileSync(file, html);
  execFileSync(
    browser,
    ["--headless=new", "--disable-gpu", `--user-data-dir=${tmp}/profile`, ...args, pathToFileURL(file).href],
    { stdio: "ignore" },
  );
};

for (const [lang, c] of Object.entries(cvs)) {
  run(lang, cvHtml(lang, c), [
    "--no-pdf-header-footer",
    `--print-to-pdf=${path.resolve(`public/cv/hernan-arevalo-cv-${lang}.pdf`)}`,
  ]);
}

const photo = fs.readFileSync("public/profile-picture-2.jpg").toString("base64");
run(
  "og",
  `<!doctype html><meta charset="utf-8"><style>
body{margin:0;width:1200px;height:630px;background:#111;color:#fff;font-family:"Segoe UI",Arial,sans-serif;display:flex;align-items:center;gap:60px;padding:0 80px;box-sizing:border-box;overflow:hidden}
p{margin:0}.n{font-size:36px;color:#69E584;font-weight:600}.r{font-size:72px;font-weight:700;line-height:1.08;margin:14px 0}.s{font-size:32px;color:#CDCBD1}
img{width:340px;height:440px;object-fit:cover;border-radius:24px;flex:none}</style>
<div style="flex:1"><p class="n">Hernán Arévalo</p><p class="r">AI Automation Engineer</p><p class="s">&amp; Fullstack Developer</p></div>
<img src="data:image/jpeg;base64,${photo}">`,
  ["--hide-scrollbars", "--window-size=1200,630", `--screenshot=${path.resolve("src/app/opengraph-image.png")}`],
);

fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });
