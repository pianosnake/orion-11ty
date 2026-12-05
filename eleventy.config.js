import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { concertDisplayDate, concertTime } from './src/utils/concert-date-time.js'

export default function (eleventyConfig) {
  eleventyConfig.addGlobalData('layout', 'layout.njk')
  // Short content hash of a file in src/, used to bust browser caches (e.g. site.css?v=abc123)
  const fileHash = (path) =>
    createHash('md5').update(readFileSync(`src${path}`)).digest('hex').slice(0, 10)
  eleventyConfig.addFilter('fileHash', fileHash)
  // Surnames of a concert's composers, for compact program listings ("Mozart · Brahms")
  const surnameOverrides = {
    'Ralph Vaughan Williams': 'Vaughan Williams',
    'Nancy Van de Vate': 'Van de Vate',
    'Alberto Ginastera Pampeana': 'Ginastera',
    'Miguel de la Cerna': 'de la Cerna',
  }
  eleventyConfig.addFilter('composerSurnames', (program = []) => {
    const names = program
      .map(({ composer = '' }) => composer.replace(/\(.*?\)/g, '').split('/')[0].trim())
      .filter((name) => name && !/premiere|arias/i.test(name))
      .map((name) => surnameOverrides[name] ?? name.split(/\s+/).pop())
    return [...new Set(names)]
  })
    // Import map pointing every script under src/scripts at its fingerprinted URL, so scripts
  // that load other scripts (site.js -> music-player.js, ...) also pick up new versions.
  eleventyConfig.addFilter('scriptImportMap', () => {
    const files = readdirSync('src/scripts', { recursive: true })
      .map((file) => String(file).split('\\').join('/'))
      .filter((file) => file.endsWith('.js'))
    const imports = Object.fromEntries(
      files.map((file) => {
        const path = `/scripts/${file}`
        return [path, `${path}?v=${fileHash(path)}`]
      })
    )
    return JSON.stringify({ imports }, null, 2)
  })
    eleventyConfig.addFilter('json', (value) => JSON.stringify(value))
  eleventyConfig.addFilter('concertDisplayDate', concertDisplayDate)
  eleventyConfig.addFilter('concertTime', concertTime)

  eleventyConfig.addPassthroughCopy({ "src/favicon.ico": "favicon.ico" })
  eleventyConfig.addPassthroughCopy("src/images")
  eleventyConfig.addPassthroughCopy("src/styles")
  eleventyConfig.addPassthroughCopy("src/scripts")

  return {
    dir: {
      input: "src",
      output: "_site",
    }
  };
}
