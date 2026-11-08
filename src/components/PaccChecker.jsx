import { useMemo, useState } from 'react'
import { OCCUPATIONS, TRACK_INFO, EXTRA_INFO, occupationMatches, getTrack } from '../data/occupations'
import { skillLevelFromOccupation } from '../data/skillLevels'
import { PACC_COUNTRIES } from '../data/paccCountries'
import paccMeta from '../data/paccMeta.json'

const TONE = {
  required: 'border-rose-200 bg-rose-50 text-rose-700',
  conditional: 'border-orange-200 bg-orange-50 text-orange-700',
  optional: 'border-slate-200 bg-slate-50 text-slate-600',
}

export default function PaccChecker({
  selectedCode,
  onSelect,
  onSkillLevelChange,
  residenceCountryId,
  onResidenceCountryChange,
}) {
  const [occupationQuery, setOccupationQuery] = useState('')
  const [occupationCode, setOccupationCode] = useState('')
  const [countryId, setCountryId] = useState(residenceCountryId || '')
  const [searched, setSearched] = useState(false)
  const [showOccList, setShowOccList] = useState(false)

  const selectedCountry = PACC_COUNTRIES.find((c) => c.id === countryId) || null

  const occupationSuggestions = useMemo(() => {
    const q = occupationQuery.trim()
    if (!q) return []
    return OCCUPATIONS.filter((o) => occupationMatches(o, q)).slice(0, 40)
  }, [occupationQuery])

  const selected = useMemo(() => {
    if (selectedCode) return OCCUPATIONS.find((o) => o.code === selectedCode) || null
    if (occupationCode.trim()) {
      const code = occupationCode.trim()
      return OCCUPATIONS.find((o) => o.code === code || o.code.startsWith(code)) || null
    }
    return null
  }, [selectedCode, occupationCode])

  const results = useMemo(() => {
    if (!searched) return []
    let list = OCCUPATIONS
    const code = occupationCode.trim()
    if (code) {
      list = list.filter((o) => o.code === code || o.code.startsWith(code))
    } else if (occupationQuery.trim()) {
      list = list.filter((o) => occupationMatches(o, occupationQuery))
    }
    return list.slice(0, 80)
  }, [searched, occupationCode, occupationQuery])

  const track = selected ? getTrack(selected) : null
  const inferred = selected ? skillLevelFromOccupation(selected) : null

  function runSearch() {
    setSearched(true)
    setShowOccList(false)
    // If exact code match, auto-select
    const code = occupationCode.trim()
    if (code) {
      const hit = OCCUPATIONS.find((o) => o.code === code)
      if (hit) pickOccupation(hit)
    }
  }

  function pickOccupation(occ) {
    setOccupationQuery(occ.en)
    setOccupationCode(occ.code)
    setShowOccList(false)
    setSearched(true)
    const inferredSkill = skillLevelFromOccupation(occ)
    if (inferredSkill) onSkillLevelChange?.(inferredSkill.id)
    onSelect?.(occ)
  }

  function onCountryChange(id) {
    setCountryId(id)
    onResidenceCountryChange?.(id)
  }

  return (
    <div className="space-y-4">
      {/* Official PACC-style search card */}
      <div className="border border-[#dbe7f3] bg-[#0b3b75] p-5 text-white">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93c5fd]">
          Professional Accreditation
        </p>
        <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold">
          Search for the suitable accreditation program
        </h2>
        <p className="mt-2 text-sm text-slate-200">
          Same fields as official pacc.sa — Occupation, Occupation Code, Country of Residence.
          Select the occupation exactly as written on the visa.
        </p>
        <p className="mt-2 text-xs text-[#93c5fd]">
          Auto-sync from pacc.sa at 09:00 &amp; 13:00 Europe/London
          {paccMeta?.lastSyncedAtLondon
            ? ` · Last synced ${paccMeta.lastSyncedAtLondon} · ${paccMeta.counts?.occupations ?? OCCUPATIONS.length} occupations`
            : ` · ${OCCUPATIONS.length} occupations loaded`}
        </p>

        <div className="mt-5 grid gap-4">
          {/* 1. Occupation */}
          <div className="relative">
            <label className="mb-1 block text-sm font-medium text-white">Occupation</label>
            <input
              value={occupationQuery}
              onChange={(e) => {
                setOccupationQuery(e.target.value)
                setShowOccList(true)
                setSearched(false)
              }}
              onFocus={() => setShowOccList(true)}
              placeholder="Select occupation"
              className="w-full border border-white/30 bg-white px-3 py-2.5 text-sm text-[#0f172a] outline-none ring-[#93c5fd] focus:ring-2"
            />
            {showOccList && occupationSuggestions.length > 0 && (
              <ul className="absolute z-20 mt-1 max-h-56 w-full overflow-auto border border-[#dbe7f3] bg-white text-[#0f172a] shadow-lg">
                {occupationSuggestions.map((o) => (
                  <li key={o.code}>
                    <button
                      type="button"
                      onClick={() => pickOccupation(o)}
                      className="flex w-full items-start gap-2 px-3 py-2 text-left text-sm hover:bg-[#e8f1ff]"
                    >
                      <span className="w-16 shrink-0 font-mono text-xs text-[#0b3b75]">{o.code}</span>
                      <span>
                        <span className="block font-medium">{o.en}</span>
                        <span className="block text-xs text-slate-500" dir="rtl">{o.ar}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* 2. Occupation Code */}
          <div>
            <label className="mb-1 block text-sm font-medium text-white">
              Occupation Code
              <span className="ml-1 text-xs font-normal text-slate-300">(SSCO)</span>
            </label>
            <input
              value={occupationCode}
              onChange={(e) => {
                setOccupationCode(e.target.value.replace(/[^\d]/g, '').slice(0, 6))
                setSearched(false)
              }}
              placeholder="Enter code"
              inputMode="numeric"
              className="w-full border border-white/30 bg-white px-3 py-2.5 font-mono text-sm text-[#0f172a] outline-none ring-[#93c5fd] focus:ring-2"
            />
          </div>

          {/* 3. Country of Residence */}
          <div>
            <label className="mb-1 block text-sm font-medium text-white">Country of Residence</label>
            <select
              value={countryId}
              onChange={(e) => onCountryChange(e.target.value)}
              className="w-full border border-white/30 bg-white px-3 py-2.5 text-sm text-[#0f172a] outline-none ring-[#93c5fd] focus:ring-2"
            >
              <option value="">Select country</option>
              {PACC_COUNTRIES.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={runSearch}
            className="border border-white bg-white px-4 py-2.5 text-sm font-semibold text-[#0b3b75]"
          >
            Search
          </button>
        </div>
      </div>

      {searched && !countryId && (
        <p className="border border-orange-200 bg-orange-50 px-3 py-2 text-sm text-orange-800">
          Please select <strong>Country of Residence</strong> (same as official PACC). Ghana and other countries are in the list.
        </p>
      )}

      {selected && track && (
        <div className="border border-[#dbe7f3] bg-white p-5 print-break">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563eb]">Accreditation result</p>
              <h3 className="mt-1 text-xl font-semibold text-[#0f172a]">{selected.en}</h3>
              <p className="mt-0.5 text-sm text-slate-500" dir="rtl">{selected.ar}</p>
              <p className="mt-2 font-mono text-sm text-[#0b3b75]">
                Occupation Code: {selected.code} · Group {selected.group} · {selected.groupName}
              </p>
              {selectedCountry && (
                <p className="mt-1 text-sm text-slate-700">
                  Country of Residence: <strong>{selectedCountry.name}</strong>
                </p>
              )}
              {inferred && (
                <p className="mt-1 text-sm font-medium text-slate-700">
                  Applicant type: {inferred.name} · {inferred.qvpLabel}
                </p>
              )}
            </div>
            <span className={`border px-3 py-1.5 text-xs font-bold uppercase tracking-wide ${TONE[track.tone]}`}>
              {track.short}
            </span>
          </div>

          <div className={`mt-4 border px-4 py-3 ${TONE[track.tone]}`}>
            <p className="font-semibold">{track.label}</p>
            <p className="mt-1 text-sm opacity-90">{track.summary}</p>
          </div>

          {selected.extras?.length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {selected.extras.map((x) => (
                <li key={x} className="border border-[#dbe7f3] bg-[#f4f8fc] px-3 py-2 text-sm">
                  <span className="font-semibold uppercase text-[#0b3b75]">{x}: </span>
                  {EXTRA_INFO[x]}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">What to collect</h4>
            <ul className="mt-2 space-y-1.5 text-sm">
              {track.docs.map((d) => (
                <li key={d} className="flex gap-2">
                  <span className="text-[#2563eb]">▸</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://pacc.sa/"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex text-sm font-semibold text-[#2563eb] underline underline-offset-2"
            >
              Open official pacc.sa →
            </a>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                onSelect?.(null)
                setOccupationQuery('')
                setOccupationCode('')
                setSearched(false)
              }}
              className="border border-[#dbe7f3] px-3 py-2 text-sm font-medium"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => {
                const lines = [
                  `Professional Accreditation search`,
                  `Occupation: ${selected.en}`,
                  `Occupation Code: ${selected.code}`,
                  `Country of Residence: ${selectedCountry?.name || 'not selected'}`,
                  `Program: ${track.label}`,
                  `QVP needed: ${inferred?.qvpNeeded ? 'YES' : 'NO'}`,
                  track.summary,
                ]
                navigator.clipboard.writeText(lines.join('\n'))
              }}
              className="bg-[#2563eb] px-3 py-2 text-sm font-semibold text-white"
            >
              Copy result
            </button>
          </div>
        </div>
      )}

      {searched && (
        <div className="overflow-hidden border border-[#dbe7f3] bg-white">
          <div className="flex items-center justify-between border-b border-[#dbe7f3] px-4 py-3">
            <h3 className="font-semibold">Search results</h3>
            <span className="text-xs text-slate-500">
              {results.length} shown
              {selectedCountry ? ` · ${selectedCountry.name}` : ''}
            </span>
          </div>
          <ul className="max-h-[48vh] divide-y divide-[#dbe7f3] overflow-auto">
            {results.map((o) => {
              const t = TRACK_INFO[o.track]
              const active = o.code === selectedCode
              return (
                <li key={o.code}>
                  <button
                    type="button"
                    onClick={() => pickOccupation(o)}
                    className={`flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-[#f4f8fc] ${
                      active ? 'bg-[#e8f1ff]' : ''
                    }`}
                  >
                    <span className="mt-0.5 w-16 shrink-0 font-mono text-xs text-[#0b3b75]">{o.code}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">{o.en}</span>
                      <span className="block text-xs text-slate-500" dir="rtl">{o.ar}</span>
                    </span>
                    <span className={`shrink-0 border px-2 py-0.5 text-[10px] font-bold uppercase ${TONE[t.tone]}`}>
                      {t.short}
                    </span>
                  </button>
                </li>
              )
            })}
            {results.length === 0 && (
              <li className="px-4 py-8 text-center text-sm text-slate-500">
                No occupation found. Use the name exactly as on the visa, or enter the Occupation Code.
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
