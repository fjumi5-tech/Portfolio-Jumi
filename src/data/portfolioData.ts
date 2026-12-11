export interface CareerAppointment {
  id: string;
  period: string;
  role: string;
  division: string;
  category: 'systems' | 'instruction';
  summary: string;
  deliverables: string[];
  standards: string;
}

export interface LibrarySystem {
  id: string;
  title: string;
  domain: 'cataloging' | 'repository' | 'literacy';
  domainLabel: string;
  platformOrStandard: string;
  summary: string;
  workflows: string[];
  standardsSupported: string[];
  institutionalOutcome: string;
}

export interface ScholarlyWork {
  id: string;
  index: string;
  title: string;
  classification: string;
  year: string;
  format: string;
  abstract: string;
  keyTopics: string[];
}

export interface ArchivalShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  description: string;
  metadata: { label: string; value: string }[];
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_library_reading_room_1796965791162.jpg',
  alt: 'Sunlit university research library reading room with oak bookshelves, open archival folio, and warm brass reading lamp',
  caption: 'Fig. 1 — University Research Reading Room & Archival Desk',
};

export const PORTRAIT_IMAGE = {
  src: '/assets/aistudio/file_0000000095dc8211a77dfb38cc81cdef_085a68af.jpg',
  alt: 'Portrait of Jumi, Senior University Librarian & Information Management Professional',
  caption: 'Jumi, MLIS · Senior University Librarian',
};

export const ARCHIVAL_SHOWCASE: ArchivalShowcaseItem[] = [
  {
    id: 'bibliographic-integrity',
    title: 'Archival & Bibliographic Integrity',
    subtitle: 'MARC21 · RDA · Authority Control',
    caption: 'Fig. 2 — Bibliographic Card Ledger & Digital Metadata Desk',
    imageSrc: '/src/assets/images/archival_catalog_folio_1796965792153.jpg',
    imageAlt: 'Classic oak bibliographic catalog card drawer beside a bound reference monograph and tablet displaying scholarly metadata',
    description:
      'Preserving institutional memory requires continuity between physical archival descriptions and machine-readable bibliographic records. Every monograph, serial, and special collection item is cataloged against international MARC21 and RDA conventions so cross-library discovery remains enduring and precise.',
    metadata: [
      { label: 'Core Frameworks', value: 'MARC21, RDA, AACR2, Library of Congress Subject Headings' },
      { label: 'Cataloging Environment', value: 'KOHA Integrated Library System (Technical Services)' },
      { label: 'Primary Focus', value: 'Authority control, serials holdings, and bibliographic deduplication' },
    ],
  },
  {
    id: 'digital-scholarship',
    title: 'Digital Scholarship & User Discovery',
    subtitle: 'DSpace · Research4Life · Information Literacy',
    caption: 'Fig. 3 — Modern Digital Scholarship Commons & Study Hall',
    imageSrc: '/src/assets/images/digital_scholarship_commons_1796965794282.jpg',
    imageAlt: 'Quiet modern university digital scholarship commons with alabaster walls, navy acoustic panels, and oak study tables',
    description:
      'Modern academic libraries serve as active partners in research production. By uniting DSpace institutional repository stewardship with Research4Life electronic database access and structured faculty-embedded information literacy sessions, scholars gain equitable access to peer-reviewed literature and global open scholarship.',
    metadata: [
      { label: 'Repository Stack', value: 'DSpace Open-Source Repository, Dublin Core, OAI-PMH' },
      { label: 'Electronic Discovery', value: 'Research4Life (HINARI, AGORA, OARE, ARDI, GOALI)' },
      { label: 'Instructional Mandate', value: 'Graduate literature search, citation ethics, and open-access publishing' },
    ],
  },
];

