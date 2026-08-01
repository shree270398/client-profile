const fs = require('fs')
const path = require('path')

// --- Minimal valid PDF (A4, Helvetica) built from raw objects ---

const PW = 595.28, PH = 842

const lines = []
function text(x, y, str, opts = {}) {
  const size = opts.size || 10
  const font = opts.bold ? 'F1' : 'F0'
  const color = opts.color || '0.13 0.16 0.20'
  const leading = opts.leading || size + (opts.gap || 4)
  lines.push(`BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${y} Tm (${str}) Tj ET`)
  return leading
}
function rule(x, y, w, color = '0.85 0.87 0.90') {
  lines.push(`0.5 w ${color} RG ${x} ${y} m ${x + w} ${y} l S`)
}

function wrap(str, n = 92) {
  const words = str.split(/\s+/)
  const out = []
  let cur = ''
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > n) { out.push(cur.trim()); cur = w }
    else cur = (cur + ' ' + w).trim()
  }
  if (cur) out.push(cur)
  return out
}

let Y = 800
const X = 50

text(X, Y, 'DINESH P KHATI', { size: 22, bold: true })
Y -= 6
text(X, Y, 'Director — CSR & Sustainability', { size: 11.5, bold: true, color: '0.18 0.61 0.42' })
Y -= 6
text(X, Y, 'Impact-driven CSR leader | ESG Strategy | Community Development | Public Policy Partnerships', { size: 9, color: '0.35 0.4 0.48' })
Y -= 10
text(X, Y, 'Mumbai, India   |   dinesh.khati@example.com   |   +91 98765 43210   |   linkedin.com/in/dineshkhati', { size: 9, color: '0.35 0.4 0.48' })
Y -= 8
rule(X, Y, 495)
Y -= 22

text(X, Y, 'PROFILE', { size: 11, bold: true, color: '0.16 0.49 0.36' })
Y -= 16
wrap('Senior Corporate Social Responsibility leader with 15+ years of experience designing and scaling social impact programs across education, healthcare, environment, and livelihood. Trusted advisor to CXO councils and boards; led programs touching 1M+ beneficiaries with 40+ NGO partnerships and 30,000+ volunteers mobilised.').forEach((l) => {
  text(X, Y, l, { size: 9.5 })
  Y -= 14
})
Y -= 8

text(X, Y, 'CAREER EXPERIENCE', { size: 11, bold: true, color: '0.16 0.49 0.36' })
Y -= 18

const jobs = [
  {
    role: 'Director — CSR & Sustainability', org: 'Multi-National Corporation',
    dur: '2021 – Present', at: 'Mumbai',
    pts: [
      'Lead a 30-person CSR & sustainability function with annual budget of INR 40 Cr.',
      'Launched a national education program reaching 5,00,000 students in 3 years.',
      'Cut program operating costs by 28% through outcome-based funding models.',
    ],
  },
  {
    role: 'Head, CSR & Social Impact', org: 'Leading Indian Conglomerate',
    dur: '2017 – 2021', at: 'Delhi NCR',
    pts: [
      'Designed a 200-village water & sanitation initiative serving 4,50,000 people.',
      'Partnered with 25 NGOs; built a state-of-the-art M&E dashboard.',
      'Won National CSR Excellence Award for community engagement.',
    ],
  },
  {
    role: 'Senior Manager — CSR', org: 'Technology & Services Major',
    dur: '2013 – 2017', at: 'Hyderabad',
    pts: [
      'Scaled employee volunteering from 2,000 to 30,000 volunteers.',
      'Pioneered a women entrepreneurship program training 2,300 women.',
    ],
  },
  {
    role: 'Program Coordinator', org: 'Development Non-Profit',
    dur: '2009 – 2013', at: 'Pune',
    pts: ['Managed rural education programs across 120 schools in Maharashtra.'],
  },
]

jobs.forEach((j) => {
  text(X, Y, j.role, { size: 10.5, bold: true })
  text(430, Y, j.dur, { size: 9.5, color: '0.35 0.4 0.48' })
  Y -= 14
  text(X, Y, j.org + '   ·   ' + j.at, { size: 9.5, color: '0.18 0.61 0.42', bold: true })
  Y -= 15
  j.pts.forEach((p) => {
    text(X + 12, Y, p, { size: 9.5 })
    text(X, Y, '•', { size: 9.5 })
    Y -= 14
  })
  Y -= 7
})

text(X, Y, 'EDUCATION', { size: 11, bold: true, color: '0.16 0.49 0.36' })
Y -= 16
text(X, Y, 'Masters in Social Work (Community Development) — Tata Institute of Social Sciences, 2009', { size: 9.5 })
Y -= 14
text(X, Y, 'Bachelor of Commerce — University of Mumbai, 2007', { size: 9.5 })
Y -= 18

text(X, Y, 'CERTIFICATIONS & SKILLS', { size: 11, bold: true, color: '0.16 0.49 0.36' })
Y -= 16
text(X, Y, 'PMP · Certified CSR Professional · ESG Strategy (Harvard edX) · Social Impact Measurement', { size: 9.5 })
Y -= 14
text(X, Y, 'CSR Strategy | ESG Reporting | Project Management | Stakeholder & NGO Partnerships | Budget Planning', { size: 9.5 })
Y -= 14
text(X, Y, 'Monitoring & Evaluation | Volunteer Management | Community Engagement | Public Speaking | Risk Assessment', { size: 9.5 })

// ---- Assemble PDF ----
const content = lines.join('\n')
const objs = []
objs.push('<< /Type /Catalog /Pages 2 0 R >>') // 1
objs.push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>') // 2
objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] /Resources << /Font << /F0 4 0 R /F1 5 0 R >> >> /Contents 6 0 R >>') // 3
objs.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>') // 4
objs.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>') // 5
objs.push('<< /Length ' + Buffer.byteLength(content, 'latin1') + ' >>\nstream\n' + content + '\nendstream') // 6

let pdf = '%PDF-1.4\n'
const offsets = [0]
objs.forEach((body, i) => {
  offsets.push(Buffer.byteLength(pdf, 'latin1'))
  pdf += (i + 1) + ' 0 obj\n' + body + '\nendobj\n'
})
const xrefStart = Buffer.byteLength(pdf, 'latin1')
pdf += 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n'
for (let i = 1; i <= objs.length; i++) {
  pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n'
}
pdf += 'trailer\n<< /Size ' + (objs.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefStart + '\n%%EOF\n'

const out = path.resolve(__dirname, '../public/assets/resume/resume.pdf')
fs.mkdirSync(path.dirname(out), { recursive: true })
fs.writeFileSync(out, Buffer.from(pdf, 'latin1'))
console.log('Wrote', out)
