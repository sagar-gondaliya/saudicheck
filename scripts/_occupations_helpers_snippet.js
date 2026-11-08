export const TRACK_INFO = {
  qvp: {
    id: 'qvp',
    label: 'QVP / PACC required',
    short: 'QVP YES',
    tone: 'required',
    summary: 'Qualification Verification (Professional Accreditation) is required for SSCO groups 1–3 (Managers, Professionals, Technicians).',
    docs: ['Degree / diploma + transcript', 'Experience letter(s)', 'Passport scan', 'Job offer / contract / block profession match', 'QVP/PACC portal certificate before visa stamp'],
    portal: 'https://professionalaccreditation.qiwa.sa/',
  },
  svp: {
    id: 'svp',
    label: 'Skills Verification (exam) — not QVP docs',
    short: 'SVP EXAM',
    tone: 'conditional',
    summary: 'Groups 4–8 usually need Skills Verification (practical/theory exam), not academic QVP document verification.',
    docs: ['Book SVP / skills test at approved centre', 'Passport', 'Match exact visa profession', 'Pass certificate (often valid ~5 years)'],
    portal: 'https://pacc.sa/',
  },
  scfhs: {
    id: 'scfhs',
    label: 'Healthcare path (SCFHS) — not standard QVP',
    short: 'SCFHS',
    tone: 'conditional',
    summary: 'Doctors, nurses, pharmacists and most health roles go through SCFHS (Mumaris) + DataFlow, not the normal QVP portal.',
    docs: ['DataFlow primary source verification', 'SCFHS / Mumaris Plus classification', 'Degree + licence documents', 'Then visa stamping with health registration evidence'],
    portal: 'https://www.scfhs.org.sa/',
  },
  usually_none: {
    id: 'usually_none',
    label: 'Usually no QVP (elementary)',
    short: 'NO QVP',
    tone: 'optional',
    summary: 'Group 9 elementary occupations usually do not need QVP. Some specific codes may still need Skills Verification — confirm on the PACC portal.',
    docs: ['Confirm exact SSCO code on PACC / Qiwa', 'Standard visa docs (passport, medical, wakala, contract)'],
    portal: 'https://pacc.sa/knowledgecenter?program=qvp',
  },
  check_portal: {
    id: 'check_portal',
    label: 'Confirm on PACC portal',
    short: 'CHECK',
    tone: 'conditional',
    summary: 'Could not classify confidently. Search this profession on the official Professional Accreditation portal.',
    docs: ['Search occupation on PACC', 'Follow portal instruction for that code'],
    portal: 'https://professionalaccreditation.qiwa.sa/',
  },
};

export const EXTRA_INFO = {
  sce: 'Saudi Council of Engineers (SCE) professional accreditation often also required for engineers.',
  socpa: 'SOCPA registration often required for accounting / finance professions.',
  dataflow: 'DataFlow verification required for healthcare licensing.',
};

export function occupationMatches(occ, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const hay = [occ.code, occ.en, occ.ar, occ.groupName, ...(occ.aliases || [])].join(' ').toLowerCase();
  return q.split(/\s+/).every((part) => hay.includes(part));
}

export function getTrack(occ) {
  return TRACK_INFO[occ.track] || TRACK_INFO.check_portal;
}