export const CREDENTIALS_LIST: { label: string; value: string }[] = [
  {
    label: 'Graduate Degree',
    value: 'Master of Library & Information Science (MLIS)',
  },
  {
    label: 'Undergraduate Degree',
    value: 'Bachelor of Library & Information Science (BLIS)',
  },
  {
    label: 'Cataloging & Metadata',
    value: 'MARC21 · RDA · AACR2 · Dublin Core · LCSH',
  },
  {
    label: 'Core Platforms',
    value: 'KOHA ILS · DSpace Repository · Research4Life',
  },
  {
    label: 'Tenure of Practice',
    value: 'Over 15 years in university and academic libraries',
  },
];

export const CAREER_APPOINTMENTS: CareerAppointment[] = [
  {
    id: 'senior-university-librarian',
    period: '2019 – Present',
    role: 'Senior University Librarian & Head of Technical & Digital Services',
    division: 'Central University Library · Academic Information Management',
    category: 'systems',
    summary:
      'Directs strategic library operations spanning catalog governance, institutional repository administration, electronic resource licensing, and postgraduate information literacy across academic faculties.',
    deliverables: [
      'Oversee university-wide KOHA Integrated Library System governance, MARC21 framework validation, and circulation policy administration.',
      'Steward the DSpace institutional repository for faculty publications, postgraduate theses, and open-access research datasets using Dublin Core schemas.',
      'Coordinate Research4Life institutional access and deliver faculty-tailored workshops on peer-reviewed discovery and scholarly citation integrity.',
      'Lead collection development reviews balancing print monographs, serials holdings, and sustainable electronic journal subscriptions.',
    ],
    standards: 'KOHA ILS · MARC21 · DSpace · Research4Life',
  },
  {
    id: 'systems-repository-librarian',
    period: '2014 – 2019',
    role: 'Systems & Digital Repository Librarian',
    division: 'Academic Information Systems & Cataloging Unit',
    category: 'systems',
    summary:
      'Led retrospective catalog conversion, open-source library systems deployment, and standardized digital preservation workflows for academic departments.',
    deliverables: [
      'Executed bibliographic record migration and authority normalization into KOHA using MARC21 and RDA/AACR2 cataloging standards.',
      'Established DSpace submission, quality-assurance, and OAI-PMH metadata harvesting workflows for departmental scholarship.',
      'Trained technical services staff on copy cataloging, Z39.50 record retrieval, and inventory reconciliation.',
      'Collaborated with IT and academic departments to integrate OPAC discovery tools with university single sign-on portals.',
    ],
    standards: 'KOHA · Z39.50 · OAI-PMH · Dublin Core',
  },
  {
    id: 'reference-literacy-librarian',
    period: '2010 – 2014',
    role: 'Reference & Information Literacy Librarian',
    division: 'University Reference & Learning Commons',
    category: 'instruction',
    summary:
      'Built structured reference consultation desks, subject research guides, and curriculum-integrated information literacy instruction for undergraduate and graduate cohorts.',
    deliverables: [
      'Designed and taught information literacy seminars covering Boolean search strategy, scholarly source evaluation, and academic citation management.',
      'Managed physical and electronic reference collections, interlibrary loan requests, and serials check-in workflows.',
      'Conducted one-on-one research consultations assisting thesis candidates with literature reviews and Research4Life portal navigation.',
      'Authored subject-specific research pathfinders aligning library holdings with faculty course syllabi.',
    ],
    standards: 'Information Literacy · Reference Services · Serials Control',
  },
];

