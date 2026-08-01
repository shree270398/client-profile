const fs = require('fs')
const path = require('path')

const ROOT = path.join(__dirname, '..')
const PUBLIC = path.join(ROOT, 'public', 'assets')

const delay = (ms) => new Promise((r) => setTimeout(r, ms))

const manifest = []

async function download(url, dest, minBytes = 1000) {
  const res = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': 'DineshKhatiPortfolio/1.0 (personal website build)' } })
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`)
  const buf = Buffer.from(await res.arrayBuffer())
  if (buf.length < minBytes) throw new Error(`too small (${buf.length}B) for ${url}`)
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  fs.writeFileSync(dest, buf)
  return buf.length
}

async function commonsThumb(query) {
  const api =
    'https://commons.wikimedia.org/w/api.php?action=query&generator=search' +
    `&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&gsrlimit=8` +
    '&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=1200&format=json&formatversion=2'
  const res = await fetch(api, { headers: { 'User-Agent': 'DineshKhatiPortfolio/1.0 (personal website build)' } })
  const text = await res.text()
  if (text.includes('too many requests') || res.status === 429) throw new Error('RATELIMIT')
  const data = JSON.parse(text)
  const bad = /logo|diagram|map|chart|drawing|icon|emblem|flag|coat|seal|plan|blueprint|symbol|graph|infographic|poster|banner|company|wikipedia|logo_|_logo/i
  const pages = data?.query?.pages || []
  const cands = pages
    .filter((p) => p.imageinfo?.[0]?.mime === 'image/jpeg')
    .filter((p) => !bad.test(p.title))
  if (!cands.length) throw new Error(`no jpeg candidate for "${query}"`)
  const best = cands[0]
  return { url: best.imageinfo[0].thumburl || best.imageinfo[0].url, title: best.title }
}

async function fetchSample(destRel, query, maxRetries = 4) {
  const dest = path.join(PUBLIC, destRel)
  if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) { manifest.push({ dest: destRel, source: 'kept-existing', bytes: fs.statSync(dest).size }); return }
  let lastErr
  for (let i = 0; i < maxRetries; i++) {
    try {
      const { url, title } = await commonsThumb(query)
      const bytes = await download(url, dest)
      manifest.push({ dest: destRel, source: url, sourceFile: title, bytes })
      return
    } catch (e) {
      lastErr = e
      const rate = e.message === 'RATELIMIT'
      await delay(rate ? 60_000 : 6_000)
    }
  }
  const seed = destRel.replace(/[^a-z0-9]/gi, '-')
  const fallback = `https://picsum.photos/seed/${seed}/1200/800`
  const bytes = await download(fallback, dest)
  manifest.push({ dest: destRel, source: fallback, sourceFile: 'picsum fallback', bytes, fallback: true })
}

async function fetchDirect(destRel, url, minBytes = 1000) {
  const dest = path.join(PUBLIC, destRel)
  if (fs.existsSync(dest) && fs.statSync(dest).size > minBytes) { manifest.push({ dest: destRel, source: 'kept-existing', bytes: fs.statSync(dest).size }); return }
  let lastErr
  for (let i = 0; i < 5; i++) {
    try {
      const bytes = await download(url, dest, minBytes)
      manifest.push({ dest: destRel, source: url, bytes })
      return
    } catch (e) {
      lastErr = e
      await delay(e.message.includes('429') ? 60_000 : 5_000)
    }
  }
  throw lastErr
}

const ORG_LOGO = {
  'organizations/logo-1.svg': 'https://upload.wikimedia.org/wikipedia/commons/8/8e/Tata_logo.svg',
  'organizations/logo-2.svg': 'https://upload.wikimedia.org/wikipedia/en/0/0e/Reliance_Industries.svg',
  'organizations/logo-3.svg': 'https://commons.wikimedia.org/wiki/Special:FilePath/Infosys_logo.svg',
  'organizations/logo-4.jpg': 'https://commons.wikimedia.org/wiki/Special:FilePath/TCS-logo.jpg',
  'organizations/logo-5.svg': 'https://upload.wikimedia.org/wikipedia/commons/8/89/Mahindra_logo.svg',
  'organizations/logo-6.svg': 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Adani_logo_2012.svg',
  'organizations/logo-7.svg': 'https://commons.wikimedia.org/wiki/Special:FilePath/Wipro_Primary_Logo_Color_RGB.svg',
  'organizations/logo-8.svg': 'https://upload.wikimedia.org/wikipedia/commons/4/43/Cognizant_logo_2022.svg',
  'organizations/logo-9.svg': 'https://upload.wikimedia.org/wikipedia/commons/b/be/Cipla_logo.svg',
  'organizations/logo-10.svg': 'https://upload.wikimedia.org/wikipedia/en/a/a1/Larsen%26Toubro_logo.svg',
}

