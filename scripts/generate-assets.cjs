const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '../public')

const F = 'Sora, Inter, system-ui, -apple-system, sans-serif'
const NAME = 'Dinesh P Khati'
const INITIALS = 'DP'

const palettes = {
  navy: ['#0a1526', '#16304f', '#3f78b1'],
  forest: ['#0a2418', '#1a633f', '#4fb57c'],
  emerald: ['#052e2b', '#0d9488', '#34d399'],
  steel: ['#0f2039', '#2f5f94', '#96badc'],
  deep: ['#071a2e', '#234064', '#6396c7'],
  moss: ['#102b20', '#1f7b4c', '#85d2a5'],
  teal: ['#0b3b44', '#0e7490', '#5eead4'],
  pine: ['#0c2418', '#175034', '#2d9a60'],
}

function gradient(id, colors, angle = 135) {
  return `<linearGradient id="${id}" x1="0%" y1="0%" x2="100%" y2="100%">
  <stop offset="0%" stop-color="${colors[0]}"/>
  <stop offset="55%" stop-color="${colors[1]}"/>
  <stop offset="100%" stop-color="${colors[2]}"/>
</linearGradient>`
}

function glowDecor(accent) {
  return `
  <circle cx="88%" cy="10%" r="220" fill="none" stroke="${accent}" stroke-opacity="0.18" stroke-width="1.5"/>
  <circle cx="88%" cy="10%" r="300" fill="none" stroke="${accent}" stroke-opacity="0.12" stroke-width="1.5"/>
  <circle cx="6%" cy="92%" r="160" fill="${accent}" opacity="0.08"/>
  <circle cx="12%" cy="12%" r="6" fill="${accent}" opacity="0.35"/>
  <circle cx="18%" cy="20%" r="3" fill="${accent}" opacity="0.25"/>
  <circle cx="80%" cy="82%" r="5" fill="${accent}" opacity="0.3"/>
  <circle cx="70%" cy="88%" r="3" fill="${accent}" opacity="0.2"/>`
}

function pattern() {
  return `<path d="M0 0h40v40H0z" fill="none" stroke="#ffffff" stroke-opacity="0.05"/>`
}

// ---------- Scene drawing helpers ----------
function person(cx, cy, s = 1, fill = '#ffffff', opacity = 0.88) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})" opacity="${opacity}" fill="${fill}">
  <circle cy="-34" r="15"/>
  <rect x="-19" y="-14" width="38" height="52" rx="14"/>
