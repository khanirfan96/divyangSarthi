// Downloads every image in src/constant/images.js and writes compressed, resized WebP
// copies to public/img/<name>-<width>.webp (entries marked `raw` are copied unchanged to
// public/img/<name>.<ext>). Run with `npm run images` after changing the list.
// Images are never upscaled: a width larger than the original is written at the original size.

import { mkdir, writeFile } from 'node:fs/promises'
import sharp from 'sharp'
import { IMAGE_SOURCES, imagePath, rawImagePath } from '../src/constant/images.js'

const OUT_DIR = new URL('../public/', import.meta.url)
const QUALITY = 70

await mkdir(new URL('img/', OUT_DIR), { recursive: true })

const kib = (bytes) => `${(bytes / 1024).toFixed(1)} KiB`
const write = (path, data) => writeFile(new URL(path.slice(1), OUT_DIR), data)

let before = 0
let after = 0
for (const [name, { url, widths, raw }] of Object.entries(IMAGE_SOURCES)) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`)
  const input = Buffer.from(await res.arrayBuffer())
  before += input.length

  if (raw) {
    after += input.length
    await write(rawImagePath(name), input)
    console.log(`${name}: copied (${kib(input.length)})`)
    continue
  }

  for (const width of widths) {
    const output = await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 6, smartSubsample: true })
      .toBuffer()
    after += output.length
    await write(imagePath(name, width), output)
    console.log(`${name}-${width}: ${kib(input.length)} -> ${kib(output.length)}`)
  }
}
console.log(`\nOriginals ${(before / 1024).toFixed(0)} KiB; all generated files ${(after / 1024).toFixed(0)} KiB`)
