// Genera el CV en inglés (PDF) y la imagen para redes: node design/build-assets.mjs
// El CV en español es un PDF aparte: public/cv/hernan-arevalo-cv-es.pdf
// El email sale de la variable de entorno CV_EMAIL. Sin ella no se toca el CV publicado;
// con CV_OUT=<archivo.pdf> se puede generar una vista previa sin email.
// Requiere Microsoft Edge (o definir BROWSER_PATH con otro Chromium).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const browser = process.env.BROWSER_PATH ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const cvEmail = process.env.CV_EMAIL;
const cvOut = process.env.CV_OUT ?? (cvEmail && "public/cv/hernan-arevalo-cv-en.pdf");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cv-"));
const photo = fs.readFileSync("public/profile-picture-2.jpg").toString("base64");

const github = "https://github.com/HernanArevalo";
const link = (url, text) => `<a href="${url}">${text}</a>`;
const cert = (id, text = "Certificate") => link(`https://drive.google.com/file/d/${id}/view`, text);
const row = (left, right) => `<div class="row"><span>${left}</span><span class="date">${right}</span></div>`;
const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;

const skills = [
  ["Automation & AI", "n8n, webhooks, scripting, LLM API integration, workflow optimization"],
  ["Languages", "TypeScript, JavaScript, Python"],
  ["Backend & data", "Node.js, REST APIs, PostgreSQL, Prisma, Supabase"],
  ["Frontend", "React, Next.js, Tailwind, Angular, React Native"],
  ["Tools & quality", "Docker, Git, GitHub, manual and automated QA"],
];

const jobs = [
  ["Fullstack Developer", "Oeste Gafas", "2025 – Present", [
    "Designed and built from scratch the sales and stock system behind daily operations: <b>400+ products and up to 500 sales a month</b>, in store and online.",
    "Built <b>APIs that automatically record online and external sales</b>, with API key authentication, data validation and stock updates.",
    "Automated workflows with <b>n8n and AI</b> to centralize operational data.",
    "Developed order status tracking, receipt uploads, a metrics dashboard and Excel export.",
    "Maintain the business's web applications with React, Next.js, TypeScript and PostgreSQL (Supabase).",
    `${link("https://oestegafas.com.ar", "Website")} · ${link(`${github}/oeste-admin-app`, "Admin system")}`,
  ]],
  ["IT Support", "Oeste Gafas", "2024", [
    "Resolved an average of 15 incidents a week and reduced team downtime by 20%.",
    "Took part in the migration to new tools and processes.",
  ]],
  ["Frontend Developer", "Freelance", "2022 – 2024", [
    "Built custom web applications, from gathering client requirements to deployment, including APIs and business logic.",
  ]],
];

const projects = [
  `<b>Cabus Burgers</b> · E-commerce and ordering system with React, PostgreSQL, Supabase and AI integration. ${link(`${github}/cabus-burgers`, "Repository")}`,
  `<b>Instituto Padre Juan Burón</b> · School web platform with React, Firebase and Google Auth. ${link(`${github}/blog-jardin-buron`, "Repository")}`,
];

const education = [
  ["<b>Systems Engineering</b> · <i>Universidad Tecnológica Nacional</i>", "2022 – Present"],
  [`<b>Manual QA & QA Automation</b> · Santex · ${cert("1nuVADeNkNkp8M1hWzH9Lu1x9aNQDWyVQ", "Certificate 1")} · ${cert("176VxjpClf2cMpxjW7dmyQJOU5c7cZ1RJ", "Certificate 2")}`, "2026"],
  [`<b>DEV xAcademy</b> · Santex · ${cert("1_ucLmxJRjm1zTGRmoBAIcHWu-dDgmxCf")}`, "2025"],
  [`<b>Next.js Development</b> · Udemy · ${cert("19O2_OVEzVQzrmSp-suXTaMkFXsvp3r3W")}`, "2024"],
  [`<b>React.js Development</b> · Udemy · ${cert("1xwRbP_LFqj7g8_EzZgcbrPGVq-HUBjFV")}`, "2023"],
  [`<b>Argentina Programa</b> · Ministry of Economy · ${cert("1EoQURhUePsACdSrBOFFZiXuseDt_zYHb")}`, "2022"],
];

const cvHtml = `<!doctype html><html lang="en"><meta charset="utf-8"><title>Hernán Arévalo - CV</title><style>
@page{size:A4;margin:14mm}*{box-sizing:border-box}
body{font:11pt/1.3 Calibri,Carlito,sans-serif;color:#000;margin:0}
header{display:flex;justify-content:space-between;align-items:center;margin-bottom:-2mm}
header img{width:29mm;height:29mm;border-radius:50%;object-fit:cover;object-position:50% 12%;margin-right:6mm}
h1{font-size:27pt;line-height:1;margin:0}.title{font-size:15pt;color:#2f6ba8;margin:0 0 1mm}
a{color:#2f6ba8;text-decoration:none}p{margin:0}
h2{font-size:13pt;line-height:1.2;color:#2f6ba8;border-bottom:1.2px solid #2f6ba8;margin:3.6mm 0 1.6mm;text-transform:uppercase}
ul{margin:0 0 1mm;padding-left:4mm}
.row{display:flex;justify-content:space-between;gap:8mm}.date{white-space:nowrap}.edu .row{margin-bottom:1mm}
</style><body><header><div><h1>Hernán Arévalo</h1><p class="title">AI Automation Engineer | Fullstack Developer</p>
<p>${["Córdoba, Argentina", "+54 351 6148912", cvEmail].filter(Boolean).join(" · ")}</p>
<p>${link("https://hernanarevalo.com.ar", "hernanarevalo.com.ar")} · ${link("https://linkedin.com/in/hernanarevalo", "linkedin.com/in/hernanarevalo")} · ${link(github, "github.com/HernanArevalo")}</p></div>
<img src="data:image/jpeg;base64,${photo}" alt=""></header>
<h2>Summary</h2><p>Fullstack Developer specialized in <b>process automation</b> and <b>AI integration</b> for business systems, with n8n, TypeScript, Node.js and PostgreSQL. I designed from scratch the sales and stock system that runs daily operations at Oeste Gafas. Advanced Systems Engineering student, trained in manual and automated QA.</p>
<h2>Skills</h2>${skills.map(([k, v]) => `<p><b>${k}:</b> ${v}</p>`).join("")}
<h2>Work experience</h2>${jobs.map(([role, company, date, points]) => row(`<b>${role}</b> · <i>${company}</i>`, date) + list(points)).join("")}
<h2>Selected projects</h2>${list(projects)}
<h2>Education and certifications</h2><div class="edu">${education.map(([e, d]) => row(e, d)).join("")}</div>
<h2>Languages</h2><p><b>Spanish:</b> native · <b>English:</b> B2, conversational (Universidad Nacional de Córdoba)</p></body></html>`;

const run = (name, html, args) => {
  const file = path.join(tmp, `${name}.html`);
  fs.writeFileSync(file, html);
  execFileSync(
    browser,
    ["--headless=new", "--disable-gpu", `--user-data-dir=${tmp}/profile`, ...args, pathToFileURL(file).href],
    { stdio: "ignore" },
  );
};

if (cvOut) {
  run("cv", cvHtml, ["--no-pdf-header-footer", `--print-to-pdf=${path.resolve(cvOut)}`]);
} else {
  console.warn("CV_EMAIL no está definida: el CV en inglés no se regeneró.");
}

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
