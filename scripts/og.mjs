// Link previews for the modlist pages.
//
// The site is a single-page app, so every URL is served the same index.html and a
// Discord or Twitter preview of /modlists/csvp would show the site-wide card. This
// writes a real dist/modlists/<slug>.html per list (GitHub Pages serves it at
// /modlists/<slug> with no redirect), carrying that list's
// title, blurb and a 1200x630 preview image, so link unfurlers (which do not run
// JavaScript) see the list. The browser still boots the same app from it.
//
// The preview image is the list's cover when that is an opaque landscape image
// (a finished lockup, like CSVP's). Otherwise the list's logo is laid over its hero
// art, darkened enough for the logo to read.
//
// og:image must be an absolute URL. The deploy workflow passes SITE_URL from
// actions/configure-pages; a local build falls back to the preview server.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'
import { modlists } from '../src/data/modlists.ts'

const W = 1200
const H = 630

const base = (process.env.VITE_BASE_PATH || '/').replace(/\/?$/, '/')
const siteUrl = (process.env.SITE_URL || `http://localhost:4173${base}`).replace(/\/?$/, '/')
if (!process.env.SITE_URL) console.log(`og: SITE_URL not set, previews point at ${siteUrl}`)

const SITE_NAME = 'The Modding Bungalo'
const pub = (path) => `public/${path}`

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

async function isFullImage(path) {
  const m = await sharp(path).metadata()
  if (m.width / m.height < 1.5) return false
  if (!m.hasAlpha) return true
  // An alpha channel that is fully opaque everywhere still counts as a full image.
  const { channels } = await sharp(path).stats()
  return channels[3].min === 255
}

async function previewImage(list) {
  const cover = pub(list.cover)
  if (await isFullImage(cover)) {
    return sharp(cover).resize(W, H, { fit: 'cover' }).flatten({ background: '#15181A' })
  }
  const bg = await sharp(pub(list.hero))
    .resize(W, H, { fit: 'cover' })
    .modulate({ brightness: 0.45 })
    .toBuffer()
  const logo = await sharp(pub(list.logo))
    .resize(Math.round(W * 0.7), Math.round(H * 0.7), { fit: 'inside' })
    .toBuffer()
  return sharp(bg).composite([{ input: logo, gravity: 'centre' }])
}

function tags({ title, description, url, image }) {
  return [
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:image:width" content="${W}" />`,
    `<meta property="og:image:height" content="${H}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ')
}

const shell = readFileSync('dist/index.html', 'utf8')

function page({ title, description, url, image }) {
  return shell
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace('</head>', `  ${tags({ title, description, url, image })}\n  </head>`)
}

mkdirSync('dist/og', { recursive: true })
mkdirSync('dist/modlists', { recursive: true })

for (const list of modlists) {
  const file = `og/${list.slug}.jpg`
  await (await previewImage(list)).jpeg({ quality: 85, mozjpeg: true }).toFile(`dist/${file}`)

  const route = `modlists/${list.slug}`
  writeFileSync(
    `dist/${route}.html`,
    page({
      title: `${list.fullName} | ${SITE_NAME}`,
      description: list.blurb,
      url: `${siteUrl}${route}`,
      image: `${siteUrl}${file}`,
    }),
  )
}

console.log(`og: wrote preview pages for ${modlists.length} modlists`)