export const LIBRARY_SYSTEMS: LibrarySystem[] = [
  {
    id: 'koha-ils',
    title: 'KOHA Integrated Library System',
    domain: 'cataloging',
    domainLabel: 'Cataloging & Systems',
    platformOrStandard: 'Open-Source ILS Administration',
    summary:
      'End-to-end administration of KOHA modules including cataloging frameworks, OPAC discovery configuration, patron circulation rules, acquisitions, and serials prediction patterns.',
    workflows: [
      'Custom MARC21 bibliographic and authority framework design for books, serials, and archival media',
      'Z39.50 / SRU target configuration for streamlined copy cataloging',
      'Circulation policy matrices across undergraduate, postgraduate, and faculty borrower categories',
      'Scheduled inventory audits, overdue notice templates, and SQL-backed collection reports',
    ],
    standardsSupported: ['MARC21', 'Z39.50', 'SIP2', 'ISO 2709'],
    institutionalOutcome:
      'Provides faculty and students with reliable, transparent catalog discovery and streamlined circulation governance without proprietary vendor lock-in.',
  },
  {
    id: 'marc21-rda',
    title: 'MARC21 & RDA / AACR2 Cataloging',
    domain: 'cataloging',
    domainLabel: 'Cataloging & Metadata',
    platformOrStandard: 'Bibliographic Authority Control',
    summary:
      'Rigorous original and copy cataloging ensuring structural precision across personal names, corporate bodies, uniform titles, and Library of Congress subject headings.',
    workflows: [
      'Original bibliographic description adhering to RDA and legacy AACR2 rules',
      'Authority record maintenance to unify author variants and institutional headings',
      'Dewey Decimal / Library of Congress call number assignment and shelf-list verification',
      'Batch MARC record cleanup and encoding standardization using MarcEdit',
    ],
    standardsSupported: ['MARC21', 'RDA', 'AACR2', 'LCSH', 'DDC / LCC'],
    institutionalOutcome:
      'Maintains high bibliographic recall and precision across union catalogs and inter-institutional discovery networks.',
  },
  {
    id: 'dspace-repository',
    title: 'DSpace Institutional Repository',
    domain: 'repository',
    domainLabel: 'Digital Repositories',
    platformOrStandard: 'Open-Access Scholarship Archiving',
    summary:
      'Architecture and curation of institutional repositories preserving university theses, dissertations, faculty preprints, and historical academic publications.',
    workflows: [
      'Community and collection hierarchy governance aligned with university faculties and departments',
      'Qualified Dublin Core metadata verification and embargo policy enforcement',
      'OAI-PMH harvesting validation for global academic indexers and open-access aggregators',
      'Long-term PDF/A preservation standards and persistent handle URI management',
    ],
    standardsSupported: ['DSpace', 'Dublin Core', 'OAI-PMH', 'PDF/A', 'Handle System'],
    institutionalOutcome:
      'Elevates global visibility of university research output while safeguarding institutional intellectual heritage.',
  },
  {
    id: 'research4life',
    title: 'Research4Life & E-Resources Access',
    domain: 'literacy',
    domainLabel: 'Research Access',
    platformOrStandard: 'Global Scholarly Database Stewardship',
    summary:
      'Facilitating equitable campus access to peer-reviewed journals, books, and reference databases across Research4Life programs and subscribed academic packages.',
    workflows: [
      'Program access administration across HINARI, AGORA, OARE, ARDI, and GOALI collections',
      'Authentication troubleshooting, off-campus proxy coordination, and faculty orientation',
      'COUNTER usage evaluation to inform annual collection renewal decisions',
      'Licensing compliance review and publisher communication for electronic serials',
    ],
    standardsSupported: ['Research4Life', 'COUNTER', 'OpenURL', 'EZproxy'],
    institutionalOutcome:
      'Expands peer-reviewed scientific, legal, and humanities literature access for researchers across all academic levels.',
  },
  {
    id: 'information-literacy',
    title: 'Information Literacy & Reference',
    domain: 'literacy',
    domainLabel: 'Instruction & Reference',
    platformOrStandard: 'Faculty-Embedded Research Training',
    summary:
      'Structured pedagogical programs equipping students and researchers to formulate scholarly queries, evaluate evidence, and uphold academic citation integrity.',
    workflows: [
      'Course-integrated workshops on database search formulation and Boolean logic',
      'Postgraduate thesis literature review clinics and citation manager instruction',
      'Evaluation frameworks for distinguishing peer-reviewed journals from predatory venues',
      'Curated digital subject guides and reference desk consultation workflows',
    ],
    standardsSupported: ['ACRL Framework', 'APA / Chicago / MLA', 'Boolean Discovery'],
    institutionalOutcome:
      'Builds independent, ethically grounded research habits across undergraduate and doctoral cohorts.',
  },
  {
    id: 'collection-preservation',
    title: 'Collection Development & Preservation',
    domain: 'repository',
    domainLabel: 'Archival Stewardship',
    platformOrStandard: 'Hybrid Print & Digital Governance',
    summary:
      'Strategic selection, faculty liaison acquisition, and physical-to-digital preservation triage ensuring academic collections remain balanced and enduring.',
    workflows: [
      'Faculty liaison collection reviews aligned with emerging degree curricula',
      'Condition assessment, archival binding triage, and selective digitization prioritization',
      'Gift, exchange, and weeding policies grounded in scholarly utility and archival rarity',
      'Annual physical stocktaking and shelf-reading coordination',
    ],
    standardsSupported: ['Collection Policy', 'Preservation Triage', 'Serials Control'],
    institutionalOutcome:
      'Ensures constrained library budgets sustain both foundational print holdings and high-demand digital scholarship.',
  },
];

