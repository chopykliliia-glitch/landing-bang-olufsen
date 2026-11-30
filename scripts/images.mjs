// Генерує AVIF + WebP + JPEG у кількох ширинах з вихідників у src/assets/images-src
// (вихідники — експорт вузлів з Figma у 2x). Запуск: npm run images
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = 'src/assets/images-src';
const OUT_DIR = 'src/assets/images';

// Ширини залежать від імені файлу: 1x і 2x для того місця, де картинка показується.
// Перший збіг виграє, тому вужчі кадри (-sm) стоять вище.
const PRESETS = [
  { test: /^hero-landscape$/, widths: [1280, 1920, 2560] }, // десктоп, на всю ширину
  { test: /^hero-portrait$/, widths: [640, 860, 1214] }, // мобільний / планшет (art direction)
  { test: /^banner-/, widths: [720, 1080, 1440] }, // повноширинний банер
  { test: /^product-.+-sm$/, widths: [280, 560] }, // картка на 320
  { test: /^product-/, widths: [600, 1200] }, // картка 324 (десктоп) / 600 (планшет)
  { test: /^category-.+-sm$/, widths: [130, 260] }, // квадрат 130 на 320
  { test: /^category-/, widths: [498, 996] }, // 498×324 на десктопі
];

const FORMATS = {
  avif: (img) => img.avif({ quality: 55, effort: 6 }),
  webp: (img) => img.webp({ quality: 80 }),
  jpg: (img) => img.jpeg({ quality: 80, mozjpeg: true }),
};

await mkdir(OUT_DIR, { recursive: true });

const files = (await readdir(SRC_DIR)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));

for (const file of files) {
  const name = path.parse(file).name;
  const preset = PRESETS.find((p) => p.test.test(name));
  if (!preset) {
    console.warn(`! ${file}: немає пресету, пропущено`);
    continue;
  }

  for (const width of preset.widths) {
    for (const [ext, encode] of Object.entries(FORMATS)) {
      const out = path.join(OUT_DIR, `${name}-${width}.${ext}`);
      await encode(
        sharp(path.join(SRC_DIR, file)).resize({ width, withoutEnlargement: true }),
      ).toFile(out);
    }
  }
  console.log(`✓ ${file}`);
}