const PROFILE_PICS = {
  'profile/portrait.jpg': 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=900&h=1100&fit=crop&q=80',
  'profile/portrait-alt.jpg': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&h=1100&fit=crop&q=80',
}

const PHOTOS = [
  ['projects/education-village.jpg', 'school children classroom india'],
  ['projects/digital-classrooms.jpg', 'computer lab school students india'],
  ['projects/mobile-health.jpg', 'health camp india medical'],
  ['projects/clean-water.jpg', 'hand pump water village india'],
  ['projects/clean-energy.jpg', 'solar panel india village'],
  ['projects/skill-centers.jpg', 'vocational training workshop india'],
  ['projects/women-livelihood.jpg', 'self help group women india'],
  ['projects/afforestation.jpg', 'tree plantation sapling india'],
  ['work/field-visit.jpg', 'village india community people'],
  ['work/classroom.jpg', 'teacher classroom india school'],
  ['work/health-camp.jpg', 'medical camp india'],
  ['work/plantation.jpg', 'tree plantation volunteers india'],
  ['work/meeting.jpg', 'meeting room india discussion'],
  ['work/ceremony.jpg', 'inauguration ceremony india'],
  ['work/inspect.jpg', 'engineer inspection construction site'],
  ['work/office.jpg', 'office meeting laptop team india'],
  ['gallery/education/classroom.jpg', 'students classroom india'],
  ['gallery/education/library.jpg', 'library children books india'],
  ['gallery/healthcare/checkup.jpg', 'health checkup india'],
  ['gallery/healthcare/vaccination.jpg', 'vaccination india children'],
  ['gallery/environment/plantation.jpg', 'tree plantation india'],
  ['gallery/environment/energy.jpg', 'solar energy india'],
  ['gallery/volunteering/volunteer-day.jpg', 'volunteers india community service'],
  ['gallery/volunteering/blood-donation.jpg', 'blood donation camp india'],
  ['gallery/women-empowerment/bootcamp.jpg', 'women training india computer'],
  ['gallery/women-empowerment/shg.jpg', 'self help group india women'],
  ['gallery/skill-development/training.jpg', 'vocational training youth india'],
  ['gallery/skill-development/counselling.jpg', 'career counselling students india'],
  ['gallery/rural-development/solar-grid.jpg', 'solar panel village india'],
  ['gallery/rural-development/digital-village.jpg', 'digital technology rural india'],
  ['gallery/events/csr-summit.jpg', 'conference summit india audience'],
  ['gallery/events/conclave.jpg', 'business conference india'],
  ['gallery/awards/national-award.jpg', 'award ceremony india'],
  ['gallery/awards/leadership.jpg', 'leadership award ceremony'],
]

async function main() {
  console.log('— fetching organization logos —')
  for (const [dest, url] of Object.entries(ORG_LOGO)) {
    await fetchDirect(dest, url)
    await delay(2000)
  }

  console.log('— fetching profile pictures —')
  for (const [dest, url] of Object.entries(PROFILE_PICS)) {
    await fetchDirect(dest, url)
    await delay(1000)
  }

  console.log('— fetching topical sample photos (Commons, paced) —')
  for (const [dest, query] of PHOTOS) {
    await fetchSample(dest, query)
    await delay(2500)
  }

  fs.writeFileSync(path.join(ROOT, 'scripts', 'asset-manifest.json'), JSON.stringify(manifest, null, 2))
  console.log('Done. Downloaded ' + manifest.length + ' files. Manifest at scripts/asset-manifest.json')
}

main().catch((e) => { console.error('FATAL', e); process.exit(1) })
