import { useMemo, useState, useRef } from 'react'
import { COUNTRIES, REGIONS, ON_ARRIVAL_BASE } from './data/countries'
import { DOCUMENTS, CATEGORIES, VISA_TYPES } from './data/documents'
import { OCCUPATIONS, getTrack, occupationMatches } from './data/occupations'
import { getSkillLevel, skillLevelFromOccupation } from './data/skillLevels'
import { getMission } from './data/missions'
import PaccChecker from './components/PaccChecker'

const STATUS_META = {
  required: { label: 'Required', className: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200' },
  conditional: { label: 'Conditional', className: 'bg-orange-50 text-orange-700 ring-1 ring-orange-200' },
  optional: { label: 'Optional', className: 'bg-slate-50 text-slate-600 ring-1 ring-slate-200' },
  not_needed: { label: 'Not needed', className: 'bg-slate-100 text-slate-500 ring-1 ring-slate-200' },
}

function dedupeDocs(docs) {
  const map = new Map()
  for (const doc of docs) {
    const prev = map.get(doc.id)
    if (!prev) {
      map.set(doc.id, { ...doc })
      continue
    }
    const rank = { required: 3, conditional: 2, optional: 1, not_needed: 0 }
    const better = (rank[doc.status] || 0) >= (rank[prev.status] || 0) ? doc : prev
    map.set(doc.id, { ...better })
  }
  return [...map.values()]
}

function applySkillAndOccupation(docs, skill, occupation) {
  const next = docs.map((d) => ({ ...d }))
  // Always replace status + note (do not stack old notes)
  const setStatus = (id, status, note) => {
    const i = next.findIndex((d) => d.id === id)
    if (i >= 0) next[i] = { ...next[i], status, note }
    else next.push({ id, status, note })
  }

  let track = null

  if (occupation) {
    track = getTrack(occupation)
    const job = `${occupation.en} (${occupation.code})`

    if (occupation.track === 'qvp') {
      setStatus('qvp', 'required', `Required for ${job}. Apply on pacc.sa before visa stamp.`)
      setStatus('degree', 'required', `Degree must match ${job}.`)
      setStatus('experience_letter', 'conditional', 'Often needed for QVP experience check.')
      setStatus('mosadaqa', 'conditional', 'Degree authentication often needed with QVP.')
      setStatus('dataflow', 'not_needed', 'Not used for this non-health job.')
    } else if (occupation.track === 'svp') {
      setStatus('qvp', 'not_needed', `Not needed for ${job}. Skills exam (SVP) may apply instead.`)
      setStatus('mosadaqa', 'not_needed', 'Usually not needed for trade jobs.')
      setStatus('degree', 'conditional', 'Degree usually not the main requirement for trades.')
    } else if (occupation.track === 'scfhs') {
      setStatus('qvp', 'not_needed', `Not needed for ${job}. Use SCFHS / Mumaris instead.`)
      setStatus('dataflow', 'required', `DataFlow required for ${job}.`)
      setStatus('degree', 'required', 'Degree + health licence for SCFHS.')
    } else if (occupation.track === 'usually_none') {
      setStatus('qvp', 'not_needed', `Usually not needed for ${job}.`)
      setStatus('mosadaqa', 'not_needed', 'Usually not needed for basic jobs.')
      setStatus('degree', 'not_needed', 'Usually not needed for basic jobs.')
    } else {
      setStatus('qvp', 'conditional', `Confirm on pacc.sa for ${job}.`)
    }

    if (occupation.extras?.includes('sce')) {
      setStatus('degree', 'required', `Also needs Saudi Council of Engineers (SCE) path for ${job}.`)
    }
    if (occupation.extras?.includes('socpa')) {
      setStatus('qvp', 'required', `QVP required for ${job}. SOCPA registration often also needed.`)
    }
  } else if (skill?.docsImpact) {
    for (const [id, impact] of Object.entries(skill.docsImpact)) {
      setStatus(id, impact.status, impact.note)
    }
  }

  return { docs: dedupeDocs(next), track }
}

const selectClass =
  'mt-1 w-full border border-[#dbe7f3] bg-white px-3 py-2 pr-9 text-sm outline-none ring-[#2563eb] focus:ring-2'
const labelClass = 'text-xs font-semibold uppercase tracking-wide text-slate-500'

function CopyChip({ value, label }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)
  if (!value) return null

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 1200)
    } catch {
      /* ignore */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      title={copied ? 'Copied' : `Copy ${label}`}
      aria-label={copied ? 'Copied' : `Copy ${label}`}
      className={`ml-1.5 inline-flex h-6 w-6 shrink-0 items-center justify-center align-middle ${
        copied ? 'text-emerald-600' : 'text-slate-500 hover:text-[#0b3b75]'
      }`}
    >
      {copied ? (
        <svg viewBox="0 0 16 16" fill="none" className="h-4.5 w-4.5" aria-hidden="true">
          <path d="M3.5 8.5 6.5 11.5 12.5 4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" fill="none" className="h-4.5 w-4.5" aria-hidden="true">
          <rect x="5.5" y="5.5" width="7" height="8" rx="1" stroke="currentColor" strokeWidth="1.4" />
          <path d="M3.5 10.5V3.5A1 1 0 0 1 4.5 2.5h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )}
    </button>
  )
}

export default function App() {
  const [tab, setTab] = useState('checklist')
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('All')
  const [countryId, setCountryId] = useState('india')
  const [cityId, setCityId] = useState('delhi')
  const [visaId, setVisaId] = useState('work')
  const [checked, setChecked] = useState({})
  const [statusFilter, setStatusFilter] = useState('required')
  const [occupation, setOccupation] = useState(null)
  const [skillLevelId, setSkillLevelId] = useState('white_collar')
  const [occQuery, setOccQuery] = useState('')
  const [showOccList, setShowOccList] = useState(false)

  const skill = getSkillLevel(skillLevelId)

  const occupationSuggestions = useMemo(() => {
    const q = occQuery.trim()
    if (!q) return []
    return OCCUPATIONS.filter((o) => occupationMatches(o, q)).slice(0, 40)
  }, [occQuery])

  const filteredCountries = useMemo(() => {
    const q = query.trim().toLowerCase()
    return COUNTRIES.filter((c) => {
      if (region !== 'All' && c.region !== region) return false
      if (!q) return true
      const hay = `${c.name} ${c.region} ${c.cities.map((x) => x.name).join(' ')}`.toLowerCase()
      return hay.includes(q)
    })
  }, [query, region])

  const country = COUNTRIES.find((c) => c.id === countryId) || filteredCountries[0] || COUNTRIES[0]
  const city = country.cities.find((c) => c.id === cityId) || country.cities[0]
  const visa = VISA_TYPES.find((v) => v.id === visaId) || VISA_TYPES[0]
  const mission = getMission(country.id, city?.id)
  const visaData =
    city?.visas?.[visa.id] ||
    (visa.id === 'on_arrival' ? ON_ARRIVAL_BASE : { docs: [], tips: [] })

  // QVP / skill overlays apply only to employment visas — not business visit, family, iqama notes, etc.
  const isEmploymentVisa = visa.id === 'work' || visa.id === 'temporary_work'

  const { docs: adjustedDocs, track: occTrack } = useMemo(() => {
    const base = dedupeDocs(visaData.docs || [])
    if (!isEmploymentVisa) {
      return { docs: base, track: occupation ? getTrack(occupation) : null }
    }
    return applySkillAndOccupation(base, skill, occupation)
  }, [visaData.docs, skill, occupation, isEmploymentVisa])

  const docs = useMemo(() => {
    if (statusFilter === 'all') return adjustedDocs
    return adjustedDocs.filter((d) => d.status === statusFilter)
  }, [adjustedDocs, statusFilter])

  const grouped = useMemo(() => {
    const groups = {}
    for (const item of docs) {
      const meta = DOCUMENTS[item.id]
      const cat = meta?.category || 'special'
      if (!groups[cat]) groups[cat] = []
      groups[cat].push({ ...item, meta })
    }
    return groups
  }, [docs])

  const checkKey = `${country.id}:${city.id}:${visa.id}:${skillLevelId}:${occupation?.code || 'none'}`
  const currentChecked = checked[checkKey] || {}
  const total = docs.filter((d) => d.status !== 'not_needed').length
  const done = docs.filter((d) => d.status !== 'not_needed' && currentChecked[d.id]).length

  function selectCountry(id) {
    const next = COUNTRIES.find((c) => c.id === id)
    setCountryId(id)
    setCityId(next?.cities[0]?.id || '')
  }

  function onSkillChange(id) {
    setSkillLevelId(id)
    if (occupation) {
      const inferred = skillLevelFromOccupation(occupation)
      if (inferred && inferred.id !== id) setOccupation(null)
    }
  }

  function pickOccupation(occ) {
    setOccupation(occ)
    setOccQuery(occ.en)
    setShowOccList(false)
    const inferred = skillLevelFromOccupation(occ)
    if (inferred) setSkillLevelId(inferred.id)
  }

  function clearOccupation() {
    setOccupation(null)
    setOccQuery('')
    setShowOccList(false)
  }

  function toggleDoc(docId) {
    setChecked((prev) => {
      const set = { ...(prev[checkKey] || {}) }
      set[docId] = !set[docId]
      return { ...prev, [checkKey]: set }
    })
  }

  function copyChecklist() {
    const lines = [
      `Saudi Visa Document Checklist`,
      `Applicant type: ${skill?.name || 'n/a'}`,
      `QVP: ${skill?.qvpLabel || 'n/a'}`,
      `Country: ${country.name}`,
      `City / Mission: ${city.name} — ${city.mission}`,
      `Visa: ${visa.name}`,
      occupation
        ? `Job role: ${occupation.en} / ${occupation.ar} (SSCO ${occupation.code}) — ${occTrack?.label || ''}`
        : 'Job role: not selected',
      '',
      ...docs.map((d, i) => {
        const meta = DOCUMENTS[d.id]
        const mark = currentChecked[d.id] ? '[x]' : '[ ]'
        return `${mark} ${i + 1}. ${meta?.name || d.id} (${d.status})${d.note ? ` — ${d.note}` : ''}`
      }),
    ]
    navigator.clipboard.writeText(lines.join('\n'))
  }

  const printDocs = useMemo(
    () => docs.filter((d) => d.status !== 'not_needed'),
    [docs],
  )

  return (
    <div className="min-h-screen">
      <section className="print-only print-sheet" aria-hidden="true">
        <h1>Saudi Visa Document Checklist</h1>
        <dl className="print-meta">
          <div>
            <dt>Country</dt>
            <dd>{country.name}{city?.name ? ` · ${city.name}` : ''}</dd>
          </div>
          <div>
            <dt>Visa type</dt>
            <dd>{visa.name}</dd>
          </div>
          {occupation ? (
            <div>
              <dt>Job role</dt>
              <dd>
                {occupation.en} ({occupation.code})
                {occTrack?.short ? ` · ${occTrack.short}` : ''}
              </dd>
            </div>
          ) : null}
          {mission?.name ? (
            <div>
              <dt>Filing point</dt>
              <dd>{mission.name}</dd>
            </div>
          ) : null}
        </dl>
        <ul className="print-list">
          {printDocs.map((d) => {
            const meta = DOCUMENTS[d.id]
            const done = !!currentChecked[d.id]
            return (
              <li key={d.id}>
                <span className={`print-box${done ? ' done' : ''}`} />
                <span className="print-doc-name">{meta?.name || d.id}</span>
                <span className="print-doc-status">{STATUS_META[d.status]?.label || d.status}</span>
              </li>
            )
          })}
        </ul>
        <p className="print-footer">
          Tick items as collected. Confirm final requirements with the filing mission before submission.
        </p>
      </section>

      <header className="no-print sticky top-0 z-30 border-b border-[#bfd4ea] bg-[#0b3b75] text-white">
        <div className="flex w-full items-center justify-between gap-3 px-4 py-2.5 lg:px-5">
          <div className="min-w-0">
            <h1 className="truncate font-[family-name:var(--font-display)] text-base font-semibold sm:text-lg">
              Saudi Visa Document Checklist
            </h1>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-1.5">
            <button type="button" onClick={copyChecklist} className="bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0b3b75]">
              Copy
            </button>
            <button type="button" onClick={() => window.print()} className="border border-white/35 px-2.5 py-1.5 text-xs font-medium text-white">
              Print
            </button>
          </div>
        </div>
      </header>

      {tab === 'pacc' ? (
        <main className="no-print w-full px-4 py-4 lg:px-5">
          <PaccChecker
            selectedCode={occupation?.code || null}
            residenceCountryId={countryId}
            onResidenceCountryChange={(id) => {
              if (!id) return
              if (COUNTRIES.some((c) => c.id === id)) {
                selectCountry(id)
              }
            }}
            onSkillLevelChange={onSkillChange}
            onSelect={(occ) => {
              if (occ) {
                pickOccupation(occ)
                setTab('checklist')
              } else {
                clearOccupation()
              }
            }}
          />
        </main>
      ) : (
        <main className="no-print grid w-full gap-4 px-4 py-4 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-5">
          <aside className="lg:sticky lg:top-[49px] lg:self-start lg:h-[calc(100vh-49px)] lg:overflow-hidden">
            <div className="flex h-full flex-col border border-[#dbe7f3] bg-white lg:max-h-full">
              <div className="shrink-0 border-b border-[#dbe7f3] p-3">
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">Search country / city</label>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. Mumbai, London, New York…"
                  className="mt-2 w-full border border-[#dbe7f3] bg-white px-3 py-2 text-sm outline-none ring-[#2563eb] focus:ring-2"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setRegion('All')}
                    className={`px-2.5 py-1 text-xs font-semibold ${region === 'All' ? 'bg-[#2563eb] text-white' : 'bg-[#f4f8fc] text-slate-700'}`}
                  >
                    All
                  </button>
                  {REGIONS.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRegion(r)}
                      className={`px-2.5 py-1 text-xs font-semibold ${region === r ? 'bg-[#2563eb] text-white' : 'bg-[#f4f8fc] text-slate-700'}`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto">
                {filteredCountries.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => selectCountry(c.id)}
                    className={`flex w-full items-center gap-3 border-b border-[#dbe7f3] px-3 py-2.5 text-left hover:bg-[#f4f8fc] ${
                      country.id === c.id ? 'bg-[#e8f1ff]' : ''
                    }`}
                  >
                    <span className="text-xl" aria-hidden>{c.flag}</span>
                    <span>
                      <span className="block text-sm font-semibold">{c.name}</span>
                      <span className="block text-xs text-slate-500">{c.cities.length} cities · {c.region}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <section className="min-w-0 space-y-3">
            <div className="no-print border border-[#dbe7f3] bg-white p-4">
              <div className="flex flex-wrap items-end gap-3">
                <div className="w-[7.5rem] shrink-0 sm:w-[8.5rem]">
                  <label className={labelClass}>City</label>
                  <select value={city.id} onChange={(e) => setCityId(e.target.value)} className={selectClass}>
                    {country.cities.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="w-[9.5rem] shrink-0 sm:w-[11rem]">
                  <label className={labelClass}>Visa type</label>
                  <select value={visa.id} onChange={(e) => setVisaId(e.target.value)} className={selectClass}>
                    {VISA_TYPES.map((v) => (
                      <option key={v.id} value={v.id}>{v.name}</option>
                    ))}
                  </select>
                </div>
                <div className="relative min-w-[14rem] flex-1 basis-[16rem]">
                  <label className={labelClass}>Occupation</label>
                  <div className="relative mt-1">
                    <input
                      value={occQuery}
                      onChange={(e) => {
                        setOccQuery(e.target.value)
                        setShowOccList(true)
                        if (occupation) setOccupation(null)
                      }}
                      onFocus={() => setShowOccList(true)}
                      onBlur={() => setTimeout(() => setShowOccList(false), 150)}
                      placeholder="Type job title or SSCO code…"
                      className={`w-full truncate border border-[#dbe7f3] bg-white py-2 pl-3 text-sm outline-none ring-[#2563eb] focus:ring-2 ${
                        occupation ? 'pr-9' : 'pr-3'
                      }`}
                      autoComplete="off"
                    />
                    {occupation ? (
                      <button
                        type="button"
                        title="Clear occupation"
                        aria-label="Clear occupation"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={clearOccupation}
                        className="absolute right-1.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center text-base leading-none text-slate-500 hover:bg-[#f4f8fc] hover:text-[#0b3b75]"
                      >
                        ×
                      </button>
                    ) : null}
                    {showOccList && occupationSuggestions.length > 0 ? (
                      <ul className="absolute z-20 mt-1 max-h-60 w-full overflow-auto border border-[#dbe7f3] bg-white shadow-lg">
                        {occupationSuggestions.map((o) => (
                          <li key={o.code}>
                            <button
                              type="button"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => pickOccupation(o)}
                              className="flex w-full items-start gap-2 px-3 py-2 text-left text-sm hover:bg-[#e8f1ff]"
                            >
                              <span className="w-16 shrink-0 font-mono text-xs text-[#0b3b75]">{o.code}</span>
                              <span className="min-w-0">
                                <span className="block truncate font-medium text-[#0f172a]">{o.en}</span>
                                <span className="block text-xs text-slate-500">
                                  {o.track === 'qvp' ? 'QVP YES' : o.track === 'scfhs' ? 'SCFHS' : o.track === 'svp' ? 'SVP' : 'QVP usually NO'}
                                </span>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
                <div className="w-[7.5rem] shrink-0 sm:w-[8.5rem]">
                  <label className={labelClass}>Show docs</label>
                  <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={selectClass}>
                    <option value="all">All docs</option>
                    <option value="required">Required</option>
                    <option value="conditional">Conditional</option>
                    <option value="optional">Optional</option>
                    <option value="not_needed">Not needed</option>
                  </select>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#dbe7f3] pt-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0f172a]">
                    {country.flag} {country.name}
                    {occupation ? (
                      <>
                        {' · '}
                        {occupation.en}
                        <span className="font-mono text-xs text-[#0b3b75]"> · {occupation.code}</span>
                        {occTrack ? ` · ${occTrack.short}` : ''}
                      </>
                    ) : (
                      <span className="font-normal text-slate-500"> · Select an occupation to tailor docs</span>
                    )}
                  </p>
                  {occupation && isEmploymentVisa ? (
                    <p className="text-sm text-[#0b3b75]">{skill?.qvpLabel}</p>
                  ) : null}
                  {occupation && !isEmploymentVisa ? (
                    <p className="text-sm text-slate-500">
                      Occupation noted for reference only — {visa.name} docs do not use QVP/employment overlays.
                    </p>
                  ) : null}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="border border-[#dbe7f3] bg-[#f4f8fc] px-3 py-1.5 text-sm">
                    Progress <span className="font-semibold text-[#0b3b75]">{done}/{total}</span>
                  </div>
                  <button type="button" onClick={() => setTab('pacc')} className="border border-[#dbe7f3] px-3 py-1.5 text-sm font-semibold text-[#0b3b75]">
                    Full PACC search
                  </button>
                </div>
              </div>
            </div>

            <div className="grid gap-3 lg:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.75fr)]">
              <div className="min-w-0 space-y-3">
                <div className="border border-[#dbe7f3] bg-white px-4 py-2.5">
                  <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
                    Document checklist — {city.name} · {visa.name}
                  </h2>
                </div>

                {Object.entries(CATEGORIES).map(([catId, catName]) => {
                  const items = grouped[catId]
                  if (!items?.length) return null
                  return (
                    <div key={catId} className="print-break border border-[#dbe7f3] bg-white">
                      <div className="border-b border-[#dbe7f3] px-4 py-2.5">
                        <h3 className="font-[family-name:var(--font-display)] text-base font-semibold">{catName}</h3>
                      </div>
                      <ul className="divide-y divide-[#dbe7f3]">
                        {items.map((item) => {
                          const st = STATUS_META[item.status] || STATUS_META.optional
                          return (
                            <li key={item.id} className={`flex gap-3 px-4 py-2.5 ${item.status === 'not_needed' ? 'opacity-55' : ''}`}>
                              <input
                                type="checkbox"
                                checked={!!currentChecked[item.id]}
                                onChange={() => toggleDoc(item.id)}
                                disabled={item.status === 'not_needed'}
                                className="mt-1 h-4 w-4 accent-[#2563eb]"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <p className="font-semibold text-[#0f172a]">{item.meta?.name || item.id}</p>
                                  <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${st.className}`}>
                                    {st.label}
                                  </span>
                                </div>
                                {item.note ? (
                                  <p className="mt-1 text-sm font-medium text-[#0b3b75]">{item.note}</p>
                                ) : item.meta?.description ? (
                                  <p className="mt-1 text-sm text-slate-500">{item.meta.description}</p>
                                ) : null}
                              </div>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  )
                })}
              </div>

              <aside className="space-y-3 lg:sticky lg:top-[57px] lg:self-start">
                <div className="border border-[#dbe7f3] bg-white p-4 print-break">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#2563eb]">Visa filing point</p>
                  <h2 className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold">
                    {mission?.name || city.mission}
                  </h2>
                  <p className="text-sm text-slate-500">{mission?.type || city.name}</p>

                  {mission?.address ? (
                    <p className="mt-3 text-sm text-slate-700">
                      <span className="font-semibold">Address: </span>
                      <span>{mission.address}</span>
                      <CopyChip value={mission.address} label="address" />
                    </p>
                  ) : (
                    <p className="mt-3 text-sm text-slate-500">Address not listed for this mission yet.</p>
                  )}
                  {mission?.type === 'Official Visa Service Center' ? (
                    <p className="mt-2 border border-[#bfdbfe] bg-[#eff6ff] px-3 py-2 text-sm text-slate-700">
                      Official Saudi Visa Service Center (Tasheer) — book appointment on the portal; confirm live booth address when booking.
                    </p>
                  ) : null}
                  {mission?.phone ? (
                    <p className="mt-1 text-sm text-slate-700">
                      <span className="font-semibold">Phone: </span>
                      <span>{mission.phone}</span>
                      <CopyChip value={mission.phone} label="phone" />
                    </p>
                  ) : null}
                  {mission?.email ? (
                    <p className="mt-1 text-sm text-slate-700">
                      <span className="font-semibold">Email: </span>
                      <span>{mission.email}</span>
                      <CopyChip value={mission.email} label="email" />
                    </p>
                  ) : null}
                  {mission?.hours ? (
                    <p className="mt-1 text-sm text-slate-700"><span className="font-semibold">Hours: </span>{mission.hours}</p>
                  ) : null}
                  {mission?.notes ? <p className="mt-2 text-sm text-slate-600">{mission.notes}</p> : null}

                  <div className="mt-3 flex flex-wrap gap-3">
                    {mission?.website ? (
                      <a href={mission.website} target="_blank" rel="noreferrer" className="text-sm font-semibold text-[#2563eb] underline underline-offset-2">
                        Website
                      </a>
                    ) : null}
                    {mission?.maps ? (
                      <a href={mission.maps} target="_blank" rel="noreferrer" className="text-sm font-semibold text-[#2563eb] underline underline-offset-2">
                        Open map
                      </a>
                    ) : null}
                  </div>
                </div>

                <div className="border border-[#dbe7f3] bg-white p-4 print-break">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#2563eb]">Notes</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{country.notes}</p>
                  {city.cityNotes ? (
                    <p className="mt-2 border border-[#bfdbfe] bg-[#eff6ff] px-3 py-2 text-sm text-slate-700">
                      <span className="font-semibold text-[#0b3b75]">City note: </span>
                      {city.cityNotes}
                    </p>
                  ) : null}
                </div>

                {visaData.tips?.length > 0 && (
                  <div className="border border-[#dbe7f3] bg-[#0b3b75] p-3 text-white print-break">
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-[#93c5fd]">Agent tips</h3>
                    <ul className="mt-2 space-y-1 text-sm">
                      {visaData.tips.map((tip) => (
                        <li key={tip} className="flex gap-2">
                          <span className="text-[#93c5fd]">▸</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </aside>
            </div>
          </section>
        </main>
      )}
    </div>
  )
}
