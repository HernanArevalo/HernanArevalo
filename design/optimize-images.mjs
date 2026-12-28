// Regenera las imágenes de la web desde los originales: node design/optimize-images.mjs
import sharp from "sharp";
const names = ["oeste-gafas-admin", "cabus-burger", "twitter-bot", "buron-app", "pader", "melvin"];
for (const name of names) {
  const out = await sharp(`design/original-images/${name}.png`)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(`public/projects/${name}.webp`);
  console.log(name, `${Math.round(out.size / 1024)} KB`);
}
