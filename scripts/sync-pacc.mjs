#!/usr/bin/env node
/**
 * Pull live occupation + country lists from official PACC APIs
 * (same endpoints used by https://pacc.sa/).
 *
 * Usage: node scripts/sync-pacc.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const CONFIG_URL = 'https://pacc.sa/config.json'
const UA = 'SaudiVisaChecklist/1.0 (internal PACC sync)'

const GROUP_NAMES = {
  0: 'Armed Forces',
  1: 'Managers',
  2: 'Professionals',
  3: 'Technicians and Associate Professionals',
  4: 'Clerical Support Workers',
  5: 'Service and Sales Workers',
  6: 'Skilled Agricultural Workers',
  7: 'Craft and Related Trades Workers',
  8: 'Plant and Machine Operators',
  9: 'Elementary Occupations',
}

/** Map ISO2 → checklist country ids used elsewhere in the app */
const CHECKLIST_IDS = {
  IN: 'india',
  GH: 'ghana',
  NG: 'nigeria',
  KE: 'kenya',
  ZA: 'south_africa',
  EG: 'egypt',
  JO: 'jordan',
  MA: 'morocco',
  GB: 'uk',
  US: 'usa',
  CA: 'canada',
  AE: 'uae',
  QA: 'qatar',
  BH: 'bahrain',
  KW: 'kuwait',
  OM: 'oman',
  ID: 'indonesia',
  MY: 'malaysia',
  SG: 'singapore',
  HK: 'hong_kong',
  AU: 'australia',
  NZ: 'new_zealand',
  DE: 'germany',
  FR: 'france',
  IT: 'italy',
  ES: 'spain',
  NL: 'netherlands',
  BE: 'belgium',
  CH: 'switzerland',
  PL: 'poland',
  SE: 'sweden',
  NO: 'norway',
  DK: 'denmark',
  IE: 'ireland',
  PT: 'portugal',
  AT: 'austria',
  GR: 'greece',
  TR: 'turkey',
  PK: 'pakistan',
  BD: 'bangladesh',
  PH: 'philippines',
  LK: 'sri_lanka',
  NP: 'nepal',
  ET: 'ethiopia',
  SD: 'sudan',
  UG: 'uganda',
  TZ: 'tanzania',
  LB: 'lebanon',
  CN: 'china',
  JP: 'japan',
  KR: 'korea',
  BR: 'brazil',
  MX: 'mexico',
  SD: 'sudan',
  UG: 'uganda',
  TZ: 'tanzania',
  TN: 'tunisia',
  DZ: 'algeria',
  JP: 'japan',
  KR: 'korea',
  TH: 'thailand',
  VN: 'vietnam',
}

async function fetchJson(url, params = {}) {
  const u = new URL(url)
  for (const [k, v] of Object.entries(params)) {
    if (v != null) u.searchParams.set(k, String(v))
  }
  const res = await fetch(u, {
    headers: { Accept: 'application/json', 'User-Agent': UA },
  })
  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText} for ${u}`)
  }
  return res.json()
}

async function fetchAllPages(baseUrl, pathName, extraParams = {}) {
  const first = await fetchJson(`${baseUrl}${pathName}`, { page: 1, limit: 100, ...extraParams })
  const count = Number(first.count || 0)
  const rows = [...(first.data || [])]
  const pages = Math.max(1, Math.ceil(count / 100))
  for (let page = 2; page <= pages; page += 1) {
    const next = await fetchJson(`${baseUrl}${pathName}`, { page, limit: 100, ...extraParams })
    rows.push(...(next.data || []))
  }
  return { count, rows }
}

function codeFromKey(key) {
  return String(key ?? '').trim()
}

function groupFromCode(code) {
  const d = Number(String(code).replace(/\D/g, '')[0])
  return Number.isFinite(d) ? d : 0
}

function classify(item, origin) {
  const code = codeFromKey(item.key)
  const group = groupFromCode(code)
  const extras = []
  if (item.isEngineeringSector) extras.push('sce')

  if (item.isHealthSector) {
    extras.push('dataflow')
    return { track: 'scfhs', extras, group }
  }

  if (origin === 'qvp') {
    if (group >= 1 && group <= 3) return { track: 'qvp', extras, group }
    if (group === 9) return { track: 'usually_none', extras, group }
    if (group >= 4 && group <= 8) return { track: 'svp', extras, group }
    return { track: 'qvp', extras, group }
  }

  if (group === 9) return { track: 'usually_none', extras, group }
  if (group >= 4 && group <= 8) return { track: 'svp', extras, group }
  if (group >= 1 && group <= 3) return { track: 'qvp', extras, group }
  return { track: 'svp', extras, group }
}

function toOccupation(item, origin) {
  const code = codeFromKey(item.key)
  const { track, extras, group } = classify(item, origin)
  return {
    code,
    en: item.name?.english || `SSCO ${code}`,
    ar: item.name?.arabic || '',
    aliases: [],
    group,
    groupName: GROUP_NAMES[group] || `Group ${group}`,
    track,
    extras,
    origin,
    activeIn: item.activeIn || undefined,
    isHealthSector: !!item.isHealthSector,
    isEngineeringSector: !!item.isEngineeringSector,
  }
}

function mergeOccupations(qvpRows, svpRows) {
  const map = new Map()

  for (const row of qvpRows) {
    const occ = toOccupation(row, 'qvp')
    if (!occ.code) continue
    map.set(occ.code, occ)
  }

  for (const row of svpRows) {
    const occ = toOccupation(row, 'svp')
    if (!occ.code) continue
    const prev = map.get(occ.code)
    if (!prev) {
      map.set(occ.code, occ)
      continue
    }
    // Same code on both lists: keep QVP track unless SVP has richer activation data
    map.set(occ.code, {
      ...prev,
      activeIn: occ.activeIn?.length ? occ.activeIn : prev.activeIn,
      origin: 'both',
    })
  }

  return [...map.values()].sort((a, b) => {
    const byEn = a.en.localeCompare(b.en)
    return byEn !== 0 ? byEn : a.code.localeCompare(b.code)
  })
}

function slugCountry(name, iso2) {
  if (iso2 && CHECKLIST_IDS[iso2]) return CHECKLIST_IDS[iso2]
  return String(name || 'unknown')
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, '_')
    .replace(/^_|_$/g, '') || 'unknown'
}

function mapCountries(list) {
  const seen = new Set()
  const out = []
  for (const c of list) {
    const name = c.countryNameEnglish || c.name || ''
    if (!name) continue
    const iso2 = (c.iso2code || c.alpha2Code || '').toUpperCase() || null
    const iso3 = (c.iso3code || c.countryCode || '').toUpperCase() || null
    let id = slugCountry(name, iso2)
    if (seen.has(id)) id = `${id}_${(iso2 || iso3 || out.length).toLowerCase()}`
    seen.add(id)
    out.push({
      id,
      name,
      iso2,
      iso3,
      countryCode: c.countryCode || iso3,
    })
  }
  return out.sort((a, b) => a.name.localeCompare(b.name))
}

function writeOccupationsFile(occupations) {
  const helpersPath = path.join(__dirname, '_occupations_helpers_snippet.js')
  const helpers = fs.readFileSync(helpersPath, 'utf8').trim()
  const header = `/**
 * SSCO occupations synced from official PACC APIs (pacc.sa).
 * Do not edit the OCCUPATIONS array by hand — run: npm run sync:pacc
 * Regenerated: ${new Date().toISOString()}
 * Track rules: groups 1–3 QVP, 4–8 SVP, healthcare SCFHS/DataFlow, group 9 usually no QVP;
 * some group 9 may need SVP — confirm on pacc.sa / professionalaccreditation.
 */