</g>`
}

const scenes = {
  fieldVisit: (a, c0) => `
    <rect x="170" y="400" width="190" height="200" rx="10" fill="#ffffff" opacity="0.10" stroke="#ffffff" stroke-opacity="0.25" stroke-width="2"/>
    <path d="M150 410 L265 330 L380 410 Z" fill="#ffffff" opacity="0.10" stroke="#ffffff" stroke-opacity="0.25" stroke-width="2"/>
    <rect x="240" y="470" width="50" height="130" rx="6" fill="#ffffff" opacity="0.14"/>
    <circle cx="700" cy="520" r="14" fill="${a}" opacity="0.55"/>
    <circle cx="700" cy="560" r="26" fill="#ffffff" opacity="0.12"/>
    ${person(760, 500, 1.6)}
    <rect x="800" y="470" width="34" height="46" rx="6" fill="#ffffff" opacity="0.9"/>
    <rect x="808" y="480" width="18" height="26" rx="3" fill="${c0}" opacity="0.5"/>
    <path d="M600 700 q-30 -70 40 -70" stroke="#ffffff" stroke-opacity="0.6" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  classroom: (a) => `
    <rect x="150" y="330" width="330" height="150" rx="14" fill="#ffffff" opacity="0.10" stroke="#ffffff" stroke-opacity="0.3" stroke-width="2.5"/>
    <rect x="180" y="360" width="270" height="90" rx="8" fill="#ffffff" opacity="0.16"/>
    <path d="M200 430 l30 -40 l24 30 l22 -50 l34 60" stroke="${a}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>
    ${person(560, 500, 1.7)}
    <path d="M600 460 l70 -30" stroke="${a}" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
    ${[720, 850, 980].map((x) => `
      <g>
        <rect x="${x - 70}" y="560" width="140" height="44" rx="10" fill="#ffffff" opacity="0.10" stroke="#ffffff" stroke-opacity="0.25" stroke-width="2"/>
        <circle cx="${x - 30}" cy="540" r="13" fill="#ffffff" opacity="0.8"/>
        <circle cx="${x + 30}" cy="540" r="13" fill="#ffffff" opacity="0.8"/>
      </g>`).join('')}`,
  healthCamp: (a) => `
    <path d="M520 300 v90 h90 v50 h-90 v90 h-50 v-90 h-90 v-50 h90 v-90 Z" fill="#ffffff" opacity="0.10" stroke="${a}" stroke-width="6" stroke-opacity="0.9"/>
    <circle cx="520" cy="420" r="130" fill="none" stroke="#ffffff" stroke-opacity="0.16" stroke-width="3"/>
    ${person(700, 480, 1.7)}
    <circle cx="712" cy="472" r="9" fill="${a}" opacity="0.9"/>
    <path d="M740 480 q40 30 20 80" stroke="${a}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.85"/>
    <g transform="translate(860 480)">
      <circle cy="-26" r="14" fill="#ffffff" opacity="0.85"/>
      <rect x="-16" y="-8" width="32" height="42" rx="12" fill="#ffffff" opacity="0.85"/>
    </g>
    <rect x="300" y="600" width="240" height="34" rx="10" fill="#ffffff" opacity="0.1"/>`,
  plantation: (a) => `
    <path d="M640 470 l0 -60" stroke="#8b5e34" stroke-width="14" stroke-linecap="round"/>
    <circle cx="640" cy="400" r="46" fill="#ffffff" opacity="0.22"/>
    <circle cx="640" cy="380" r="38" fill="${a}" opacity="0.5"/>
    <circle cx="620" cy="412" r="26" fill="#ffffff" opacity="0.14"/>
    ${person(430, 560, 1.6)}
    <rect x="355" y="540" width="150" height="14" rx="7" transform="rotate(24 430 545)" fill="#ffffff" opacity="0.75"/>
    <path d="M820 700 q-20 -90 70 -90" stroke="#ffffff" stroke-opacity="0.5" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="1040" cy="220" r="60" fill="#ffffff" opacity="0.12"/>`,
  meeting: (a) => `
    <rect x="230" y="170" width="640" height="150" rx="16" fill="#ffffff" opacity="0.10" stroke="#ffffff" stroke-opacity="0.3" stroke-width="2.5"/>
    <circle cx="550" cy="245" r="34" fill="${a}" opacity="0.4"/>
    <rect x="400" y="225" width="40" height="80" rx="6" fill="#ffffff" opacity="0.5"/>
    <rect x="470" y="240" width="40" height="65" rx="6" fill="#ffffff" opacity="0.5"/>
    <rect x="540" y="255" width="40" height="50" rx="6" fill="#ffffff" opacity="0.5"/>
    <rect x="610" y="235" width="40" height="70" rx="6" fill="#ffffff" opacity="0.5"/>
    <rect x="180" y="560" width="820" height="40" rx="14" fill="#ffffff" opacity="0.16"/>
    ${[330, 600, 870].map((x) => `
      <g>
        <circle cx="${x}" cy="500" r="16" fill="#ffffff" opacity="0.85"/>
        <rect x="${x - 22}" y="516" width="44" height="46" rx="12" fill="#ffffff" opacity="0.85"/>
      </g>`).join('')}`,
  ceremony: (a) => `
    <path d="M400 640 L400 260" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.85"/>
    <path d="M400 265 L560 300 L400 335 Z" fill="${a}" opacity="0.9"/>
    <rect x="520" y="520" width="190" height="90" rx="10" fill="#ffffff" opacity="0.10" stroke="#ffffff" stroke-opacity="0.3" stroke-width="2.5"/>
    ${person(615, 430, 1.7)}
    ${[250, 330, 700, 800, 900].map((x) => `
      <circle cx="${x}" cy="620" r="12" fill="#ffffff" opacity="0.6"/>`).join('')}
    <circle cx="1010" cy="260" r="70" fill="#ffffff" opacity="0.1"/>`,
  inspect: (a) => `
    <rect x="760" y="330" width="300" height="220" rx="14" fill="#ffffff" opacity="0.10" stroke="#ffffff" stroke-opacity="0.3" stroke-width="2.5"/>
    <rect x="790" y="380" width="50" height="120" rx="6" fill="#ffffff" opacity="0.55"/>
    <rect x="860" y="410" width="50" height="90" rx="6" fill="#ffffff" opacity="0.55"/>
    <rect x="930" y="360" width="50" height="140" rx="6" fill="${a}" opacity="0.7"/>
    <path d="M790 520 q30 -40 60 -20 q30 20 60 -50 q20 -30 50 -10" stroke="${a}" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.85"/>
    ${person(420, 470, 1.8)}
    <path d="M500 450 l90 -40" stroke="${a}" stroke-width="7" stroke-linecap="round" opacity="0.85"/>`,
  office: (a) => `
    <rect x="700" y="440" width="300" height="22" rx="8" fill="#ffffff" opacity="0.7"/>
    <rect x="700" y="340" width="300" height="110" rx="10" fill="#ffffff" opacity="0.10" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2.5"/>
    <circle cx="850" cy="395" r="26" fill="${a}" opacity="0.5"/>
    <rect x="500" y="470" width="60" height="120" rx="10" fill="#ffffff" opacity="0.55"/>
    <rect x="770" y="640" width="180" height="16" rx="8" fill="#ffffff" opacity="0.16"/>
    ${person(460, 480, 1.7)}`,
}

