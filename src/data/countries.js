/**
 * Country → city → visa checklist data.
 * Built from embassy/consulate guidance, recruitment practice, and Hague apostille rules (Saudi joined Dec 2022).
 * Always reconfirm with the filing mission — rules change.
 */

const R = 'required'
const C = 'conditional'
const O = 'optional'

function d(id, status, note) {
  return { id, status, note: note || '' }
}

const SPONSOR_CORE = [
  d('block_visa', R, 'From Saudi sponsor / MOFA.'),
  d('ewakala', R, 'Must name the correct agent or Tasheer center for the filing city.'),
  d('employment_contract', R, 'Attested by Saudi Chamber + MOFA; profession must match block.'),
  d('original_contract', C, 'Some missions/agents insist on original attested contract, not a scan/copy.'),
  d('visa_support_letter', R, 'Attested sponsor letter with name, profession, block number.'),
  d('commercial_registration', R, 'Copy of Saudi inviting company CR — mandatory with work/block visa company file.'),
  d('job_offer', C, 'Keep with file; some missions ask for it separately.'),
]

const WORK_BASE = [
  d('passport', R),
  d('photos', R),
  d('enjaz_form', R),
  ...SPONSOR_CORE,
  d('degree', R, 'Must relate to the profession on the visa (white collar). Blue collar may be conditional.'),
  d('transcript', C, 'Often needed with degree for QVP / Mosadaqa.'),
  d('experience_letter', C, 'Increasingly required for QVP white-collar files.'),
  d('degree_attestation', C, 'Local attestation/apostille chain where educational docs are submitted.'),
  d('degree_apostille', C, 'Hague apostille where Saudi accepts apostille from that country.'),
  d('qvp', C, 'Needed for most white-collar jobs. Not for most trade jobs.'),
  d('mosadaqa', C, 'Often needed with white-collar degrees.'),
  d('arabic_translation', C, 'When receiving office asks for Arabic of attested docs.'),
  d('medical_report', R, 'Employment medical (GAMCA/Wafid or mission-approved clinic depending on country).'),
  d('medical_apostille', C, 'Required at some Western missions (e.g. UK FCDO / AU DFAT).'),
  d('police_clearance', C, 'Varies by nationality and mission — required in UK/USA/AU/many GCC-filing posts; often waived for Indian nationals at New Delhi/Mumbai work stamping.'),
  d('police_apostille', C, 'Where PCC must be apostilled/legalized (e.g. FCDO on ACRO).'),
  d('cv', O),
  d('final_exit', C, 'If previously employed in KSA.'),
  d('driving_licence', C, 'If profession is driver.'),
  d('dataflow', C, 'Healthcare professions only (SCFHS path).'),
  d('manpower_clearance', C, 'Where home-country emigration clearance applies.'),
]

/**
 * Business VISIT visa — not employment.
 * Official pattern (e.g. Saudi Embassy Washington business checklist + common mission practice):
 * invitation + host CR + home employer letter + itinerary. No block visa, e-wakala, QVP, or employment medical.
 */
const BUSINESS_BASE = [
  d('passport', R, 'Valid 6+ months; usually 2 blank visa pages.'),
  d('photos', R),
  d('enjaz_form', R, 'Online application via Enjaz / ksavisa.'),
  d('invitation_letter', R, 'Electronic / MOFA-approved invitation from the Saudi host company.'),
  d('commercial_registration', R, 'Copy of inviting Saudi company Commercial Registration (CR).'),
  d('employer_letter', R, 'Cover letter from applicant’s home employer stating position and business purpose of travel.'),
  d('flight_reservation', R, 'Travel itinerary / flight reservation (avoid buying non-refundable tickets before approval where advised).'),
  d('hotel_reservation', C, 'Hotel booking or host accommodation details — often requested.'),
  d('bank_statement', C, 'Recent statements if the mission asks for proof of means.'),
  d('travel_insurance', C, 'If the filing mission requests it.'),
  d('residence_id', C, 'Required if passport nationality differs from the filing country (e.g. UK BRP, Emirates ID, US green card).'),
  d('cv', C, 'Some business-bridge / visit channels still ask for a short CV.'),
  // Explicitly not employment docs:
  d('qvp', 'not_needed', 'QVP/PACC is for employment qualification verification — not for business-visit visas.'),
  d('block_visa', 'not_needed', 'Block / work authorization is for employment visas only.'),
  d('ewakala', 'not_needed', 'E-Wakala for employment stamping agents — not used for standard business visit.'),
  d('employment_contract', 'not_needed', 'Employment contract is for work visas only.'),
  d('medical_report', 'not_needed', 'Employment medical is not part of a standard short business-visit file (mission may still request extras).'),
  d('police_clearance', 'not_needed', 'PCC is normally for work/residence — not a standard business-visit requirement (rare mission exceptions).'),
]

export const ON_ARRIVAL_BASE = {
  docs: [
    d('passport', R, 'Check if nationality/category is eligible for work-on-arrival / special entry — most employment still needs a pre-stamped work visa.'),
    d('photos', R),
    d('job_offer', R),
    d('employment_contract', C),
    d('invitation_letter', C),
    d('commercial_registration', C),
    d('residence_id', C),
    d('switching_docs', C, 'If converting status after arrival — follow Qiwa / Jawazat rules.'),
  ],
  tips: [
    'Most workers cannot simply “work on arrival”. Confirm eligibility before promising this category to a client.',
    'If not eligible, use standard Work / Temporary Work checklist instead.',
  ],
}

const FAMILY_BASE = [
  d('dependent_passport', R),
  d('photos', R),
  d('enjaz_form', R),
  d('sponsor_iqama', R),
  d('sponsor_passport', R),
  d('marriage_certificate', C, 'Required for spouse.'),
  d('birth_certificate', C, 'Required for children.'),
  d('medical_report', C, 'Usually for dependents 12+ / 16+ depending on mission.'),
  d('vaccination_certificate', C, 'Children.'),
  d('residence_id', C, 'If filing outside home country.'),
]

const TEMP_WORK_BASE = [
  d('passport', R),
  d('photos', R),
  d('enjaz_form', R),
  d('block_visa', R),
  d('ewakala', R),
  d('employment_contract', R, 'Or temporary assignment contract, MOFA/Chamber attested.'),
  d('visa_support_letter', R),
  d('commercial_registration', R, 'Saudi company CR copy — required with sponsor company file.'),
  d('degree', C, 'Depends on profession / mission.'),
  d('qvp', C, 'May apply for white-collar temporary employment — confirm profession on pacc.sa.'),
  d('medical_report', R),
  d('police_clearance', C, 'Follow the same nationality/mission PCC rule as full work visas.'),
]

const IQAMA_NOTES = [
  d('passport', R, 'Entry visa stamped; passport held by employer during Iqama process.'),
  d('employment_contract', R, 'Arabic contract typically used for Qiwa / Absher.'),
  d('medical_report', R, 'In-Kingdom medical + fingerprinting after arrival.'),
  d('switching_docs', C, 'For change of profession, transfer, or status change.'),
]

