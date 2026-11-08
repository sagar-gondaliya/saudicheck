/** White collar vs blue collar applicant bands for Saudi work visas / PACC */

export const SKILL_LEVELS = [
  {
    id: 'white_collar',
    name: 'White collar / High-skilled',
    short: 'White collar',
    sscoGroups: '1–3',
    examples: 'Engineer, accountant, IT, manager, teacher, architect, marketing specialist',
    qvpNeeded: true,
    qvpLabel: 'QVP / PACC certificate REQUIRED',
    trackDefault: 'qvp',
    filterTracks: ['qvp'],
    summary:
      'Managers, professionals and technicians (SSCO groups 1–3). Academic qualification + experience are verified on the Professional Accreditation (QVP/PACC) portal before visa stamping.',
    details: [
      'QVP / PACC certificate is mandatory for most white-collar work visas.',
      'Prepare: degree + transcript, experience letters, passport scan, contract/job offer matching the exact SSCO profession.',
      'Mosadaqa / Cultural Bureau degree authentication is often needed together with QVP.',
      'Engineers may also need Saudi Council of Engineers (SCE) registration.',
      'Accountants / finance roles may also need SOCPA.',
      'Profession on block visa, contract and QVP application must match exactly.',
    ],
    docsImpact: {
      qvp: { status: 'required', note: 'Required for white-collar jobs. Get certificate on pacc.sa.' },
      degree: { status: 'required', note: 'Degree must match the visa job title.' },
      transcript: { status: 'conditional', note: 'Usually uploaded with QVP.' },
      experience_letter: { status: 'conditional', note: 'Often needed for QVP experience check.' },
      mosadaqa: { status: 'conditional', note: 'Degree authentication often needed.' },
      dataflow: { status: 'not_needed', note: 'Only for healthcare roles.' },
    },
  },
  {
    id: 'blue_collar',
    name: 'Blue collar / Skilled trades',
    short: 'Blue collar',
    sscoGroups: '4–8',
    examples: 'Electrician, plumber, welder, HVAC tech, driver, mason, cook, security guard, mechanic',
    qvpNeeded: false,
    qvpLabel: 'QVP certificate NOT required',
    trackDefault: 'svp',
    filterTracks: ['svp'],
    summary:
      'Clerical, service, craft, operator and related skilled trades (SSCO groups 4–8). These roles generally do NOT need a QVP academic certificate. Many need Skills Verification (SVP) — a practical/theory exam — instead.',
    details: [
      'Do NOT collect QVP/PACC academic certificate for typical blue-collar trades.',
      'Skills Verification (SVP) exam is the usual accreditation path where required.',
      'Focus docs: passport, photos, GAMCA/medical (where applicable), e-Wakala, block visa, attested contract, CR, PCC if mission asks.',
      'Degree/Mosadaqa are usually not the main gate for trades (unless a specific mission asks).',
      'Exact visa profession code still matters for Qiwa / block / wakala.',
      'Some countries still need manpower/emigration clearance for workers.',
    ],
    docsImpact: {
      qvp: { status: 'not_needed', note: 'Blue collar / skilled trade — QVP certificate usually NOT required.' },
      mosadaqa: { status: 'not_needed', note: 'Academic Mosadaqa usually not required for blue-collar SVP track.' },
      degree: { status: 'conditional', note: 'Not the main requirement; skills exam / trade papers matter more.' },
      experience_letter: { status: 'conditional', note: 'Useful as supporting file; not a QVP substitute.' },
      dataflow: { status: 'not_needed', note: 'Not a healthcare SCFHS role.' },
    },
  },
  {
    id: 'basic',
    name: 'Basic / Elementary',
    short: 'Basic',
    sscoGroups: '9',
    examples: 'Cleaner, labourer, helper, kitchen helper, loader, domestic worker (category-dependent)',
    qvpNeeded: false,
    qvpLabel: 'QVP usually NOT required',
    trackDefault: 'usually_none',
    filterTracks: ['usually_none'],
    summary:
      'Elementary occupations (SSCO group 9). QVP academic certificate is usually not required. Confirm on PACC if a specific code still asks for skills verification.',
    details: [
      'Do not start QVP unless the exact SSCO code on PACC says so.',
      'Standard worker visa docs + medical + wakala/contract are the priority.',
      'Some group-9 codes may still need SVP — always check the code.',
      'Domestic / household categories may use separate Musaned rules.',
    ],
    docsImpact: {
      qvp: { status: 'not_needed', note: 'Elementary / basic — QVP usually not required.' },
      mosadaqa: { status: 'not_needed', note: 'Usually not required.' },
      degree: { status: 'not_needed', note: 'Usually not required for elementary roles.' },
      dataflow: { status: 'not_needed', note: 'Not healthcare.' },
    },
  },
  {
    id: 'healthcare',
    name: 'Healthcare (special path)',
    short: 'Healthcare',
    sscoGroups: 'Health codes',
    examples: 'Doctor, nurse, pharmacist, dentist, lab tech, physiotherapist',
    qvpNeeded: false,
    qvpLabel: 'Not standard QVP — use SCFHS / DataFlow',
    trackDefault: 'scfhs',
    filterTracks: ['scfhs'],
    summary:
      'Most health professions do not use the normal QVP portal. They go through SCFHS (Mumaris Plus) and DataFlow primary-source verification.',
    details: [
      'Do not treat this as normal white-collar QVP.',
      'Required: DataFlow report + SCFHS classification / Mumaris.',
      'Degree, licence, and experience docs follow SCFHS checklist.',
      'Then proceed with country visa stamping docs.',
    ],
    docsImpact: {
      qvp: { status: 'not_needed', note: 'Healthcare uses SCFHS/Mumaris — not standard QVP portal.' },
      dataflow: { status: 'required', note: 'DataFlow primary source verification required.' },
      degree: { status: 'required', note: 'Degree + professional licence for SCFHS.' },
      mosadaqa: { status: 'conditional', note: 'Follow SCFHS document path for the specialty.' },
    },
  },
]

export function getSkillLevel(id) {
  return SKILL_LEVELS.find((s) => s.id === id) || null
}

/** Infer skill band from an SSCO occupation track */
export function skillLevelFromOccupation(occupation) {
  if (!occupation) return null
  if (occupation.track === 'scfhs') return getSkillLevel('healthcare')
  if (occupation.track === 'qvp') return getSkillLevel('white_collar')
  if (occupation.track === 'svp') return getSkillLevel('blue_collar')
  if (occupation.track === 'usually_none') return getSkillLevel('basic')
  return null
}