// ---------- Photo cover (project + gallery containers) ----------
function cover(palette, title, subtitle, tag, scene) {
  const [c0, c1, c2] = palettes[palette]
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
<defs>${gradient('g', [c0, c1, c2], 130)}
<filter id="b"><feGaussianBlur stdDeviation="60"/></filter>
<linearGradient id="scrim" x1="0%" y1="0%" x2="0%" y2="100%">
  <stop offset="45%" stop-color="#000000" stop-opacity="0"/>
  <stop offset="100%" stop-color="#050d1c" stop-opacity="0.9"/>
</linearGradient>
</defs>
<rect width="1200" height="800" fill="url(#g)"/>
<g opacity="0.05">${pattern()}</g>
<circle cx="960" cy="140" r="130" fill="${c2}" filter="url(#b)" opacity="0.4"/>
<circle cx="140" cy="680" r="170" fill="${c1}" filter="url(#b)" opacity="0.35"/>
${scene ? scenes[scene](c2, c0) : ''}
<ellipse cx="600" cy="730" rx="500" ry="40" fill="#ffffff" opacity="0.07"/>
<rect width="1200" height="800" fill="url(#scrim)"/>
<rect x="44" y="44" width="150" height="44" rx="22" fill="#ffffff" opacity="0.16" stroke="#ffffff" stroke-opacity="0.25"/>
<text x="119" y="71" text-anchor="middle" font-family="${F}" font-size="19" font-weight="600" letter-spacing="4" fill="#ffffff">${tag.toUpperCase()}</text>
<text x="72" y="610" font-family="${F}" font-size="50" font-weight="700" fill="#ffffff">${title}</text>
<text x="72" y="650" font-family="${F}" font-size="24" font-weight="400" fill="#dbe7f2">${subtitle}</text>
<text x="1150" y="772" text-anchor="end" font-family="${F}" font-size="17" fill="#ffffff" opacity="0.6">Sample photo — replace with original</text>
</svg>`
}

// ---------- Sample profile headshot ----------
function headshot(variant) {
  const light = variant === 'light'
  const suit = '#16304f'
  const suitShade = '#0f243c'
  const shirt = '#f6f8fb'
  const skin = '#c98d5f'
  const skinShade = '#b57849'
  const lip = '#9c5a39'
  const hair = '#2b2118'
  const dark = '#1f2937'
  const bg1 = light ? '#eef3f8' : '#0a1526'
  const bg2 = light ? '#dbe5ee' : '#12304f'
  const caption = light ? '#5c89ba' : '#96badc'
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1100" viewBox="0 0 900 1100">
<defs>
<linearGradient id="studio" x1="0%" y1="0%" x2="100%" y2="100%">
  <stop offset="0%" stop-color="${bg1}"/>
  <stop offset="100%" stop-color="${bg2}"/>
</linearGradient>
<radialGradient id="glow" cx="50%" cy="42%" r="50%">
  <stop offset="0%" stop-color="#34d399" stop-opacity="0.32"/>
  <stop offset="100%" stop-color="#34d399" stop-opacity="0"/>
</radialGradient>
</defs>
<rect width="900" height="1100" fill="url(#studio)"/>
<circle cx="450" cy="500" r="400" fill="url(#glow)"/>
<circle cx="450" cy="480" r="330" fill="none" stroke="#ffffff" stroke-opacity="${light ? 0.5 : 0.08}" stroke-width="2"/>
<circle cx="450" cy="480" r="300" fill="none" stroke="#1f7b4c" stroke-opacity="${light ? 0.25 : 0.18}" stroke-width="1.5"/>

<path d="M120 1100 L120 860 Q120 750 295 712 Q430 682 450 682 Q470 682 605 712 Q780 750 780 860 L780 1100 Z" fill="${suit}"/>
<path d="M295 712 Q430 682 450 682 Q470 682 605 712 L605 790 Q530 762 450 762 Q370 762 295 790 Z" fill="#ffffff" opacity="0.06"/>
<path d="M120 862 Q120 752 295 714 L330 780 Q260 800 230 900 L230 1100 Z" fill="${suitShade}"/>
<path d="M780 862 Q780 752 605 714 L570 780 Q640 800 670 900 L670 1100 Z" fill="${suitShade}"/>
<path d="M432 690 L468 690 L450 806 Z" fill="${shirt}"/>
<path d="M408 692 L450 692 L452 752 L444 700 Z" fill="${shirt}"/>
<path d="M492 692 L450 692 L448 752 L456 700 Z" fill="${shirt}"/>
<path d="M444 706 L456 706 L453 804 L447 804 Z" fill="#1f7b4c"/>
<path d="M445 706 L455 706 L452 726 L448 726 Z" fill="#34d399"/>

<rect x="422" y="596" width="56" height="100" rx="22" fill="${skin}"/>
<ellipse cx="450" cy="470" rx="98" ry="116" fill="${skin}"/>
<circle cx="352" cy="466" r="18" fill="${skin}"/>
<circle cx="548" cy="466" r="18" fill="${skin}"/>
<path d="M350 462 Q340 340 450 344 Q560 340 550 462 Q528 400 450 408 Q372 400 350 462 Z" fill="${hair}"/>
<path d="M350 462 Q342 396 372 372 L386 358 Q334 396 340 462 Z" fill="${hair}"/>
<path d="M550 462 Q558 396 528 372 L514 358 Q566 396 560 462 Z" fill="${hair}"/>

<path d="M396 446 Q418 436 440 446" stroke="${dark}" stroke-width="5.5" stroke-linecap="round" fill="none"/>
<path d="M460 446 Q482 436 504 446" stroke="${dark}" stroke-width="5.5" stroke-linecap="round" fill="none"/>
<ellipse cx="412" cy="466" rx="9.5" ry="6" fill="${dark}"/>
<ellipse cx="488" cy="466" rx="9.5" ry="6" fill="${dark}"/>
<circle cx="414" cy="463" r="2.6" fill="#ffffff"/>
<circle cx="490" cy="463" r="2.6" fill="#ffffff"/>
<path d="M450 480 Q458 502 448 516" stroke="${skinShade}" stroke-width="4.5" stroke-linecap="round" fill="none"/>
<path d="M426 548 Q450 564 474 548" stroke="${lip}" stroke-width="5" stroke-linecap="round" fill="none"/>

<text x="450" y="1042" text-anchor="middle" font-family="${F}" font-size="21" fill="${caption}">Sample profile photo — replace with original</text>
</svg>`
}