export const SCHOLARLY_WORKS: ScholarlyWork[] = [
  {
    id: 'dspace-metadata-handbook',
    index: '01',
    title: 'Institutional Metadata Governance Handbook for DSpace Repositories',
    classification: 'Repository Guidelines · Dublin Core & OAI-PMH',
    year: '2024',
    format: 'Institutional Manual',
    abstract:
      'A practical governance framework establishing mandatory and recommended Qualified Dublin Core fields, controlled author name formats, embargo workflows, and OAI-PMH harvesting validation rules for university theses and faculty scholarship hosted in DSpace.',
    keyTopics: ['Qualified Dublin Core', 'Thesis Embargo Governance', 'OAI-PMH Interoperability', 'PDF/A Archiving'],
  },
  {
    id: 'koha-marc21-manual',
    index: '02',
    title: 'MARC21 & KOHA Cataloging Workflow Manual for Academic Libraries',
    classification: 'Technical Services · Authority Control',
    year: '2022',
    format: 'Technical Guide',
    abstract:
      'Standard operating procedures for academic library cataloging teams transitioning to or maintaining KOHA ILS. Details subfield validation for monographs and serials, Z39.50 copy-cataloging verification, and authority control hygiene.',
    keyTopics: ['KOHA Frameworks', 'MARC21 Validation', 'Authority Records', 'Serials Cataloging'],
  },
  {
    id: 'research4life-literacy-curriculum',
    index: '03',
    title: 'Graduate Information Literacy & Research4Life Discovery Curriculum',
    classification: 'Instructional Design · Scholarly Discovery',
    year: '2021',
    format: 'Teaching Syllabus',
    abstract:
      'A modular four-part seminar syllabus introducing postgraduate researchers to systematic search structuring, Research4Life thematic portals, scholarly journal verification, and ethical reference management.',
    keyTopics: ['Research4Life Portals', 'Boolean Search Strategy', 'Predatory Publishing Literacy', 'Citation Ethics'],
  },
  {
    id: 'hybrid-collection-framework',
    index: '04',
    title: 'Preservation & Hybrid Collection Stewardship Policy Framework',
    classification: 'Collection Management · Academic Governance',
    year: '2018',
    format: 'Policy Framework',
    abstract:
      'Guidelines for university library committees evaluating print preservation versus electronic licensing, weeding criteria for superseded reference editions, and faculty-driven acquisition prioritization.',
    keyTopics: ['Collection Auditing', 'Print Preservation', 'E-Resource Evaluation', 'Faculty Liaison'],
  },
];
