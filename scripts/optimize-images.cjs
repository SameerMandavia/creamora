const fs = require('fs')
const path = require('path')
const sharp = require('sharp')

const assetsDir = path.resolve(__dirname, '../src/assets')
const pngFiles = fs.readdirSync(assetsDir).filter((file) => file.toLowerCase().endsWith('.png'))

Promise.all(pngFiles.map(async (file) => {
  const input = path.join(assetsDir, file)
  const output = path.join(assetsDir, file.replace(/\.png$/i, '.webp'))
  await sharp(input).webp({ quality: 82, effort: 5 }).toFile(output)
  return output
})).then((outputs) => {
  console.log(`Optimized ${outputs.length} images to WebP.`)
}).catch((error) => {
  console.error(error)
  process.exitCode = 1
})