function ogCover() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>${gradient('og', ['#0a1526', '#16304f', '#1f7b4c'], 120)}</defs>
<rect width="1200" height="630" fill="url(#og)"/>
<circle cx="1040" cy="90" r="180" fill="#34d399" opacity="0.18"/>
<circle cx="120" cy="560" r="220" fill="#3f78b1" opacity="0.2"/>
<text x="90" y="240" font-family="${F}" font-size="20" font-weight="600" letter-spacing="8" fill="#4fb57c">CSR &amp; SUSTAINABILITY</text>
<text x="88" y="330" font-family="${F}" font-size="72" font-weight="700" fill="#ffffff">${NAME}</text>
<text x="90" y="400" font-family="${F}" font-size="30" font-weight="400" fill="#c3d8ec">Leadership · Social Impact · Measurable Change</text>
<rect x="90" y="450" width="90" height="4" rx="2" fill="#34d399"/>
</svg>`
}

// ---------- Organisation logo lockups ----------
const iconPath = {
  ring: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.6"/>',
  flame: '<path d="M12 3c3 4 6 6 6 10a6 6 0 11-12 0c0-2 1-4 3-6 0 2 1 3 2 3-1-2-1-4 1-7z"/>',
  infinity: '<path d="M8 16c-2.2 0-4-1.8-4-4s1.8-4 4-4c3 0 4.5 8 8 8 2.2 0 4-1.8 4-4s-1.8-4-4-4c-3 0-4.5 8-8 8z"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  rise: '<path d="M4 17l5-6 4 4 6-9"/><path d="M14 6h5v5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 17l9 5 9-5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  diamond: '<path d="M12 3l7 9-7 9-7-9z"/>',
}

const orgs = [
  ['Tata', 'Steel · Auto · Consumer', '#4A6FA5', 'ring'],
  ['Reliance', 'Energy · Telecom · Retail', '#E4572E', 'flame'],
  ['Infosys', 'Technology & Consulting', '#00A3E0', 'infinity'],
  ['TCS', 'Global IT Services', '#7C5CBF', 'grid'],
  ['Mahindra', 'Automotive · Farm · Aero', '#D7263D', 'rise'],
  ['Adani', 'Ports · Renewables · Infra', '#0E9594', 'sun'],
  ['Wipro', 'Technology Services', '#2E933C', 'target'],
  ['Cognizant', 'Digital & Consulting', '#1F7A8C', 'layers'],
  ['Cipla', 'Pharmaceuticals', '#0D6DB7', 'plus'],
  ['L&T', 'Engineering & Construction', '#C8102E', 'diamond'],
]

function logoLockup(name, descriptor, color, icon) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="200" viewBox="0 0 520 200">
<g fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" transform="translate(44 44) scale(3.1)">
  ${iconPath[icon]}
</g>
<text x="150" y="104" font-family="${F}" font-size="46" font-weight="700" fill="#0a1526">${name}</text>
<text x="150" y="136" font-family="${F}" font-size="17" font-weight="500" fill="${color}">${descriptor}</text>
<rect x="150" y="150" width="46" height="4" rx="2" fill="${color}"/>
</svg>`
}

