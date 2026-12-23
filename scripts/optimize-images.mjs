/**
 * Generates responsive AVIF + WebP variants of the site's raster images into
 * public/img/. Re-run after adding or replacing a source image:
 *   node scripts/optimize-images.mjs
 * The originals in public/ stay as <img src> fallbacks (and og.jpg is untouched).
 */
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const PUB = join(ROOT, 'public')
const OUT = join(PUB, 'img')

// [source path in public/, output name, widths, formats]
const JOBS = [
  ['portrait-alireza.jpg', 'portrait', [400, 800], ['webp', 'avif']],
  ['photo_2026-05-08_09-04-19.jpg', 'server-room', [640, 960], ['webp', 'avif']],
  ['gaming-pc.jpeg', 'gaming-pc', [640, 1000, 1600], ['webp', 'avif']],
  ['projects/elite-vask.webp', 'elite-vask', [720, 1440], ['webp', 'avif']],
  ['projects/mak-painting.webp', 'mak-painting', [720, 1440], ['webp', 'avif']],
  ['projects/kestro.webp', 'kestro', [720, 1440], ['webp', 'avif']],
  ['cartoon-alireza.webp', 'cartoon', [400, 800], ['webp']],
]

await mkdir(OUT, { recursive: true })
for (const [src, name, widths, formats] of JOBS) {
  const input = join(PUB, src)
  const meta = await sharp(input).metadata()
  for (const w of widths) {
    const width = Math.min(w, meta.width)
    for (const f of formats) {
      const img = sharp(input).resize({ width, withoutEnlargement: true })
      const file = join(OUT, `${name}-${w}.${f}`)
      if (f === 'avif') await img.avif({ quality: 52, effort: 5 }).toFile(file)
      else await img.webp({ quality: 78, effort: 5 }).toFile(file)
    }
  }
  console.log('✓', name, `${meta.width}x${meta.height}`)
}