`
  const body = `${header}export const OCCUPATIONS = ${JSON.stringify(occupations)};\n\n${helpers}\n`
  fs.writeFileSync(path.join(root, 'src/data/occupations.js'), body)
}

function writeCountriesFile(countries) {
  const body = `/** Country of Residence options synced from official PACC API. Run: npm run sync:pacc */
export const PACC_COUNTRIES = ${JSON.stringify(countries, null, 2)}
`
  fs.writeFileSync(path.join(root, 'src/data/paccCountries.js'), body)
}

function writeMeta(meta) {
  fs.writeFileSync(path.join(root, 'src/data/paccMeta.json'), JSON.stringify(meta, null, 2) + '\n')
}

async function main() {
  console.log('[pacc-sync] Loading config from pacc.sa…')
  const config = await fetchJson(CONFIG_URL)
  const qvpBase = config.VITE_QVP_API_URL
  const svpBase = config.VITE_SVP_API_URL
  if (!qvpBase || !svpBase) throw new Error('Missing VITE_QVP_API_URL / VITE_SVP_API_URL in config')

  console.log('[pacc-sync] Fetching QVP occupations…')
  const qvp = await fetchAllPages(qvpBase, '/external/occupations')
  console.log(`[pacc-sync] QVP: ${qvp.rows.length} (reported ${qvp.count})`)

  console.log('[pacc-sync] Fetching SVP occupations…')
  const svp = await fetchAllPages(svpBase, '/web_service/international_occupations', {
    tenant_name: 'svp-international',
  })
  console.log(`[pacc-sync] SVP: ${svp.rows.length} (reported ${svp.count})`)

  console.log('[pacc-sync] Fetching countries…')
  let countriesRaw
  try {
    countriesRaw = await fetchJson(`${qvpBase}/candidate/nationalities`)
  } catch {
    countriesRaw = await fetchJson(`${qvpBase}/candidate/countries`)
  }
  if (!Array.isArray(countriesRaw)) {
    countriesRaw = countriesRaw?.data || countriesRaw?.countries || []
  }

  const occupations = mergeOccupations(qvp.rows, svp.rows)
  const countries = mapCountries(countriesRaw)

  if (occupations.length < 100) {
    throw new Error(`Refusing to write suspiciously small occupation list (${occupations.length})`)
  }
  if (countries.length < 50) {
    throw new Error(`Refusing to write suspiciously small country list (${countries.length})`)
  }

  writeOccupationsFile(occupations)
  writeCountriesFile(countries)

  const now = new Date()
  const meta = {
    lastSyncedAt: now.toISOString(),
    lastSyncedAtLondon: now.toLocaleString('en-GB', { timeZone: 'Europe/London', hour12: false }),
    timezone: 'Europe/London',
    schedule: ['09:00', '13:00'],
    sources: {
      config: CONFIG_URL,
      qvpOccupations: `${qvpBase}/external/occupations`,
      svpOccupations: `${svpBase}/web_service/international_occupations`,
      countries: `${qvpBase}/candidate/nationalities`,
    },
    counts: {
      occupations: occupations.length,
      qvpRaw: qvp.rows.length,
      svpRaw: svp.rows.length,
      countries: countries.length,
    },
  }
  writeMeta(meta)

  console.log(`[pacc-sync] Done — ${occupations.length} occupations, ${countries.length} countries`)
  console.log(`[pacc-sync] London time: ${meta.lastSyncedAtLondon}`)
}

main().catch((err) => {
  console.error('[pacc-sync] FAILED:', err.message || err)
  process.exit(1)
})