function write(rel, svg) {
  const p = path.join(ROOT, rel)
  fs.mkdirSync(path.dirname(p), { recursive: true })
  const sanitized = svg.replace(/&(?!amp;|lt;|gt;|quot;|apos;|#)/g, '&amp;')
  fs.writeFileSync(p, sanitized)
}

// ---- Project covers (photo + scene) ----
const projects = [
  ['projects/education-village', 'steel', 'Village Schools Initiative', '5,000 children · 120 schools · 3 years', 'Education', 'classroom'],
  ['projects/digital-classrooms', 'navy', 'Digital Classrooms for Rural India', '120 schools · 2 years', 'Education', 'classroom'],
  ['projects/mobile-health', 'teal', 'Mobile Health & Diagnostic Camps', '60,000 patients · 850 camps', 'Healthcare', 'healthCamp'],
  ['projects/clean-water', 'moss', 'Clean Water & Sanitation Program', '85 villages · 4,50,000 people', 'WASH', 'fieldVisit'],
  ['projects/clean-energy', 'forest', 'Clean Energy for Off-Grid Communities', '4,500 households · 38 microgrids', 'Energy', 'office'],
  ['projects/skill-centers', 'emerald', 'Skill Development Centers', '12,000 youth · 8,400 placed', 'Livelihood', 'office'],
  ['projects/women-livelihood', 'navy', 'Women Entrepreneurship Program', '2,300 women · 1,900 enterprises', 'Empowerment', 'meeting'],
  ['projects/afforestation', 'pine', 'Urban Afforestation Drive', '1,20,000 trees · 64 forests', 'Environment', 'plantation'],
]
projects.forEach(([name, p, title, sub, tag, scene]) => write(`assets/${name}.svg`, cover(p, title, sub, tag, scene)))

// ---- Profile / headshot assets ----
write('assets/profile/portrait.svg', headshot('light'))
write('assets/profile/portrait-alt.svg', headshot('dark'))
write('assets/profile/og-cover.svg', ogCover())

// ---- Working sample photos ----
const workPhotos = [
  ['field-visit', 'fieldVisit', 'moss', 'Community Field Visit'],
  ['classroom', 'classroom', 'steel', 'Classroom Session'],
  ['health-camp', 'healthCamp', 'teal', 'Health Camp'],
  ['plantation', 'plantation', 'forest', 'Tree Plantation Drive'],
  ['meeting', 'meeting', 'deep', 'Stakeholder Meeting'],
  ['ceremony', 'ceremony', 'pine', 'Program Inauguration'],
  ['inspect', 'inspect', 'navy', 'Project Inspection'],
  ['office', 'office', 'moss', 'Strategic Planning'],
]
workPhotos.forEach(([name, scene, pal, title]) => {
  write(`assets/work/${name}.svg`, cover(pal, title, 'On the ground, every day', 'Sample', scene))
})

// ---- Organisation logos ----
orgs.forEach((o, i) => write(`assets/organizations/logo-${i + 1}.svg`, logoLockup(...o)))

// ---- Gallery covers ----
const gallery = [
  ['education', 'Digital classrooms in Jharkhand', 'classroom', 'classroom'],
  ['education', 'Library inauguration drive', 'library', 'classroom'],
  ['healthcare', 'Community health check-up camp', 'checkup', 'healthCamp'],
  ['healthcare', 'Vaccination drive 2024', 'vaccination', 'healthCamp'],
  ['environment', 'Riverfront plantation', 'plantation', 'plantation'],
  ['environment', 'Clean energy field trials', 'energy', 'plantation'],
  ['volunteering', 'Employee volunteering day', 'volunteer-day', 'fieldVisit'],
  ['volunteering', 'Corporate blood donation camp', 'blood-donation', 'healthCamp'],
  ['women-empowerment', 'Women skill bootcamp', 'bootcamp', 'meeting'],
  ['women-empowerment', 'Self-help group meet', 'shg', 'meeting'],
  ['skill-development', 'Youth vocational training', 'training', 'office'],
  ['skill-development', 'Career counselling session', 'counselling', 'office'],
  ['rural-development', 'Solar micro-grid launch', 'solar-grid', 'fieldVisit'],
  ['rural-development', 'Digital village project', 'digital-village', 'fieldVisit'],
  ['events', 'Annual CSR summit', 'csr-summit', 'ceremony'],
  ['events', 'Stakeholder conclave', 'conclave', 'meeting'],
  ['awards', 'National CSR Award ceremony', 'national-award', 'ceremony'],
  ['awards', 'Leadership recognition', 'leadership', 'ceremony'],
]
const galleryPalette = {
  education: 'steel', healthcare: 'teal', environment: 'forest',
  volunteering: 'navy', 'women-empowerment': 'deep',
  'skill-development': 'emerald', 'rural-development': 'moss',
  events: 'pine', awards: 'forest',
}
gallery.forEach(([cat, title, name, scene]) => {
  write(`assets/gallery/${cat}/${name}.svg`, cover(galleryPalette[cat], title, cat.replace(/-/g, ' '), 'Impact', scene))
})

// ---- Awards / certificates ----
const awardsList = [
  ['National CSR Excellence Award', 'Government of India', '2024'],
  ['Best Community Initiative — ESG Leadership', 'India CSR Forum', '2023'],
  ['Sustainability Champion of the Year', 'Global Impact Council', '2022'],
  ['Water Conservation Leadership Award', 'Green Future Trust', '2021'],
]
function award(title, org, year) {
  const [c0, c1, c2] = palettes.deep
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="760" viewBox="0 0 1000 760">
<defs>${gradient('a', [c0, c1, c2], 150)}</defs>
<rect width="1000" height="760" fill="url(#a)"/>
<circle cx="500" cy="330" r="210" fill="none" stroke="#ffffff" stroke-opacity="0.1" stroke-width="2"/>
<circle cx="500" cy="330" r="150" fill="#ffffff" opacity="0.06"/>
<g transform="translate(430,270)">
  <path d="M70 0 L140 70 L140 160 L70 230 L0 160 L0 70 Z" fill="none" stroke="#34d399" stroke-width="6" stroke-linejoin="round"/>
  <circle cx="70" cy="115" r="34" fill="none" stroke="#ffffff" stroke-opacity="0.85" stroke-width="5"/>
  <text x="70" y="126" text-anchor="middle" font-family="${F}" font-size="34" font-weight="700" fill="#ffffff">★</text>
</g>
<text x="500" y="600" text-anchor="middle" font-family="${F}" font-size="34" font-weight="700" fill="#ffffff">${title}</text>
<text x="500" y="650" text-anchor="middle" font-family="${F}" font-size="20" font-weight="400" fill="#96badc">${org} · ${year}</text>
</svg>`
}
awardsList.forEach(([t, o, y]) => write(`assets/awards/${t.toLowerCase().replace(/[^a-z]+/g, '-')}.svg`, award(t, o, y)))

function cert(title, issuer, year) {
  const [c0, c1, c2] = palettes.pine
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="760" viewBox="0 0 1000 760">
<defs>${gradient('c', [c0, c1, c2], 120)}<filter id="bl"><feGaussianBlur stdDeviation="40"/></filter></defs>
<rect width="1000" height="760" fill="url(#c)"/>
<circle cx="150" cy="620" r="200" fill="${c2}" filter="url(#bl)" opacity="0.25"/>
<rect x="70" y="70" width="860" height="620" rx="40" fill="none" stroke="#ffffff" stroke-opacity="0.18" stroke-width="2"/>
<rect x="100" y="100" width="800" height="560" rx="28" fill="none" stroke="#ffffff" stroke-opacity="0.1" stroke-width="1"/>
<circle cx="500" cy="280" r="70" fill="#ffffff" opacity="0.08"/>
<path d="M500 232l20 40 45 7-32 31 7 45-40-21-40 21 7-45-32-31 45-7z" fill="#34d399" opacity="0.85"/>
<text x="500" y="470" text-anchor="middle" font-family="${F}" font-size="30" font-weight="700" fill="#ffffff">${title}</text>
<text x="500" y="520" text-anchor="middle" font-family="${F}" font-size="18" font-weight="400" fill="#85d2a5">${issuer}</text>
<text x="500" y="560" text-anchor="middle" font-family="${F}" font-size="16" font-weight="400" fill="#ffffff" opacity="0.5">${year}</text>
</svg>`
}
const certs = [
  ['Certified CSR Professional', 'CSR & Sustainability Board', '2024'],
  ['Sustainability & ESG Strategy', 'Harvard Online / edX', '2023'],
  ['Certified Project Management (PMP)', 'PMI', '2019'],
  ['Social Impact Measurement', 'UBS Optimus Foundation', '2022'],
  ['Monitoring & Evaluation', 'Sattva Consulting Academy', '2021'],
  ['Leadership & Governance', 'IIM — Executive Education', '2018'],
]
certs.forEach(([t, i, y]) => write(`assets/certificates/${t.toLowerCase().replace(/[^a-z]+/g, '-')}.svg`, cert(t, i, y)))

// ---- Favicon ----
write('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
<defs>${gradient('f', ['#0a1526', '#16304f', '#2d9a60'], 140)}</defs>
<rect width="64" height="64" rx="16" fill="url(#f)"/>
<text x="32" y="42" text-anchor="middle" font-family="${F}" font-size="26" font-weight="700" fill="#ffffff">${INITIALS}</text>
</svg>`)

console.log('Generated assets for', NAME)