export const COUNTRIES = [
  {
    id: 'india',
    name: 'India',
    region: 'Asia',
    flag: '🇮🇳',
    notes:
      'Saudi diplomatic missions: New Delhi Embassy and Mumbai Consulate. Official Tasheer Saudi Visa Service Centres also operate in Hyderabad, Chennai, Bengaluru, Kochi and other listed cities (book on vc.tasheer.com). GAMCA/Wafid medical is mandatory for work. MEA Apostille (Hague) since Dec 2022. QVP/Mosadaqa may apply for white-collar. E-Wakala must match the authorized agent/mission channel.',
    cities: [
      {
        id: 'delhi',
        name: 'New Delhi',
        mission: 'Embassy of Saudi Arabia, New Delhi',
        cityNotes:
          'Delhi route often stricter on attested degree chain and white-collar verification. Some agents still request MEA-apostilled PCC for certain residence/family files even when Indian nationals are broadly PCC-exempt for visit. Wakala must be to a Delhi-licensed agent.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report' && x.id !== 'police_clearance'),
              d('gamca_medical', R, 'GAMCA/Wafid slip assigned center in NCR only.'),
              d('degree_attestation', R, 'State HRD/DTE → (SACA if required) → MEA Apostille.'),
              d('degree_apostille', R, 'MEA Apostille on degree.'),
              d('qvp', C, 'Common for Specialist/Consultant and many professional categories.'),
              d('mosadaqa', C, 'Often with QVP for bachelor’s degree authentication.'),
              d('police_clearance', 'not_needed', 'Waived for Indian nationals applying for work entry visas at New Delhi / Mumbai (official exemption). Family/residence files may still differ.'),
              d('police_apostille', 'not_needed', 'Not needed when PCC is waived.'),
              d('manpower_clearance', C, 'eMigrate / emigration clearance where profession requires.'),
            ],
            tips: [
              'Match e-Wakala agent exactly to Delhi Embassy card holder.',
              'Do not submit medical outside India if stamping in Delhi.',
              'Profession on contract must match block visa title exactly.',
              'PCC is not required for standard Indian work stamping at New Delhi.',
            ],
          },
          business: {
            docs: BUSINESS_BASE,
            tips: [
              'Business visit: Saudi invitation + host CR + home employer cover letter + travel itinerary.',
              'QVP, employment medical, block visa and PCC are not part of a standard business-visit file.',
            ],
          },
          resident_family: {
            docs: [
              ...FAMILY_BASE,
              d('marriage_certificate', R, 'MEA Apostille after state attestation.'),
              d('birth_certificate', C, 'MEA Apostille for children.'),
              d('gamca_medical', C, 'Often for dependents above age threshold.'),
              d('police_clearance', C, 'More often requested on Delhi residence files than Mumbai — confirm.'),
            ],
            tips: ['Delhi residence submissions historically asked PCC more than Mumbai — verify current practice.'],
          },
          temporary_work: {
            docs: [
              ...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R),
              d('degree_apostille', C),
            ],
            tips: ['Same GAMCA + wakala city rules as work visa.'],
          },
          iqama: { docs: IQAMA_NOTES, tips: ['After arrival: medical, biometrics, Iqama within sponsor timeline.'] },
        },
      },
      {
        id: 'mumbai',
        name: 'Mumbai',
        mission: 'Consulate General of Saudi Arabia, Mumbai',
        cityNotes:
          'Western India filing hub. Wakala must be to a Mumbai/Consulate-licensed agent (not a Delhi-only agent). GAMCA medical must be done in Mumbai-assigned centers. Document set is largely the same as Delhi, but agent checklists and PCC practice can differ.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report' && x.id !== 'police_clearance'),
              d('gamca_medical', R, 'GAMCA/Wafid assigned Mumbai center only.'),
              d('degree_attestation', R, 'State HRD (e.g. Maharashtra) → MEA Apostille.'),
              d('degree_apostille', R),
              d('qvp', C, 'Professional / white-collar categories.'),
              d('mosadaqa', C),
              d('police_clearance', 'not_needed', 'Waived for Indian nationals applying for work entry visas at New Delhi / Mumbai (official exemption).'),
              d('police_apostille', 'not_needed', 'Not needed when PCC is waived.'),
              d('manpower_clearance', C),
            ],
            tips: [
              'Never use a Delhi wakala for Mumbai stamping.',
              'GAMCA slip is city-locked — Mumbai medical for Mumbai stamp.',
              'PCC is not required for standard Indian work stamping at Mumbai.',
            ],
          },
          business: {
            docs: BUSINESS_BASE,
            tips: [
              'Business visit needs invitation + itinerary — not QVP or employment medical.',
            ],
          },
          resident_family: {
            docs: [
              ...FAMILY_BASE,
              d('marriage_certificate', R, 'Apostilled.'),
              d('birth_certificate', C, 'Apostilled.'),
              d('gamca_medical', C),
              d('police_clearance', C, 'Historically less common than Delhi for Mumbai residence — still confirm.'),
            ],
            tips: ['Agent reports often differ Delhi vs Mumbai on PCC for family residence.'],
          },
          temporary_work: {
            docs: [
              ...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R),
            ],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
      {
        id: 'hyderabad',
        name: 'Hyderabad',
        mission: 'Saudi Visa Service Center (Tasheer) – Hyderabad',
        cityNotes:
          'Official Tasheer VAC. GAMCA medical available locally. For employment files, wakala must still match the authorized Delhi/Mumbai mission channel when required.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R, 'Local Hyderabad GAMCA assignment.'),
              d('degree_apostille', R, 'Telangana HRD → MEA.'),
              d('qvp', C),
              d('mosadaqa', C),
            ],
            tips: ['Decide Delhi vs Mumbai stamp mission first, then set wakala accordingly.'],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: {
            docs: [...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'), d('gamca_medical', R)],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
      {
        id: 'chennai',
        name: 'Chennai',
        mission: 'Saudi Visa Service Center (Tasheer) – Chennai',
        cityNotes: 'Official Tasheer VAC. Local GAMCA possible; employment wakala must match authorized Delhi/Mumbai channel when required.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R),
              d('degree_apostille', R, 'Tamil Nadu HRD → MEA.'),
              d('qvp', C),
              d('mosadaqa', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: {
            docs: [...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'), d('gamca_medical', R)],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
      {
        id: 'bangalore',
        name: 'Bengaluru',
        mission: 'Saudi Visa Service Center (Tasheer) – Bengaluru',
        cityNotes: 'Official Tasheer VAC. Strong IT/professional volume; QVP/Mosadaqa more common on specialist visas.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R),
              d('degree_apostille', R, 'Karnataka HRD → MEA.'),
              d('qvp', C, 'Frequent for tech/professional roles.'),
              d('mosadaqa', C),
              d('experience_letter', C, 'Often needed for QVP.'),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: {
            docs: [...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'), d('gamca_medical', R)],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
      {
        id: 'kochi',
        name: 'Kochi / Kerala',
        mission: 'Saudi Visa Service Center (Tasheer) – Kochi (also Calicut/Malappuram)',
        cityNotes: 'Official Tasheer VAC corridor. High Gulf recruitment volume. Confirm which Kerala centre is open on vc.tasheer.com.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R, 'Kerala GAMCA cities.'),
              d('degree_apostille', R),
              d('manpower_clearance', C),
              d('qvp', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: {
            docs: [...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'), d('gamca_medical', R)],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'uk',
    name: 'United Kingdom',
    region: 'Europe',
    flag: '🇬🇧',
    notes:
      'Applications handled via Tasheer visa centers. ACRO police certificate + FCDO apostille are standard for work. QVP and Mosadaqa commonly required. Non-British passport holders must prove UK residence.',
    cities: [
      {
        id: 'london',
        name: 'London',
        mission: 'Saudi Embassy / Tasheer London',
        cityNotes: 'Primary UK filing point. E-Wakala typically addressed to Tasheer (confirm current authorized name).',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('residence_id', C, 'UK visa/BRP if not British passport.'),
              d('qvp', R, 'UK is on expanded QVP/PACC list.'),
              d('mosadaqa', R, 'Degree authentication via Mosadaqa / Cultural Bureau process.'),
              d('degree_apostille', R, 'FCDO apostille after notary where required.'),
              d('police_clearance', R, 'ACRO Police Certificate — preferably “No Trace” (mandatory for UK work visas).'),
              d('police_apostille', R, 'FCDO apostille on ACRO.'),
              d('medical_apostille', R, 'FCDO attestation/apostille of medical common.'),
              d('experience_letter', C, 'Often required for QVP (2–6 years).'),
            ],
            tips: [
              'If ACRO is not “No Trace”, sponsor may need MOFA-attested exemption letter.',
              'Start ACRO + QVP early — longest lead times.',
            ],
          },
          business: {
            docs: [...BUSINESS_BASE, d('residence_id', C, 'Non-UK nationals filing in the UK.')],
            tips: [
              'Business visit: invitation + Saudi CR + UK employer cover letter + itinerary.',
              'Do not collect QVP / ACRO / employment medical for a standard business visit.',
            ],
          },
          resident_family: {
            docs: [
              ...FAMILY_BASE,
              d('marriage_certificate', R, 'Apostilled.'),
              d('birth_certificate', C, 'Apostilled.'),
            ],
            tips: [],
          },
          temporary_work: {
            docs: [
              ...TEMP_WORK_BASE,
              d('qvp', C),
              d('police_clearance', R, 'ACRO + FCDO.'),
              d('medical_apostille', R),
            ],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
                ],
  },

  {
    id: 'usa',
    name: 'United States',
    region: 'Americas',
    flag: '🇺🇸',
    notes:
      'Employment visas via Saudi Embassy Washington DC and consulates (Houston, Los Angeles, New York). There is no Saudi consulate in Chicago — Midwest applicants file through the mission authorized on the wakala/agent letter. Degrees need Saudi Arabian Cultural Mission (SACM) authentication. Work files need local police + FBI, medical with labs, block visa, e-POA, Saudi company CR, and MOFA/Chamber-attested contract.',
    cities: [
      {
        id: 'washington',
        name: 'Washington, DC',
        mission: 'Royal Embassy of Saudi Arabia',
        cityNotes: 'Main embassy filing. SACM authentication for US degrees is critical. Company CR is part of the standard US work/block package.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('commercial_registration', R, 'Mandatory — copy of inviting Saudi company CR with work/block file.'),
              d('qvp', R, 'USA on expanded QVP list.'),
              d('mosadaqa', C, 'May apply alongside cultural mission authentication.'),
              d('degree_attestation', R, 'Notary → (state) → SACM authentication → Saudi Embassy notarization as required.'),
              d('police_clearance', R, 'Local/state police clearance PLUS FBI Identity History Summary — both required at US Saudi posts for work visas.'),
              d('police_apostille', C, 'Authenticate/notarize as the mission instructs for US police/FBI reports.'),
              d('medical_report', R, '≤ 3 months; include lab results; doctor license #.'),
              d('cv', R, 'Often requested on US embassy employment files.'),
            ],
            tips: [
              'Submit Saudi company CR with attested contract and block visa slip.',
              'Non-US degrees may need authentication in the issuing country first.',
              'Budget time for both local police clearance and FBI report.',
            ],
          },
          business: {
            docs: [
              ...BUSINESS_BASE,
              d('employer_letter', R, 'US employer letter to the Embassy confirming position and business purpose of travel.'),
              d('commercial_registration', R, 'Saudi host CR + often a copy of the US company registration as well.'),
              d('residence_id', C, 'Green card / US residence proof if not a US citizen.'),
            ],
            tips: [
              'Official US embassy business checklist: invitation, host CR, US employer letter — not QVP or work medical.',
              'Include flight itinerary; do not treat this like an employment block file.',
            ],
          },
          resident_family: {
            docs: [
              ...FAMILY_BASE,
              d('marriage_certificate', R, 'Authenticated.'),
              d('birth_certificate', C),
            ],
            tips: [],
          },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
      {
        id: 'houston',
        name: 'Houston',
        mission: 'Saudi Consulate / authorized channel',
        cityNotes: 'Same US work package as embassy: CR, contract, block slip, SACM degree path. Confirm consulate jurisdiction/states.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('commercial_registration', R, 'Mandatory — Saudi inviting company CR copy.'),
              d('qvp', R),
              d('degree_attestation', R, 'SACM path for US credentials.'),
              d('police_clearance', R, 'Local/state police clearance PLUS FBI Identity History Summary.'),
            ],
            tips: ['Include company CR with sponsor file.', 'Use the mission named on the visa support / wakala letter.'],
          },
          business: {
            docs: BUSINESS_BASE,
            tips: ['Business visit: invitation + CR + US employer letter + itinerary — not work QVP/medical.'],
          },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
      {
        id: 'los_angeles',
        name: 'Los Angeles',
        mission: 'Saudi Consulate / authorized channel',
        cityNotes: 'West Coast filing; same US work package including mandatory Saudi company CR.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('commercial_registration', R, 'Mandatory — Saudi inviting company CR copy.'),
              d('qvp', R),
              d('degree_attestation', R),
              d('police_clearance', R, 'Local/state police clearance PLUS FBI Identity History Summary.'),
            ],
            tips: ['Include company CR with sponsor file.'],
          },
          business: {
            docs: BUSINESS_BASE,
            tips: ['Business visit: invitation + itinerary — not employment package.'],
          },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
      {
        id: 'new_york',
        name: 'New York',
        mission: 'Consulate General of Saudi Arabia – New York',
        cityNotes:
          'US work/block packages require Saudi company registration (CR) with the sponsor file. Invitation/support letters should be addressed to the New York Consulate for NY jurisdiction filings.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('commercial_registration', R, 'Mandatory for USA work/block visa — copy of inviting Saudi company CR.'),
              d('qvp', R),
              d('degree_attestation', R, 'SACM authentication for US degrees.'),
              d('police_clearance', R, 'Local/state police clearance PLUS FBI Identity History Summary.'),
              d('cv', R, 'Often requested with NY/US employment files.'),
              d('residence_id', C, 'Green card / US residence proof if not US citizen.'),
            ],
            tips: [
              'Include Saudi company CR with contract, block slip, and MOFA/Chamber-attested sponsor letter.',
              'Profession on contract must match block visa advice slip.',
              'Collect both local police clearance and FBI report for US work stamping.',
            ],
          },
          business: {
            docs: [
              ...BUSINESS_BASE,
              d('employer_letter', R, 'US employer letter confirming business purpose — address to the New York Consulate if filing in NY.'),
              d('residence_id', C, 'Green card / US residence proof if not US citizen.'),
            ],
            tips: [
              'Business visit checklist differs from work: invitation + CR + employer letter + itinerary.',
              'No QVP / block visa / employment medical for standard business visit.',
            ],
          },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'canada',
    name: 'Canada',
    region: 'Americas',
    flag: '🇨🇦',
    notes:
      'Canada joined Apostille Convention (2024). Degrees typically need notary + Global Affairs Canada + Saudi Cultural Bureau (Ottawa). Medical must include full labs. Electronic Tafweed in applicant name is important.',
    cities: [
      {
        id: 'ottawa',
        name: 'Ottawa',
        mission: 'Saudi Embassy / Cultural Bureau Ottawa',
        cityNotes: 'Cultural Bureau authentication for Canadian degrees is a known bottleneck.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('qvp', R, 'Canada on QVP list.'),
              d('degree_attestation', R, 'Notary → Global Affairs Canada → Saudi Cultural Bureau Ottawa.'),
              d('degree_apostille', C, 'Apostille route may apply depending on document type and current embassy practice.'),
              d('police_clearance', R),
              d('medical_report', R, 'Full labs; ≤ 3 months; provincial college certification often required.'),
            ],
            tips: ['Tafweed/e-POA should be in applicant name (not random agency) unless mission allows agent.'],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
                ],
  },

  {
    id: 'uae',
    name: 'United Arab Emirates',
    region: 'Gulf',
    flag: '🇦🇪',
    notes:
      'For residents filing from UAE (any nationality). Emirates ID / residence is essential. Submission via Saudi missions in Abu Dhabi / Dubai channels. Attested degrees + medical + police clearance typical for employment.',
    cities: [
      {
        id: 'dubai',
        name: 'Dubai',
        mission: 'Saudi Consulate / visa channel – Dubai',
        cityNotes: 'Most common UAE filing city for employment visas of UAE residents.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('residence_id', R, 'Emirates ID + residence visa page.'),
              d('degree_attestation', R, 'UAE MOFA attestation / apostille path for docs as applicable.'),
              d('police_clearance', R, 'UAE good conduct certificate commonly required.'),
              d('qvp', C, 'Depends on nationality and profession.'),
              d('mosadaqa', C),
            ],
            tips: ['Passport nationality ≠ UAE — always attach Emirates ID.', 'Cancel/transfer UAE residency timing carefully vs Saudi stamp.'],
          },
          business: {
            docs: [...BUSINESS_BASE, d('residence_id', R, 'Emirates ID.')],
            tips: [],
          },
          resident_family: {
            docs: [...FAMILY_BASE, d('residence_id', R)],
            tips: [],
          },
          temporary_work: {
            docs: [...TEMP_WORK_BASE, d('residence_id', R)],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
      {
        id: 'abu_dhabi',
        name: 'Abu Dhabi',
        mission: 'Embassy of Saudi Arabia – Abu Dhabi',
        cityNotes: 'Embassy filing; document set similar to Dubai with embassy-specific intake.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('residence_id', R, 'Emirates ID.'),
              d('degree_attestation', R),
              d('police_clearance', R),
              d('qvp', C),
            ],
            tips: [],
          },
          business: { docs: [...BUSINESS_BASE, d('residence_id', R)], tips: [] },
          resident_family: { docs: [...FAMILY_BASE, d('residence_id', R)], tips: [] },
          temporary_work: { docs: [...TEMP_WORK_BASE, d('residence_id', R)], tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'qatar',
    name: 'Qatar',
    region: 'Gulf',
    flag: '🇶🇦',
    notes:
      'Separate country from UAE. Filing from Doha for Qatar residents. QVP listed for Qatar nationality in expanded program. Residence permit required for non-Qatari applicants.',
    cities: [
      {
        id: 'doha',
        name: 'Doha',
        mission: 'Saudi Embassy – Doha',
        cityNotes: 'Only major filing city in Qatar.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('residence_id', R, 'Qatar ID / RP for residents.'),
              d('degree_attestation', R),
              d('qvp', C, 'Qatar appears on expanded QVP nationality list.'),
              d('police_clearance', R),
            ],
            tips: [],
          },
          business: { docs: [...BUSINESS_BASE, d('residence_id', C)], tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'bahrain',
    name: 'Bahrain',
    region: 'Gulf',
    flag: '🇧🇭',
    notes: 'GCC resident filing via Manama. Residence CPR and attested qualifications typical.',
    cities: [
      {
        id: 'manama',
        name: 'Manama',
        mission: 'Saudi Embassy – Manama',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('residence_id', R),
              d('degree_attestation', R),
              d('police_clearance', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'kuwait',
    name: 'Kuwait',
    region: 'Gulf',
    flag: '🇰🇼',
    notes: 'File as Kuwait resident via Saudi Embassy Kuwait. Civil ID required.',
    cities: [
      {
        id: 'kuwait_city',
        name: 'Kuwait City',
        mission: 'Saudi Embassy – Kuwait',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('residence_id', R, 'Kuwait Civil ID.'),
              d('degree_attestation', R),
              d('police_clearance', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'oman',
    name: 'Oman',
    region: 'Gulf',
    flag: '🇴🇲',
    notes: 'Muscat filing for Oman residents switching to Saudi employment.',
    cities: [
      {
        id: 'muscat',
        name: 'Muscat',
        mission: 'Saudi Embassy – Muscat',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('residence_id', R),
              d('degree_attestation', R),
              d('police_clearance', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'egypt',
    name: 'Egypt',
    region: 'Africa / MENA',
    flag: '🇪🇬',
    notes:
      'Cairo is the main hub. Degree attestation via Egyptian MOFA + Saudi Cultural Attaché/Embassy. GAMCA medical. Ministry of Manpower emigration clearance is required for Egyptian workers.',
    cities: [
      {
        id: 'cairo',
        name: 'Cairo',
        mission: 'Saudi Embassy – Cairo',
        cityNotes: 'Primary filing city; GAMCA centers in Greater Cairo.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R, 'Approved Cairo/Alexandria GAMCA centers.'),
              d('degree_attestation', R, 'Egyptian MOFA + Saudi Cultural Attaché/Embassy.'),
              d('manpower_clearance', R, 'Ministry of Manpower emigration clearance.'),
              d('police_clearance', C),
              d('qvp', C),
            ],
            tips: ['Medical validity ~3 months — align with stamping date.', 'Manpower clearance is a hard stop for Egyptian nationals.'],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: {
            docs: [
              ...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R),
              d('manpower_clearance', R),
            ],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
      {
        id: 'alexandria',
        name: 'Alexandria',
        mission: 'GAMCA medical available; stamping via Cairo embassy channel',
        cityNotes: 'Medical can be local; visa stamping still typically through Cairo process/agents.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R),
              d('degree_attestation', R),
              d('manpower_clearance', R),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: {
            docs: [...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'), d('gamca_medical', R), d('manpower_clearance', R)],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'jordan',
    name: 'Jordan',
    region: 'Africa / MENA',
    flag: '🇯🇴',
    notes: 'Amman embassy filing. Attested degrees, medical, police clearance, and sponsor block/wakala are standard.',
    cities: [
      {
        id: 'amman',
        name: 'Amman',
        mission: 'Saudi Embassy – Amman',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_attestation', R, 'Jordanian MOFA + Saudi Embassy as required.'),
              d('police_clearance', R),
              d('qvp', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'morocco',
    name: 'Morocco',
    region: 'Africa / MENA',
    flag: '🇲🇦',
    notes: 'Rabat/Casablanca channels. Apostille available (Hague). Medical + attested qualifications + sponsor docs.',
    cities: [
      {
        id: 'rabat',
        name: 'Rabat',
        mission: 'Saudi Embassy – Rabat',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', C),
              d('medical_apostille', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
          ],
  },

  {
    id: 'south_africa',
    name: 'South Africa',
    region: 'Africa',
    flag: '🇿🇦',
    notes: 'Apostille country. Pretoria embassy is main mission. Police clearance + medical + apostilled degree common.',
    cities: [
      {
        id: 'pretoria',
        name: 'Pretoria',
        mission: 'Saudi Embassy – Pretoria',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_apostille', R, 'DIRCO apostille.'),
              d('police_clearance', R),
              d('police_apostille', R),
              d('medical_apostille', C),
              d('qvp', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
                ],
  },

  {
    id: 'nigeria',
    name: 'Nigeria',
    region: 'Africa',
    flag: '🇳🇬',
    notes: 'Lagos/Abuja filing. Degree attestation chain + medical + police report heavily scrutinized.',
    cities: [
      {
        id: 'abuja',
        name: 'Abuja',
        mission: 'Saudi Embassy – Abuja',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_attestation', R, 'Nigeria MFA + Saudi Embassy attestation path.'),
              d('police_clearance', R),
              d('gamca_medical', C, 'Use approved centers if designated for Nigeria.'),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
          ],
  },

  {
    id: 'kenya',
    name: 'Kenya',
    region: 'Africa',
    flag: '🇰🇪',
    notes: 'Nairobi embassy filing for East Africa corridor.',
    cities: [
      {
        id: 'nairobi',
        name: 'Nairobi',
        mission: 'Saudi Embassy – Nairobi',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_attestation', R),
              d('police_clearance', R),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'ghana',
    name: 'Ghana',
    region: 'Africa',
    flag: '🇬🇭',
    notes:
      'Filing via Saudi Embassy in Accra. Ghana is on the Wafid (GAMCA) medical list for GCC work visas. White-collar roles need attested degree + QVP/PACC where applicable; blue-collar trades usually need Wafid medical + SVP (not QVP). Police clearance and sponsor block/wakala/contract/CR are standard.',
    cities: [
      {
        id: 'accra',
        name: 'Accra',
        mission: 'Embassy of Saudi Arabia – Accra (Roman Ridge / Airport Residential Area)',
        cityNotes:
          'Main Ghana filing city. Wafid/GAMCA medical is booked via wafid.com and assigned to an approved Accra-area centre. Do medical in Ghana if stamping in Accra.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R, 'Wafid/GAMCA medical mandatory for Ghana nationals on GCC work track — book via official Wafid portal; centre is auto-assigned.'),
              d('degree_attestation', R, 'Ghana MFA attestation + Saudi Embassy Accra legalization as required for white-collar / professional roles.'),
              d('police_clearance', R, 'Ghana Police Criminal Check / PCC — typically within 6 months.'),
              d('qvp', C, 'Required for white collar / SSCO groups 1–3. Not for typical blue-collar trades.'),
              d('mosadaqa', C, 'With white-collar degree authentication when asked.'),
              d('experience_letter', C, 'Often needed for QVP white-collar files.'),
              d('manpower_clearance', C, 'Confirm if Ghana labour emigration / recruitment agency clearance applies to the profession.'),
              d('cv', O),
            ],
            tips: [
              'White collar → collect QVP/PACC + attested degree. Blue collar → QVP usually NOT needed; focus on Wafid medical + SVP if required.',
              'Profession on contract must match block visa / wakala exactly.',
              'Include Saudi company CR with sponsor file.',
            ],
          },
          business: {
            docs: BUSINESS_BASE,
            tips: [
              'Business visit: Saudi invitation + host CR + Ghana employer cover letter + itinerary.',
              'PCC / Wafid medical / QVP belong to employment files — not standard business visit.',
            ],
          },
          resident_family: {
            docs: [
              ...FAMILY_BASE,
              d('marriage_certificate', R, 'Attested for spouse.'),
              d('birth_certificate', C, 'Attested for children.'),
              d('gamca_medical', C, 'Often for dependents above age threshold.'),
            ],
            tips: [],
          },
          temporary_work: {
            docs: [
              ...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R, 'Wafid/GAMCA medical.'),
              d('police_clearance', R, 'Ghana Police Criminal Check — same as work visa.'),
              d('degree_attestation', C),
            ],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: ['After arrival: in-Kingdom medical, biometrics, Iqama processing by sponsor.'] },
        },
      },
          ],
  },

  {
    id: 'indonesia',
    name: 'Indonesia',
    region: 'Asia',
    flag: '🇮🇩',
    notes: 'Jakarta filing. Apostille available. Sponsor block, medical, police, and attested education for work.',
    cities: [
      {
        id: 'jakarta',
        name: 'Jakarta',
        mission: 'Saudi Embassy – Jakarta',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', C),
              d('manpower_clearance', C, 'BP2MI / placement rules for certain worker categories.'),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'malaysia',
    name: 'Malaysia',
    region: 'Asia',
    flag: '🇲🇾',
    notes: 'Kuala Lumpur embassy. Malaysia is on expanded QVP list. Apostille + medical + PCC typical.',
    cities: [
      {
        id: 'kuala_lumpur',
        name: 'Kuala Lumpur',
        mission: 'Saudi Embassy – Kuala Lumpur',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('qvp', R, 'Malaysia on QVP list.'),
              d('degree_apostille', R),
              d('police_clearance', R),
              d('residence_id', C, 'If non-Malaysian resident.'),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'singapore',
    name: 'Singapore',
    region: 'Asia',
    flag: '🇸🇬',
    notes: 'Apostille country. Employment needs attested degree, medical, PCC, and Saudi sponsor authorization.',
    cities: [
      {
        id: 'singapore',
        name: 'Singapore',
        mission: 'Saudi Embassy – Singapore',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_apostille', R),
              d('police_clearance', R),
              d('residence_id', C, 'EP/PR/Fin for non-citizens.'),
              d('qvp', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'hong_kong',
    name: 'Hong Kong',
    region: 'Asia',
    flag: '🇭🇰',
    notes: 'Hong Kong residents (citizens or visa holders) file locally. Legalized education, medical, PCC, MOFA work authorization.',
    cities: [
      {
        id: 'hong_kong',
        name: 'Hong Kong',
        mission: 'Saudi Consulate / authorized channel – Hong Kong',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('residence_id', C, 'HKID / residence for non-HK passport holders.'),
              d('degree_attestation', R, 'Legalization / apostille as applicable.'),
              d('police_clearance', R, 'Attested/legalized.'),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'australia',
    name: 'Australia',
    region: 'Oceania',
    flag: '🇦🇺',
    notes:
      'Australia on QVP list. Notary + DFAT apostille for degree, medical, PCC. Embassy/consulate named on sponsorship letter must match filing city.',
    cities: [
      {
        id: 'canberra',
        name: 'Canberra',
        mission: 'Saudi Embassy – Canberra',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('qvp', R),
              d('degree_apostille', R, 'Notary + DFAT apostille.'),
              d('police_clearance', R, 'AFP check.'),
              d('police_apostille', R),
              d('medical_apostille', R),
              d('dataflow', C, 'Healthcare.'),
            ],
            tips: ['Sponsorship/QIWA letter embassy name must match filing mission.'],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: {
            docs: [
              ...FAMILY_BASE,
              d('marriage_certificate', R, 'Apostilled.'),
              d('birth_certificate', C, 'Apostilled.'),
            ],
            tips: [],
          },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
      {
        id: 'sydney',
        name: 'Sydney',
        mission: 'Consular / visa channel',
        cityNotes: 'Preparation often in Sydney; confirm if biometrics/stamping is local or Canberra.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('qvp', R),
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', R),
              d('medical_apostille', R),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
          ],
  },

  {
    id: 'new_zealand',
    name: 'New Zealand',
    region: 'Oceania',
    flag: '🇳🇿',
    notes: 'On QVP list. Notary + DIA apostille. Similar package to Australia.',
    cities: [
      {
        id: 'wellington',
        name: 'Wellington',
        mission: 'Saudi Embassy channel – NZ',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('qvp', R),
              d('degree_apostille', R, 'Notary + DIA apostille.'),
              d('police_clearance', R),
              d('police_apostille', R),
              d('medical_apostille', R),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
      {
        id: 'auckland',
        name: 'Auckland',
        mission: 'Visa preparation / submission channel',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('qvp', R),
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', R),
              d('medical_apostille', R),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  // Europe main countries
  {
    id: 'germany',
    name: 'Germany',
    region: 'Europe',
    flag: '🇩🇪',
    notes: 'On QVP list. German documents use apostille (not German embassy legalization for use in Saudi). Residence proof for non-German nationals.',
    cities: [
      {
        id: 'berlin',
        name: 'Berlin',
        mission: 'Saudi Embassy – Berlin',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('qvp', R),
              d('degree_apostille', R),
              d('police_clearance', R, 'Führungszeugnis + apostille.'),
              d('police_apostille', R),
              d('medical_apostille', R),
              d('residence_id', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
      {
        id: 'frankfurt',
        name: 'Frankfurt',
        mission: 'Consular / visa channel',
        cityNotes: 'Same national rules; confirm intake location on wakala.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('qvp', R),
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', R),
              d('medical_apostille', R),
              d('residence_id', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'france',
    name: 'France',
    region: 'Europe',
    flag: '🇫🇷',
    notes: 'Apostille country. Paris embassy primary. Degree + PCC + medical authentication required for work.',
    cities: [
      {
        id: 'paris',
        name: 'Paris',
        mission: 'Saudi Embassy – Paris',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', R),
              d('medical_apostille', C),
              d('qvp', C),
              d('residence_id', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'italy',
    name: 'Italy',
    region: 'Europe',
    flag: '🇮🇹',
    notes: 'Rome filing. Apostille (Apostille della Convenzione dell’Aja) for public documents.',
    cities: [
      {
        id: 'rome',
        name: 'Rome',
        mission: 'Saudi Embassy – Rome',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', R),
              d('qvp', C),
              d('residence_id', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
          ],
  },

  {
    id: 'spain',
    name: 'Spain',
    region: 'Europe',
    flag: '🇪🇸',
    notes: 'Madrid embassy. Apostille via Spanish competent authorities. Watch double-surname consistency.',
    cities: [
      {
        id: 'madrid',
        name: 'Madrid',
        mission: 'Saudi Embassy – Madrid',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', R),
              d('qvp', C),
              d('residence_id', C),
            ],
            tips: ['Keep passport name order identical across all Spanish civil docs.'],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'netherlands',
    name: 'Netherlands',
    region: 'Europe',
    flag: '🇳🇱',
    notes: 'On QVP list. The Hague/Amsterdam channels. Apostille by Dutch authorities per document type.',
    cities: [
      {
        id: 'the_hague',
        name: 'The Hague',
        mission: 'Saudi Embassy – The Hague',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('qvp', R),
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', R),
              d('medical_apostille', C),
              d('residence_id', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
          ],
  },

  {
    id: 'belgium',
    name: 'Belgium',
    region: 'Europe',
    flag: '🇧🇪',
    notes: 'On QVP list. Brussels embassy. Apostille + PCC + medical.',
    cities: [
      {
        id: 'brussels',
        name: 'Brussels',
        mission: 'Saudi Embassy – Brussels',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('qvp', R),
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', R),
              d('residence_id', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'switzerland',
    name: 'Switzerland',
    region: 'Europe',
    flag: '🇨🇭',
    notes: 'On QVP list. Bern/Geneva channels. Apostille via cantonal authorities.',
    cities: [
      {
        id: 'bern',
        name: 'Bern',
        mission: 'Saudi Embassy – Bern',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('qvp', R),
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', R),
              d('residence_id', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
      {
        id: 'geneva',
        name: 'Geneva',
        mission: 'Consular / visa channel',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('qvp', R),
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', R),
              d('residence_id', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'poland',
    name: 'Poland',
    region: 'Europe',
    flag: '🇵🇱',
    notes: 'On QVP list. Warsaw embassy. Apostille + PCC.',
    cities: [
      {
        id: 'warsaw',
        name: 'Warsaw',
        mission: 'Saudi Embassy – Warsaw',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('qvp', R),
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', R),
              d('residence_id', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'sweden',
    name: 'Sweden',
    region: 'Europe',
    flag: '🇸🇪',
    notes: 'Stockholm filing. Apostille + standard employment package.',
    cities: [
      {
        id: 'stockholm',
        name: 'Stockholm',
        mission: 'Saudi Embassy – Stockholm',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', R),
              d('qvp', C),
              d('residence_id', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'norway',
    name: 'Norway',
    region: 'Europe',
    flag: '🇳🇴',
    notes: 'On QVP list. Oslo channel.',
    cities: [
      {
        id: 'oslo',
        name: 'Oslo',
        mission: 'Saudi Embassy channel – Oslo',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('qvp', R),
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', R),
              d('residence_id', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'denmark',
    name: 'Denmark',
    region: 'Europe',
    flag: '🇩🇰',
    notes: 'On QVP list. Copenhagen channel.',
    cities: [
      {
        id: 'copenhagen',
        name: 'Copenhagen',
        mission: 'Saudi Embassy channel – Copenhagen',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('qvp', R),
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', R),
              d('residence_id', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'ireland',
    name: 'Ireland',
    region: 'Europe',
    flag: '🇮🇪',
    notes: 'Dublin filing. Apostille via DFA. Similar to UK package but Irish police cert instead of ACRO.',
    cities: [
      {
        id: 'dublin',
        name: 'Dublin',
        mission: 'Saudi Embassy channel – Dublin',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_apostille', R),
              d('police_clearance', R, 'Irish police certificate.'),
              d('police_apostille', R),
              d('medical_apostille', C),
              d('qvp', C),
              d('residence_id', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'portugal',
    name: 'Portugal',
    region: 'Europe',
    flag: '🇵🇹',
    notes: 'Lisbon embassy. Apostille + standard work package.',
    cities: [
      {
        id: 'lisbon',
        name: 'Lisbon',
        mission: 'Saudi Embassy – Lisbon',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', R),
              d('residence_id', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'austria',
    name: 'Austria',
    region: 'Europe',
    flag: '🇦🇹',
    notes: 'Vienna embassy. Apostille country.',
    cities: [
      {
        id: 'vienna',
        name: 'Vienna',
        mission: 'Saudi Embassy – Vienna',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', R),
              d('residence_id', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'greece',
    name: 'Greece',
    region: 'Europe',
    flag: '🇬🇷',
    notes: 'Athens embassy. Apostille + employment package.',
    cities: [
      {
        id: 'athens',
        name: 'Athens',
        mission: 'Saudi Embassy – Athens',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', R),
              d('residence_id', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'turkey',
    name: 'Türkiye',
    region: 'Europe / MENA',
    flag: '🇹🇷',
    notes: 'Ankara/Istanbul. Apostille available. High volume corridor to KSA.',
    cities: [
      {
        id: 'ankara',
        name: 'Ankara',
        mission: 'Saudi Embassy – Ankara',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_apostille', R),
              d('police_clearance', R),
              d('qvp', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
      {
        id: 'istanbul',
        name: 'Istanbul',
        mission: 'Consulate / visa channel',
        cityNotes: 'Busy filing city; confirm consulate vs Ankara routing for your case.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_apostille', R),
              d('police_clearance', R),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'pakistan',
    name: 'Pakistan',
    region: 'Asia',
    flag: '🇵🇰',
    notes:
      'Saudi missions: Islamabad Embassy and Karachi Consulate. Official Tasheer/Etimad Visa Service Centres also operate in Lahore (and other cities). Wafid/GAMCA medical is standard for GCC work. White collar needs attested degree + QVP where applicable; blue collar focuses on medical + SVP. Employment wakala must match the authorized mission/agent.',
    cities: [
      {
        id: 'islamabad',
        name: 'Islamabad',
        mission: 'Embassy of Saudi Arabia – Islamabad',
        cityNotes: 'Main embassy filing. Wakala to Islamabad-licensed agent.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R, 'Wafid/GAMCA medical mandatory for Pakistan GCC work track.'),
              d('degree_attestation', R, 'Pakistan MFA + Saudi mission attestation/apostille path as required.'),
              d('police_clearance', R, 'Pakistan police clearance required for work visas at Islamabad (required from Dec 2023).'),
              d('qvp', C, 'White collar YES; blue collar usually NO.'),
              d('manpower_clearance', C, 'Protector / OEP emigration clearance where required.'),
            ],
            tips: ['Match wakala to Islamabad stamp agent.', 'Profession on contract must match block exactly.'],
          },
          business: {
            docs: BUSINESS_BASE,
            tips: ['Business visit uses invitation + itinerary — not employment QVP/medical package.'],
          },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: {
            docs: [...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'), d('gamca_medical', R), d('police_clearance', R, 'Same PCC rule as work visa.')],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
      {
        id: 'karachi',
        name: 'Karachi',
        mission: 'Consulate General of Saudi Arabia – Karachi',
        cityNotes: 'Southern filing hub. Do not use Islamabad-only wakala for Karachi stamp.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R),
              d('degree_attestation', R),
              d('police_clearance', R, 'Police clearance required for Karachi work stamping.'),
              d('qvp', C),
              d('manpower_clearance', C),
            ],
            tips: ['Wakala must be Karachi consulate licensed agent.'],
          },
          business: {
            docs: BUSINESS_BASE,
            tips: ['Business visit: invitation + itinerary — not work PCC/QVP package.'],
          },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: {
            docs: [...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'), d('gamca_medical', R), d('police_clearance', R)],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
      {
        id: 'lahore',
        name: 'Lahore',
        mission: 'Saudi Visa Service Center (Tasheer / Etimad) – Lahore',
        cityNotes:
          'Official Saudi visa application centre at Queens Road. Diplomatic missions remain Islamabad/Karachi — employment wakala must match that authorized channel. Wafid medical via wafid.com.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R, 'Wafid/GAMCA medical mandatory for Pakistani GCC work — centre assigned via wafid.com.'),
              d('degree_attestation', R, 'Pakistan MFA + Saudi mission attestation path as required.'),
              d('police_clearance', R, 'Pakistan police clearance required for work visas.'),
              d('qvp', C, 'White collar YES; blue collar usually NO.'),
              d('manpower_clearance', C, 'Protector / OEP emigration clearance where required.'),
            ],
            tips: [
              'Do not invent a Lahore wakala — use the Islamabad or Karachi licensed agent named on e-Wakala.',
              'Profession on contract must match block exactly.',
            ],
          },
          business: {
            docs: BUSINESS_BASE,
            tips: ['Business visit: invitation + itinerary — stamp via Islamabad/Karachi channel.'],
          },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: {
            docs: [...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'), d('gamca_medical', R), d('police_clearance', R)],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'bangladesh',
    name: 'Bangladesh',
    region: 'Asia',
    flag: '🇧🇩',
    notes: 'Dhaka embassy filing. Wafid/GAMCA medical required. Attested education for professionals; BMET/emigration clearance often needed for workers.',
    cities: [
      {
        id: 'dhaka',
        name: 'Dhaka',
        mission: 'Embassy of Saudi Arabia – Dhaka',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R, 'Wafid/GAMCA medical.'),
              d('degree_attestation', R),
              d('police_clearance', R),
              d('qvp', C, 'White collar.'),
              d('manpower_clearance', R, 'BMET / emigration clearance typically required for Bangladeshi workers.'),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: {
            docs: [...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'), d('gamca_medical', R), d('manpower_clearance', R)],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'philippines',
    name: 'Philippines',
    region: 'Asia',
    flag: '🇵🇭',
    notes: 'Manila embassy filing. Filipino workers often need DMW/POEA overseas employment compliance in addition to Saudi embassy docs. NBI clearance common. Healthcare uses DataFlow/SCFHS.',
    cities: [
      {
        id: 'manila',
        name: 'Manila',
        mission: 'Embassy of Saudi Arabia – Manila',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R, 'Approved medical / Wafid path as designated.'),
              d('degree_attestation', R, 'CHED/DFA + Saudi mission path for degrees; PRC for licensed professions.'),
              d('police_clearance', R, 'NBI clearance typically.'),
              d('qvp', C),
              d('manpower_clearance', R, 'DMW / POEA overseas employment documents as applicable.'),
              d('final_exit', C, 'Release letter if previously worked in KSA.'),
              d('dataflow', C, 'Healthcare.'),
            ],
            tips: ['Confirm DMW OEC / contract verification before ticketing.'],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: {
            docs: [...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'), d('gamca_medical', R), d('manpower_clearance', C)],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'sri_lanka',
    name: 'Sri Lanka',
    region: 'Asia',
    flag: '🇱🇰',
    notes: 'Colombo embassy. Attested qualifications + medical + PCC. Sri Lanka appears on expanded QVP nationality lists for many professional roles.',
    cities: [
      {
        id: 'colombo',
        name: 'Colombo',
        mission: 'Embassy of Saudi Arabia – Colombo',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_attestation', R),
              d('police_clearance', R),
              d('qvp', C, 'Often required for professionals; Sri Lanka on expanded QVP lists.'),
              d('gamca_medical', C, 'Use Wafid if nationality/city is designated.'),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'nepal',
    name: 'Nepal',
    region: 'Asia',
    flag: '🇳🇵',
    notes: 'Kathmandu embassy. Wafid/GAMCA medical typical. Labour permit / emigration steps may apply for workers.',
    cities: [
      {
        id: 'kathmandu',
        name: 'Kathmandu',
        mission: 'Embassy of Saudi Arabia – Kathmandu',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R),
              d('degree_attestation', R),
              d('police_clearance', R),
              d('qvp', C),
              d('manpower_clearance', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: {
            docs: [...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'), d('gamca_medical', R)],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'ethiopia',
    name: 'Ethiopia',
    region: 'Africa',
    flag: '🇪🇹',
    notes: 'Addis Ababa embassy. Wafid/GAMCA medical for GCC work. Attested education for professionals.',
    cities: [
      {
        id: 'addis_ababa',
        name: 'Addis Ababa',
        mission: 'Embassy of Saudi Arabia – Addis Ababa',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R),
              d('degree_attestation', R),
              d('police_clearance', R),
              d('qvp', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: {
            docs: [...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'), d('gamca_medical', R)],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'lebanon',
    name: 'Lebanon',
    region: 'Africa / MENA',
    flag: '🇱🇧',
    notes: 'Beirut embassy. Attested degrees, medical, PCC, and sponsor block/wakala for employment.',
    cities: [
      {
        id: 'beirut',
        name: 'Beirut',
        mission: 'Embassy of Saudi Arabia – Beirut',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_attestation', R),
              d('police_clearance', R),
              d('qvp', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'china',
    name: 'China',
    region: 'Asia',
    flag: '🇨🇳',
    notes: 'Beijing embassy and Guangzhou consulate. Apostille available for China. QVP may apply for professional categories on expanded lists.',
    cities: [
      {
        id: 'beijing',
        name: 'Beijing',
        mission: 'Embassy of Saudi Arabia – Beijing',
        cityNotes: '',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_apostille', R),
              d('police_clearance', R),
              d('police_apostille', C),
              d('qvp', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
      {
        id: 'guangzhou',
        name: 'Guangzhou',
        mission: 'Consulate General of Saudi Arabia – Guangzhou',
        cityNotes: 'Southern China filing; confirm consulate vs Beijing routing on wakala.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('degree_apostille', R),
              d('police_clearance', R),
              d('qvp', C),
            ],
            tips: [],
          },
          business: { docs: BUSINESS_BASE, tips: [] },
          resident_family: { docs: FAMILY_BASE, tips: [] },
          temporary_work: { docs: TEMP_WORK_BASE, tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'sudan',
    name: 'Sudan',
    region: 'Africa',
    flag: '🇸🇩',
    notes:
      'Sudan is on the official Wafid (GAMCA) nationality list. Saudi Embassy consular section currently operates from Port Sudan (confirm live before visiting). Wakala and medical booking must match the active channel.',
    cities: [
      {
        id: 'khartoum',
        name: 'Port Sudan',
        mission: 'Embassy of Saudi Arabia – Sudan (Port Sudan)',
        cityNotes:
          'Current Saudi Embassy consular location is Port Sudan (not Khartoum). Reconfirm address/hours before travel or courier.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R, 'Wafid/GAMCA medical mandatory — Sudan is on the official Wafid nationality list. Book via wafid.com.'),
              d('degree_attestation', R, 'Sudan MFA attestation + Saudi mission legalization for professional roles (Sudan is not Hague Apostille).'),
              d('police_clearance', R, 'Sudanese police clearance typically required for employment files.'),
              d('qvp', C, 'White collar / professional YES; blue collar usually SVP path, not QVP.'),
              d('manpower_clearance', C, 'Confirm Sudan labour / recruitment clearance if the profession requires it.'),
            ],
            tips: [
              'Confirm the live Saudi filing city before medical and wakala — conflict can change the channel.',
              'Profession on contract must match block visa exactly.',
            ],
          },
          business: {
            docs: BUSINESS_BASE,
            tips: ['Business visit: invitation + itinerary. Not Wafid/QVP employment package.'],
          },
          resident_family: {
            docs: [
              ...FAMILY_BASE,
              d('gamca_medical', C, 'Often for dependents above age threshold on Wafid-nationality track.'),
              d('marriage_certificate', R, 'Attested for spouse.'),
            ],
            tips: [],
          },
          temporary_work: {
            docs: [...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'), d('gamca_medical', R), d('police_clearance', R)],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'uganda',
    name: 'Uganda',
    region: 'Africa',
    flag: '🇺🇬',
    notes:
      'Kampala embassy filing. Uganda is on the official Wafid nationality list — GCC work medical via wafid.com. Attested education for professionals; PCC commonly required for employment.',
    cities: [
      {
        id: 'kampala',
        name: 'Kampala',
        mission: 'Embassy of Saudi Arabia – Kampala',
        cityNotes: 'Wafid medical centres are assigned in Kampala via the official portal.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R, 'Wafid/GAMCA medical mandatory — Uganda is on the official Wafid nationality list.'),
              d('degree_attestation', R, 'Uganda MFA attestation + Saudi Embassy Kampala legalization for white-collar roles.'),
              d('police_clearance', R, 'Ugandan police clearance typically required for work visas.'),
              d('qvp', C, 'White collar YES; blue collar usually NO (SVP if asked).'),
              d('manpower_clearance', C, 'Confirm labour/external employment clearance if applicable.'),
            ],
            tips: ['Book medical only after confirming stamp mission and wakala agent.', 'Match profession on contract to block.'],
          },
          business: {
            docs: BUSINESS_BASE,
            tips: ['Business visit: invitation + itinerary — not employment Wafid/QVP package.'],
          },
          resident_family: {
            docs: [...FAMILY_BASE, d('gamca_medical', C), d('marriage_certificate', R, 'Attested for spouse.')],
            tips: [],
          },
          temporary_work: {
            docs: [...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'), d('gamca_medical', R), d('police_clearance', R)],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'tanzania',
    name: 'Tanzania',
    region: 'Africa',
    flag: '🇹🇿',
    notes:
      'Dar es Salaam embassy filing. Tanzania is on the official Wafid nationality list for GCC work medicals. PCC and attested qualifications are common for employment stamping.',
    cities: [
      {
        id: 'dar_es_salaam',
        name: 'Dar es Salaam',
        mission: 'Embassy of Saudi Arabia – Dar es Salaam',
        cityNotes: 'Wafid medical booking for Dar es Salaam via wafid.com.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R, 'Wafid/GAMCA medical mandatory — Tanzania is on the official Wafid nationality list.'),
              d('degree_attestation', R, 'Tanzania MFA + Saudi Embassy attestation path for professional roles.'),
              d('police_clearance', R, 'Tanzanian police clearance typically required for work visas.'),
              d('qvp', C, 'White collar YES; blue collar usually NO.'),
              d('manpower_clearance', C),
            ],
            tips: ['Confirm wakala names the Dar es Salaam authorized agent.', 'Do medical in the Wafid-assigned Tanzania centre.'],
          },
          business: {
            docs: BUSINESS_BASE,
            tips: ['Business visit: invitation + itinerary — not Wafid employment package.'],
          },
          resident_family: {
            docs: [...FAMILY_BASE, d('gamca_medical', C), d('marriage_certificate', R, 'Attested for spouse.')],
            tips: [],
          },
          temporary_work: {
            docs: [...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'), d('gamca_medical', R), d('police_clearance', R)],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'tunisia',
    name: 'Tunisia',
    region: 'Africa / MENA',
    flag: '🇹🇳',
    notes:
      'Tunis embassy filing. Tunisia is NOT on the core 21-country Wafid nationality list — use the mission-approved medical path unless the applicant’s nationality is Wafid-listed and they book a Tunis centre. Education docs need MFA + Saudi embassy legalization (not Hague Apostille).',
    cities: [
      {
        id: 'tunis',
        name: 'Tunis',
        mission: 'Embassy of Saudi Arabia – Tunis',
        cityNotes: 'Confirm whether your nationality books Wafid in Tunis or uses embassy medical instructions.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('medical_report', R, 'Mission-approved employment medical — Tunisia nationality is not on the core Wafid 21 list; confirm current embassy instruction.'),
              d('gamca_medical', C, 'Only if applicant nationality is Wafid-listed and booking a Tunis Wafid centre.'),
              d('degree_attestation', R, 'Tunisia MFA + Saudi Embassy Tunis legalization for professional roles.'),
              d('police_clearance', R, 'Tunisian police clearance commonly required for employment.'),
              d('qvp', C, 'White collar / professional categories.'),
            ],
            tips: ['Do not assume Wafid for Tunisian nationals — confirm on wafid.com / embassy checklist.'],
          },
          business: {
            docs: BUSINESS_BASE,
            tips: ['Business visit: invitation + itinerary — not employment medical/QVP package.'],
          },
          resident_family: { docs: [...FAMILY_BASE, d('marriage_certificate', R, 'Attested for spouse.')], tips: [] },
          temporary_work: { docs: [...TEMP_WORK_BASE, d('police_clearance', R)], tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'algeria',
    name: 'Algeria',
    region: 'Africa / MENA',
    flag: '🇩🇿',
    notes:
      'Algiers embassy filing. Algeria is NOT on the core 21-country Wafid nationality list — follow Saudi Embassy Algiers medical instructions. Degrees need MFA + Saudi embassy legalization (not Hague Apostille). PCC commonly required for work.',
    cities: [
      {
        id: 'algiers',
        name: 'Algiers',
        mission: 'Embassy of Saudi Arabia – Algiers',
        cityNotes: 'Wafid centres may exist for eligible foreign nationalities residing in Algeria — Algerian nationals usually follow embassy medical path.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('medical_report', R, 'Mission-approved employment medical — Algeria nationality is not on the core Wafid 21 list.'),
              d('gamca_medical', C, 'Only if applicant nationality is Wafid-listed and booking an Algiers Wafid centre.'),
              d('degree_attestation', R, 'Algeria MFA + Saudi Embassy Algiers legalization for professional roles.'),
              d('police_clearance', R, 'Algerian police clearance commonly required for employment.'),
              d('qvp', C, 'White collar / professional categories.'),
            ],
            tips: ['Confirm medical path with the Algiers embassy/agent before booking labs.'],
          },
          business: {
            docs: BUSINESS_BASE,
            tips: ['Business visit: invitation + itinerary — not employment package.'],
          },
          resident_family: { docs: [...FAMILY_BASE, d('marriage_certificate', R, 'Attested for spouse.')], tips: [] },
          temporary_work: { docs: [...TEMP_WORK_BASE, d('police_clearance', R)], tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'japan',
    name: 'Japan',
    region: 'Asia',
    flag: '🇯🇵',
    notes:
      'Tokyo embassy filing. Japan is NOT on the Wafid nationality list — use mission-approved medical, not GAMCA. Japan is Hague Apostille. QVP may apply for professional employment categories. Business visit follows invitation + employer letter + itinerary.',
    cities: [
      {
        id: 'tokyo',
        name: 'Tokyo',
        mission: 'Embassy of Saudi Arabia – Tokyo',
        cityNotes: 'Main Japan filing point. Non-Japanese passport holders need proof of Japan residence.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('medical_report', R, 'Mission-approved medical — Japan is not on the Wafid nationality list.'),
              d('degree_apostille', R, 'Japan Hague Apostille on educational documents where required.'),
              d('police_clearance', R, 'Japanese police clearance commonly required for employment visas.'),
              d('qvp', C, 'White collar / professional categories — confirm on pacc.sa.'),
              d('mosadaqa', C, 'Degree authentication path when asked with QVP.'),
              d('residence_id', C, 'Japan residence card if not Japanese passport.'),
            ],
            tips: ['Do not book Wafid/GAMCA for Japanese nationals.', 'Start apostille + PCC early.'],
          },
          business: {
            docs: [...BUSINESS_BASE, d('residence_id', C, 'Residence card if not Japanese passport.')],
            tips: ['Business visit: invitation + Saudi CR + Japan employer letter + itinerary.'],
          },
          resident_family: { docs: [...FAMILY_BASE, d('marriage_certificate', R, 'Apostilled.'), d('birth_certificate', C, 'Apostilled.')], tips: [] },
          temporary_work: { docs: [...TEMP_WORK_BASE, d('police_clearance', R), d('qvp', C)], tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'korea',
    name: 'South Korea',
    region: 'Asia',
    flag: '🇰🇷',
    notes:
      'Seoul embassy filing. South Korea is NOT on the Wafid nationality list — mission medical, not GAMCA. Korea is Hague Apostille. PCC and QVP (for professionals) are common on employment files.',
    cities: [
      {
        id: 'seoul',
        name: 'Seoul',
        mission: 'Embassy of Saudi Arabia – Seoul',
        cityNotes: 'Non-Korean passport holders need Korea residence proof when filing in Seoul.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('medical_report', R, 'Mission-approved medical — Korea is not on the Wafid nationality list.'),
              d('degree_apostille', R, 'Korea Hague Apostille on educational documents where required.'),
              d('police_clearance', R, 'Korean police clearance commonly required for employment visas.'),
              d('qvp', C, 'White collar / professional categories — confirm on pacc.sa.'),
              d('mosadaqa', C),
              d('residence_id', C, 'Korea Alien Registration Card if not Korean passport.'),
            ],
            tips: ['Do not book Wafid/GAMCA for Korean nationals.', 'Match wakala to Seoul authorized channel.'],
          },
          business: {
            docs: [...BUSINESS_BASE, d('residence_id', C, 'Residence proof if not Korean passport.')],
            tips: ['Business visit: invitation + CR + employer letter + itinerary.'],
          },
          resident_family: { docs: [...FAMILY_BASE, d('marriage_certificate', R, 'Apostilled.'), d('birth_certificate', C, 'Apostilled.')], tips: [] },
          temporary_work: { docs: [...TEMP_WORK_BASE, d('police_clearance', R), d('qvp', C)], tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'thailand',
    name: 'Thailand',
    region: 'Asia',
    flag: '🇹🇭',
    notes:
      'Bangkok embassy filing. Thailand IS on the official Wafid nationality list — GCC work medical via wafid.com. Thailand joined the Hague Apostille Convention (2024) — confirm whether the mission still wants embassy legalization or accepts apostille for the document type.',
    cities: [
      {
        id: 'bangkok',
        name: 'Bangkok',
        mission: 'Embassy of Saudi Arabia – Bangkok',
        cityNotes: 'Wafid medical centres assigned in Bangkok via wafid.com.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE.filter((x) => x.id !== 'medical_report'),
              d('gamca_medical', R, 'Wafid/GAMCA medical mandatory — Thailand is on the official Wafid nationality list.'),
              d('degree_apostille', C, 'Thailand is Hague (2024). Prefer apostille where accepted; otherwise MFA + Saudi Embassy Bangkok legalization.'),
              d('degree_attestation', C, 'Use if mission still requires embassy legalization instead of apostille.'),
              d('police_clearance', R, 'Thai police clearance commonly required for employment.'),
              d('qvp', C, 'White collar YES; blue collar usually NO.'),
              d('residence_id', C, 'Thai residence proof if passport nationality differs.'),
            ],
            tips: ['Book Wafid before stamping.', 'Confirm apostille vs embassy legalization with the current Bangkok checklist.'],
          },
          business: {
            docs: BUSINESS_BASE,
            tips: ['Business visit: invitation + itinerary — not Wafid/QVP employment package.'],
          },
          resident_family: {
            docs: [...FAMILY_BASE, d('gamca_medical', C), d('marriage_certificate', R, 'Apostilled/attested for spouse.')],
            tips: [],
          },
          temporary_work: {
            docs: [...TEMP_WORK_BASE.filter((x) => x.id !== 'medical_report'), d('gamca_medical', R), d('police_clearance', R)],
            tips: [],
          },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
    ],
  },

  {
    id: 'vietnam',
    name: 'Vietnam',
    region: 'Asia',
    flag: '🇻🇳',
    notes:
      'Hanoi embassy filing (no Saudi consulate in Ho Chi Minh City). Vietnam is NOT on the Wafid nationality list — mission medical, not GAMCA. Vietnam is Hague Apostille. PCC typically required for employment; QVP for professional categories.',
    cities: [
      {
        id: 'hanoi',
        name: 'Hanoi',
        mission: 'Embassy of Saudi Arabia – Hanoi',
        cityNotes: 'Only Saudi mission in Vietnam. All employment stamps route here.',
        visas: {
          work: {
            docs: [
              ...WORK_BASE,
              d('medical_report', R, 'Mission-approved medical — Vietnam is not on the Wafid nationality list.'),
              d('degree_apostille', R, 'Vietnam Hague Apostille on educational documents where required.'),
              d('police_clearance', R, 'Vietnamese police clearance commonly required for employment.'),
              d('qvp', C, 'White collar / professional categories — confirm on pacc.sa.'),
              d('manpower_clearance', C, 'Confirm DOLAB / labour export clearance if the worker category requires it.'),
              d('residence_id', C, 'Vietnam residence proof if not Vietnamese passport.'),
            ],
            tips: ['Do not book Wafid/GAMCA for Vietnamese nationals.', 'Profession on contract must match block.'],
          },
          business: {
            docs: [...BUSINESS_BASE, d('residence_id', C)],
            tips: ['Business visit: invitation + CR + employer letter + itinerary.'],
          },
          resident_family: { docs: [...FAMILY_BASE, d('marriage_certificate', R, 'Apostilled.'), d('birth_certificate', C, 'Apostilled.')], tips: [] },
          temporary_work: { docs: [...TEMP_WORK_BASE, d('police_clearance', R), d('qvp', C)], tips: [] },
          iqama: { docs: IQAMA_NOTES, tips: [] },
        },
      },
          ],
  },
]

export const REGIONS = [...new Set(COUNTRIES.map((c) => c.region))]
