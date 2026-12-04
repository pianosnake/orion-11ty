import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { concertDisplayDate, concertTime } from './src/utils/concert-date-time.js'

export default function (eleventyConfig) {
  eleventyConfig.addGlobalData('layout', 'layout.njk')
  // Short content hash of a file in src/, used to bust browser caches (e.g. site.css?v=abc123)
  eleventyConfig.addFilter('fileHash', (path) =>
    createHash('md5').update(readFileSync(`src${path}`)).digest('hex').slice(0, 10)
  )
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
