const sharp = require("sharp");
const fs = require("fs");
const path = "./public/assets/images/t001-nova";

(async () => {
  for (const file of fs.readdirSync(path).filter(f => /^Coach.*\.jpg$/i.test(f))) {
    const input = `${path}/${file}`;
    const output = `${path}/${file.replace(/\.jpg$/i, ".webp")}`;

    await sharp(input)
      .resize({ width: 1000, height: 1500, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 85, effort: 6 })
      .toFile(output);

    console.log(`Created: ${output} - ${Math.round(fs.statSync(output).size / 1024)} KB`);
  }
})().catch(console.error);
