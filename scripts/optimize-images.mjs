/**
 * One-off asset pipeline: converts the curated JPG source photos in
 * public/images to WebP, writes intrinsic dimensions + a tiny blurred
 * placeholder into src/data/imageMeta.json, then removes the JPG sources.
 *
 * Run with: node scripts/optimize-images.mjs
 */
import sharp from 'sharp'
import { readdir, readFile, unlink, writeFile } from 'node:fs/promises'
import path from 'node:path'

const dir = path.resolve('public/images')
const metaFile = path.resolve('src/data/imageMeta.json')
const files = (await readdir(dir)).filter((file) => /\.jpe?g$/i.test(file))

let existing = {}
try {
  existing = JSON.parse(await readFile(metaFile, 'utf8'))
} catch {
  existing = {}
}

const meta = { ...existing }

for (const file of files) {
  const name = path.basename(file, path.extname(file))
  const source = path.join(dir, file)
  const target = path.join(dir, `${name}.webp`)

  const image = sharp(source).rotate()
  const { width, height } = await image.metadata()
  const longEdge = Math.max(width, height)
  const resized =
    longEdge > 1600
      ? image.resize({ width: width >= height ? 1600 : undefined, height: height > width ? 1600 : undefined })
      : image

  await resized.webp({ quality: 82, effort: 5 }).toFile(target)

  const blur = await sharp(source)
    .resize(24, 24, { fit: 'inside' })
    .webp({ quality: 32 })
    .toBuffer()

  meta[name] = {
    width,
    height,
    blur: `data:image/webp;base64,${blur.toString('base64')}`,
  }

  await unlink(source)
  console.log(`optimised ${name}.webp (${width}x${height})`)
}

await writeFile(metaFile, `${JSON.stringify(meta, null, 2)}\n`)
console.log(`wrote ${path.relative(process.cwd(), metaFile)}`)
