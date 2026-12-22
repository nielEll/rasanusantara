/** Generates responsive WebP variants (640/1080) from the 1600px masters. */
import sharp from 'sharp'
import { readdir } from 'node:fs/promises'
import path from 'node:path'

const dir = path.resolve('public/images')
const files = (await readdir(dir)).filter(
  (file) => file.endsWith('.webp') && !/-\d+\.webp$/.test(file),
)

for (const file of files) {
  const name = path.basename(file, '.webp')
  const source = path.join(dir, file)
  for (const width of [640, 1080]) {
    await sharp(source)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 })
      .toFile(path.join(dir, `${name}-${width}.webp`))
  }
  console.log(`variants ready for ${name}`)
}
