/*
 * Site content in three languages (it / es / en) + language-independent data.
 * To change a text, edit it here in each language. Numbers live in DATA.
 */
(function () {
  'use strict';

  /* ---------- Language-independent data (numbers, dates, names) ---------- */
  var DATA = {
    kpis: [
      { id: 'outsourcing', value: 1.1, decimals: 1, prefix: 'EUR ', suffix: 'B+' },
      { id: 'advisors', value: 500, decimals: 0, prefix: '', suffix: '+' },
      { id: 'fraud', value: -40, decimals: 0, prefix: '', suffix: '%' },
      { id: 'rpa', value: 2000, decimals: 0, prefix: '', suffix: '+' }
    ],
    competencies: [
      { id: 'strategy', start: 60, today: 92 },
      { id: 'ea', start: 45, today: 85 },
      { id: 'data', start: 55, today: 88 },
      { id: 'genai', start: 40, today: 82 },
      { id: 'gov', start: 65, today: 90 },
      { id: 'pmo', start: 62, today: 87 }
    ],
    jobs: [
      { id: 'zurich', org: 'Zurich Bank', city: 'Milan', start: '2025-05', end: null },
      { id: 'kpmg', org: 'KPMG – Nolan Norton', city: 'Milan', start: '2023-12', end: '2025-04' },
      { id: 'ca', org: 'Crédit Agricole Vita & Assicurazioni', city: 'Milan', start: '2022-06', end: '2023-12' }
    ],
    deals: [
      { id: 'iccrea', label: 'ICCREA x Kyndryl', value: 800 },
      { id: 'bcc', label: 'BCC SI x Accenture', value: 310 }
    ],
    impact: [
      { id: 'threats', org: 'zurich', change: -40 },
      { id: 'paper', org: 'zurich', change: -60 },
      { id: 'efficiency', org: 'zurich', change: 35 },
      { id: 'reporting', org: 'kpmg', change: -50 },
      { id: 'cost', org: 'ca', change: -25 },
      { id: 'sla', org: 'ca', change: 40 },
      { id: 'rto', org: 'ca', change: -30 },
      { id: 'rpo', org: 'ca', change: -40 }
    ],
    stack: [
      { id: 'cloud', level: 5, tools: 'Azure · Cloud Migration · Exadata MIPS · Backup & Storage BoM' },
      { id: 'security', level: 5, tools: 'BforeAI · SMASH · OKTA IAM · GDPR · DORA · AML · ISO 22301 · ITIL 4' },
      { id: 'data', level: 5, tools: 'Power BI (DAX) · KNIME · Databricks · Python · SQL · Oracle' },
      { id: 'pm', level: 5, tools: 'Jira · ServiceNow · Appian · PMO · SLA Management' },
      { id: 'automation', level: 4, tools: 'UiPath RPA · GenAI (GitHub Copilot) · NLP · OCR · Hyperautomation' }
    ],
    education: [
      { id: 'polimi', school: 'Politecnico di Milano', years: '2016 – 2018' },
      { id: 'urbino', school: 'Università Carlo Bo, Urbino', years: '2018 – 2022' },
      { id: 'sole24', school: '24ORE Business School, Milan', years: '2022 – 2023' },
      { id: 'tag', school: 'Talent Garden x OGR, Turin', years: '2023' }
    ],
    languages: [
      { id: 'it', level: 'Native', score: 6 },
      { id: 'en', level: 'C1', score: 5 },
      { id: 'es', level: 'C1', score: 5 },
      { id: 'de', level: 'A1', score: 1 }
    ],
    clients: {
      employee: [
        { name: 'Zurich Bank', id: 'zurich' },
        { name: 'KPMG', id: 'kpmg' },
        { name: 'Crédit Agricole', id: 'ca' }
      ],
      advisory: [
        { name: 'ICCREA Banca', id: 'iccrea' },
        { name: 'Kyndryl', id: 'kyndryl' },
        { name: 'IBM', id: 'ibm' },
        { name: 'Microsoft', id: 'microsoft' },
        { name: 'Allianz Bank', id: 'allianz' },
        { name: 'UniCredit', id: 'unicredit' },
        { name: 'IFITALIA – BNP Paribas', id: 'bnp' },
        { name: 'Nexi Group', id: 'nexi' },
        { name: 'Intesa Sanpaolo', id: 'intesa' }
      ]
    },
    cases: [
      { id: 'zurich', org: 'zurich', metrics: [['threats', '-40%'], ['advisors', '500+'], ['paper', '-60%']] },
      { id: 'kpmg', org: 'kpmg', metrics: [['deal', 'EUR 1.1B+'], ['savings', 'EUR 15M/yr'], ['reporting', '-50%']] },
      { id: 'ca', org: 'ca', metrics: [['cost', '-25%'], ['hours', '2,000+/yr'], ['processes', '120+']] }
    ],
    certs: ['AZ-900 Azure Fundamentals', 'ITIL 4', 'PM & PMO', 'Enterprise Solution Architect', 'ServiceNow',
      'Think-cell (PowerPoint L4)', 'Excel L4 (Pivot, VLookup, VBA)', 'ESG', 'Risk Management', 'AML', 'GDPR', 'DORA']
  };

  /* ------------------------------- English ------------------------------- */
  var en = {
    ui: {
      viewShortApp: 'Mobile view', viewShortDesktop: 'Desktop view', viewApp: 'Preview the app (mobile) version', viewDesktop: 'Show the desktop version', viewBack: 'Back to the app version', viewTitle: 'App preview · 390 px', close: 'Close', skip: 'Skip to content', menu: 'Menu', theme: 'Toggle light/dark theme', downloadCv: 'Download CV',
      viewTable: 'View data table', filter: 'Filter', present: 'Present', months: 'months', years: 'yrs', all: 'All'
    },
    nav: { home: 'Home', experience: 'Experience', projects: 'Projects', blog: 'Insights' },
    footer: { tagline: 'CIO Advisor · IT Strategy · Financial Services — Milan, Italy', built: 'Static site · GitHub Pages' },
    hero: {
      eyebrow: 'CIO Advisor · IT Strategy · Financial Services',
      lead: 'CIO Advisor with six years of experience in Financial Services. Expertise in IT Strategy, GenAI, RPA and Enterprise Architecture. I have led outsourcing partnerships worth over one billion euros, implemented anti-fraud systems and digitized networks of 500+ financial advisors.',
      focus: ['Digital Channels', 'Wealth & Data Management', 'IT Strategy & M&A Sourcing', 'DORA · GDPR · AML'],
      ctaProjects: 'See case studies',
      location: 'Milan, Italy · Available for relocation',
      badges: ['Azure AZ-900', 'ITIL 4', 'PMO', 'DORA']
    },
    kpi: {
      outsourcing: { label: 'Outsourcing led', note: 'BCC SI x Accenture · ICCREA x Kyndryl' },
      advisors: { label: 'Advisors digitized', note: 'Road to Paperless · TrueScreen' },
      fraud: { label: 'Fraud threats', note: 'BforeAI anti-phishing · Zurich Bank' },
      rpa: { label: 'RPA man-hours / year', note: '120+ processes · UiPath · Appian' }
    },
    home: {
      kpiTitle: 'Impact metrics', radarTitle: 'Competency radar',
      radarSub: 'Competency level at the start of my career vs today (0–100).',
      radarCaption: 'Self-assessment. Use the buttons or the legend to show one series.',
      histTitle: 'Growth by competency', histCaption: 'Start vs today, points out of 100.',
      coreTitle: 'Core competencies', exploreTitle: 'Explore',
      exploreExperience: 'Career timeline, skills, certifications and education.',
      exploreProjects: 'Case studies with context, action and measured results.',
      exploreBlog: 'Articles on IT strategy, sourcing, regulation and automation — plus contacts.',
      exploreSport: 'Endurance', exploreSportText: 'Running and trail running, with my Strava numbers synced every day.', exploreSportStat: '{km} km run in {year}'
    },
    chart: { both: 'Both', start: 'Start', today: 'Today', points: 'points', level: 'Level', months: 'Months', change: 'Change', total: 'Total' },
    vals: {},
    competencies: {
      strategy: { name: 'IT Strategy', evidence: 'Business cases and service perimeters for EUR 1.1B of outsourcing (BCC SI x Accenture, ICCREA x Kyndryl); IT due diligence for the Allianz x UniCredit JV.' },
      ea: { name: 'Enterprise Architecture', evidence: 'Post-M&A digital-channel integration at Zurich Bank; AWS blueprint for the BPM JV scalable to 10,000+ users; IBM → Microsoft migration.' },
      data: { name: 'Data & Analytics', evidence: 'Executive Power BI KPI dashboard for BNP Paribas (-50% reporting time); data workflows on KNIME and Databricks (+35% efficiency).' },
      genai: { name: 'GenAI / RPA', evidence: 'UiPath + Appian hyperautomation program: 120+ processes, 2,000+ man-hours/yr saved; OCR/NLP and GenAI applied to technical documentation.' },
      gov: { name: 'Governance / Risk', evidence: 'BforeAI anti-phishing and SMASH algorithms (-40% threats); ISO 22301 BCP re-engineering (RTO -30%, RPO -40%); DORA, GDPR, AML compliance.' },
      pmo: { name: 'Delivery / PMO', evidence: '77 ticketing systems consolidated onto ServiceNow (-25% service cost, +40% SLA); Road to Paperless digitizing 500+ advisors.' }
    },
    core: ['Digital Transformation', 'IT Strategy & M&A Sourcing', 'Enterprise Architecture', 'Anti-Fraud Systems', 'Cloud Migration', 'Data Analytics', 'Vendor Management', 'Compliance (GDPR, DORA, AML)'],
    exp: {
      eyebrow: 'Career', title: 'Experience & skills',
      lead: 'Three Financial Services organizations, one thread: IT strategy that turns into measurable results.',
      timelineTitle: 'Career timeline', splitTitle: 'Where the time went',
      splitSub: 'Months per organization, calculated up to today.',
      monthsTitle: 'Months per organization', monthsTotal: '{n} months in total across three organizations.',
      stackTitle: 'Technical stack level (1–5)', stackCaption: 'Self-assessment from the CV. Hover a bar to see the tools.',
      certsTitle: 'Certifications', eduTitle: 'Education', langTitle: 'Languages', clientsTitle: 'Clients & organizations',
      asEmployee: 'As employee', asAdvisory: 'Advisory / project',
      facts: { born: 'Born', bornValue: '19 June 1997, Milan', base: 'Based in', baseValue: 'Milan, Italy — available for relocation', focus: 'Focus', focusValue: 'Digital Channels, Wealth & Data Management' }
    },
    jobs: {
      zurich: { role: 'Digital Solution Specialist – CIO & COO Office', bullets: [
        'Spearheaded digital banking transformation by integrating M&A targets into the AS-IS architecture, aligned with digital channels.',
        'Implemented the BforeAI anti-phishing system (-40% threats) and developed SMASH transaction-blocking algorithms for fraud prevention.',
        'Led the “Road to Paperless” initiative: 500+ financial advisors digitized via the TrueScreen app, -60% paper usage.',
        'Automated data workflows with KNIME and Databricks, improving processing efficiency by 35%.'] },
      kpmg: { role: 'Senior Consultant, CIO Advisory – IT Strategy (Bank-Insurance)',
        tags: ['M&A', 'IT Due Diligence', 'Carve-out', 'Strategic Sourcing', 'CIO Performance', 'Tax incentives'],
        bullets: [
        ['M&A – IT due diligence', 'Conducted the IT due diligence for the Allianz x UniCredit joint venture (100% ownership), identifying EUR 15M in annual cost-saving opportunities.'],
        ['Carve-out', 'Managed a EUR 800M infrastructure carve-out (ICCREA x Kyndryl) from IBM to Microsoft.'],
        ['Strategic sourcing', 'Led a EUR 310M outsourcing partnership (BCC SI x Accenture) focused on Core Banking and Data Platform.'],
        ['CIO performance', 'Developed an executive CIO KPI dashboard (Power BI) for BNP Paribas, tracking over twenty critical metrics and cutting reporting time by 50%.'],
        ['Tax & innovation', 'Advised Intesa Sanpaolo, UniCredit, ICCREA and Nexi Group on Patent Box tax incentives, generating over EUR 10M in annual tax savings.']] },
      ca: { role: 'Innovation Specialist – IT Governance & Sourcing Management', bullets: [
        'Consolidated 77 ticketing systems into ServiceNow: -25% IT service costs, +40% SLA compliance.',
        'Designed an AWS-based Enterprise Architecture framework for the BPM Joint Venture blueprint, scalable to 10,000+ users.',
        'Hyperautomation program (UiPath RPA, AutomationHub): 120+ processes automated, 2,000+ man-hours saved per year.',
        'Business Continuity Plan re-engineering (ISO 22301) through BIA and RIA: RTO -30%, RPO -40%.'] }
    },
    stack: { cloud: 'Cloud & Infrastructure', security: 'Security & Compliance', data: 'Data & Analytics', pm: 'Project Management', automation: 'Automation & AI' },
    education: {
      polimi: 'BSc Management Engineering', urbino: 'BA Business Track, Modern Cultures',
      sole24: 'Master in Innovation Management', tag: 'Data Analytics & Green Economy Program'
    },
    languages: { it: 'Italian', en: 'English', es: 'Spanish', de: 'German', native: 'Native' },
    clients: {
      zurich: 'CIO & COO Office', kpmg: 'Nolan Norton – CIO Advisory', ca: 'Vita & Assicurazioni',
      iccrea: 'EUR 800M carve-out', kyndryl: 'Infrastructure partner', ibm: 'Legacy estate migration',
      microsoft: 'Target cloud platform', allianz: 'IT due diligence', unicredit: 'JV assessment',
      bnp: 'CIO KPI dashboard', nexi: 'Payments & channels', intesa: 'Sourcing & governance'
    },
    proj: {
      jump: { label: 'On this page', results: 'Results', cases: 'Case studies', more: 'Other engagements', side: 'Side projects', sport: 'Endurance' },
      eyebrow: 'Case studies', title: 'Projects & results',
      lead: 'Context, action, result: what was at stake, what I did, and what changed.',
      chartsTitle: 'Results in numbers', dealsTitle: 'Outsourcing value by deal (EUR M)',
      dealsCaption: 'EUR 1.1B+ in total contract value — KPMG, Nolan Norton.',
      impactTitle: 'Size of improvement by KPI (%)',
      impactCaption: 'Bar length = size of the improvement; the label shows whether the KPI went down or up.',
      casesTitle: 'Case studies', moreTitle: 'Other engagements',
      context: 'Context', action: 'Action', result: 'Result'
    },
    impact: {
      threats: 'Digital-channel threats', paper: 'Paper usage', efficiency: 'Data processing efficiency',
      reporting: 'CIO reporting time', cost: 'IT service cost', sla: 'SLA compliance', rto: 'Recovery Time Objective', rpo: 'Recovery Point Objective'
    },
    orgShort: { zurich: 'Zurich Bank', kpmg: 'KPMG', ca: 'Crédit Agricole' },
    cases: {
      zurich: {
        tag: 'M&A · Security', title: 'Post-M&A integration and anti-fraud defence on digital channels',
        metrics: { threats: 'Threats', advisors: 'Advisors', paper: 'Paper' },
        context: 'A banking acquisition brought two digital-channel architectures that had to coexist, while phishing attacks on retail customers were rising.',
        action: 'I mapped the target’s AS-IS channel estate and designed the TO-BE integration with the CIO & COO Office. In parallel I introduced BforeAI for predictive phishing-domain detection and SMASH algorithms to block suspicious transactions.',
        result: '40% reduction in detected threats on digital channels and an integration roadmap approved by the steering committee. Added digitization of 500+ financial advisors via TrueScreen (-60% paper).'
      },
      kpmg: {
        tag: 'M&A · Sourcing · EUR 1.1B', title: 'M&A due diligence, carve-out and outsourcing worth EUR 1.1B+',
        metrics: { deal: 'Deal value', savings: 'Savings found', reporting: 'Reporting' },
        context: 'Two cooperative banking groups had to redefine their IT sourcing model: core banking and data platform on one side, an infrastructure carve-out on the other, under DORA regulatory constraints.',
        action: 'I built the business cases, service perimeters and SLAs for the BCC SI x Accenture partnership (EUR 310M) and the ICCREA x Kyndryl carve-out (EUR 800M), including the IBM → Microsoft migration plan. I ran the IT due diligence for the Allianz x UniCredit JV.',
        result: 'Contracts signed for EUR 1.1B+ in total value, EUR 15M/yr of savings opportunities identified in due diligence, and an executive Power BI KPI dashboard for BNP Paribas that cut reporting time by 50%.'
      },
      ca: {
        tag: 'Automation · Governance', title: 'IT service management consolidation and hyperautomation program',
        metrics: { cost: 'Service cost', hours: 'Man-hours', processes: 'Processes' },
        context: '77 fragmented ticketing systems made SLA measurement impossible, while hundreds of operational processes stayed manual and the business continuity plan was outdated.',
        action: 'I led the consolidation onto ServiceNow with a single service catalogue and measurable SLAs, launched a hyperautomation program on UiPath and Appian, and re-engineered the BCP to ISO 22301. I also designed the AWS blueprint for the BPM JV.',
        result: '-25% IT service cost, +40% SLA compliance, 120+ processes automated saving 2,000+ man-hours per year, RTO -30% and RPO -40%.'
      }
    },
    more: [
      { kicker: 'KPMG · Allianz x UniCredit', title: 'IT due diligence for a joint venture', text: 'EUR 15M in annual cost-saving opportunities identified.' },
      { kicker: 'KPMG · BNP Paribas', title: 'Executive CIO KPI dashboard', text: 'Power BI dashboard tracking 20+ critical metrics; reporting time cut by 50%.' },
      { kicker: 'KPMG · Intesa, UniCredit, ICCREA, Nexi', title: 'Patent Box tax incentives', text: 'Advisory generating more than EUR 10M in annual tax savings.' },
      { kicker: 'Zurich Bank · KNIME, Databricks', title: 'Automated data workflows', text: 'Data pipelines automated, processing efficiency +35%.' }
    ],
    blog: {
      back: 'All insights', eyebrow: 'Insights & contacts', title: 'Insights',
      lead: 'Notes on IT strategy, sourcing, regulation and automation in Financial Services.',
      postsTitle: 'Articles', allLangs: 'Show articles in all languages', read: 'Read',
      none: 'No articles in this language yet — showing all languages.',
      contactTitle: 'Contacts', contactSub: 'Open to CIO advisory, IT strategy and digital transformation roles. Available for relocation.',
      phone: 'Phone'
    },
    side: {
      title: 'Side projects', sub: 'Hackathons, programmes and things I build outside the day job.',
      items: [
        {'id': 'site', 'when': 'Dec 2026 · GitHub', 'title': 'This portfolio', 'text': 'Static, trilingual site with interactive charts, articles written as single Markdown files and a daily GitHub Actions batch that syncs my Strava numbers.', 'tags': ['Jekyll', 'Chart.js', 'GitHub Actions', 'Strava API'], 'link': 'https://github.com/imonlyalobster/Portfolio-2027'},
        {'id': 'buildathon', 'when': '15 Nov 2025 · Milan', 'title': 'Buildathon @ Milan: AI voice agents', 'text': 'The first buildathon of its kind in Italy: 65 builders and 13 teams at Underdogs Group (CityLife), with 12 hours to ship a working AI voice agent for a vertical of choice. Built and demoed in a team with ElevenLabs and Lovable; organised by the founders of the Fonderia community.', 'tags': ['GenAI', 'Voice AI', 'ElevenLabs', 'Lovable']},
        {'id': 'bacup', 'when': '12 Oct 2023 · Milan', 'title': 'Business Analyst Cup — Università Cattolica', 'text': 'On behalf of Crédit Agricole Vita I co-presented a data challenge to Economics students, showing why data analysis and new technologies matter in insurance too.', 'tags': ['Data analysis', 'Insurance', 'University']},
        {'id': 'masterz', 'when': 'May–Jun 2022 · MasterZ', 'title': 'Smarket: tokenised warehouse collateral', 'text': 'Project work for BlockInvest × Crédit Agricole Italia in the MasterZ Blockchain & Digital Assets programme, in a team of four. Agri-food producers tokenise part of their long-ageing PDO/PGI stock and pledge it (rotating pledge) to get cheaper, faster credit. Solution: ERC-1400 security token on Polygon PoS, three financial scenarios, benchmark use case Credem × Latteria Soresina.', 'tags': ['Blockchain', 'Tokenisation', 'ERC-1400', 'Polygon']},
        {'id': 'ntt', 'when': '20 May 2022 · Bari', 'title': 'Hackathon Will Media × NTT DATA — Skills mismatch', 'text': 'Four-hour hackathon at Politecnico di Bari on the gap between the skills companies look for and those young people bring. Our team pitched “Matching Skills”.', 'tags': ['Hackathon', 'Pitch', 'Future of work']},
        {'id': 'invesco', 'when': '3 May 2022 · Talent Garden', 'title': 'Hackathon Will Media × Invesco — Next Gen in Finance', 'text': 'Four-hour edu-fintech challenge judged by representatives of Invesco, H-FARM, Human Foundation and a former Italian Minister for Technological Innovation. Our team pitched the startup project MYSE – My Sport Exchange.', 'tags': ['Hackathon', 'Fintech', 'Financial education']}
      ]
    },
    sport: {
      title: 'Beyond work: endurance',
      lead: 'Running is where I recharge — and where I practise the habits I bring to IT programmes: a plan, data, consistency and honest feedback. Road, track and trail, with swimming and cycling as cross-training. Current focus: building aerobic and anaerobic capacity.',
      kpis: { km: 'Running km in {year}', runs: 'Runs in {year}', hours: 'Training hours in {year}', elev: 'Running elevation gain (m)' },
      prsTitle: 'Personal bests', prs: { '5k': '5K', '10k': '10K', half: 'Half marathon', marathon: 'Marathon' },
      monthlyTitle: 'Running km per month ({year})', mixTitle: 'Training time by sport ({year})',
      sports: { run: 'Running', trail: 'Trail running', swim: 'Swimming', bike: 'Cycling', other: 'Other' },
      updated: 'Data as of {date} · synced daily from Strava', profile: 'Strava profile', powered: 'Powered by Strava', hours: 'h'
    },
    report: {
      title: 'CIO Advisor – IT Strategy, Financial Services', summary: 'Professional summary', kpis: 'Impact metrics',
      experience: 'Career timeline', cases: 'Case studies (context / action / result)', competencies: 'Competency level today (0–100)',
      stack: 'Stack', certs: 'Certifications', education: 'Education', languages: 'Languages', clients: 'Clients & organizations'
    }
  };

  /* ------------------------------- Italiano ------------------------------ */
  var it = {
    ui: {
      viewShortApp: 'Vista mobile', viewShortDesktop: 'Vista desktop', viewApp: 'Anteprima versione app (mobile)', viewDesktop: 'Mostra la versione desktop', viewBack: 'Torna alla versione app', viewTitle: 'Anteprima app · 390 px', close: 'Chiudi', skip: 'Vai al contenuto', menu: 'Menu', theme: 'Cambia tema chiaro/scuro', downloadCv: 'Scarica CV',
      viewTable: 'Mostra tabella dati', filter: 'Filtro', present: 'Oggi', months: 'mesi', years: 'anni', all: 'Tutti'
    },
    nav: { home: 'Home', experience: 'Esperienza', projects: 'Progetti', blog: 'Insights' },
    footer: { tagline: 'CIO Advisor · IT Strategy · Financial Services — Milano', built: 'Sito statico · GitHub Pages' },
    hero: {
      eyebrow: 'CIO Advisor · IT Strategy · Financial Services',
      lead: 'CIO Advisor con sei anni di esperienza nei Financial Services. Competenze in IT Strategy, GenAI, RPA ed Enterprise Architecture. Ho guidato partnership di outsourcing per oltre un miliardo di euro, implementato sistemi antifrode e digitalizzato reti di oltre 500 consulenti finanziari.',
      focus: ['Canali digitali', 'Wealth & Data Management', 'IT Strategy & M&A Sourcing', 'DORA · GDPR · AML'],
      ctaProjects: 'Vedi i case study',
      location: 'Milano · Disponibile al trasferimento',
      badges: ['Azure AZ-900', 'ITIL 4', 'PMO', 'DORA']
    },
    kpi: {
      outsourcing: { label: 'Outsourcing gestito', note: 'BCC SI x Accenture · ICCREA x Kyndryl' },
      advisors: { label: 'Consulenti digitalizzati', note: 'Road to Paperless · TrueScreen' },
      fraud: { label: 'Minacce di frode', note: 'Anti-phishing BforeAI · Zurich Bank' },
      rpa: { label: 'Ore uomo RPA / anno', note: '120+ processi · UiPath · Appian' }
    },
    home: {
      kpiTitle: 'Metriche di impatto', radarTitle: 'Radar delle competenze',
      radarSub: 'Livello di competenza a inizio carriera e oggi (0–100).',
      radarCaption: 'Autovalutazione. Usa i pulsanti o la legenda per mostrare una sola serie.',
      histTitle: 'Crescita per competenza', histCaption: 'Inizio carriera vs oggi, punti su 100.',
      coreTitle: 'Competenze chiave', exploreTitle: 'Esplora',
      exploreExperience: 'Percorso professionale, skill, certificazioni e formazione.',
      exploreProjects: 'Case study con contesto, azione e risultati misurati.',
      exploreBlog: 'Articoli su IT strategy, sourcing, normative e automazione — e contatti.',
      exploreSport: 'Endurance', exploreSportText: 'Corsa e trail, con i miei numeri Strava aggiornati ogni giorno.', exploreSportStat: '{km} km di corsa nel {year}'
    },
    chart: { both: 'Entrambi', start: 'Inizio', today: 'Oggi', points: 'punti', level: 'Livello', months: 'Mesi', change: 'Variazione', total: 'Totale' },
    vals: { 'EUR 1.1B+': 'EUR 1,1 mld+', 'EUR 15M/yr': 'EUR 15M/anno', '2,000+/yr': '2.000+/anno' },
    kpiFmt: { outsourcing: { suffix: ' mld+' } },
    competencies: {
      strategy: { name: 'IT Strategy', evidence: 'Business case e perimetri di servizio per EUR 1,1 mld di outsourcing (BCC SI x Accenture, ICCREA x Kyndryl); IT due diligence per la JV Allianz x UniCredit.' },
      ea: { name: 'Enterprise Architecture', evidence: 'Integrazione dei canali digitali post-M&A in Zurich Bank; blueprint AWS per la JV BPM scalabile a oltre 10.000 utenti; migrazione IBM → Microsoft.' },
      data: { name: 'Data & Analytics', evidence: 'Dashboard KPI executive in Power BI per BNP Paribas (-50% tempi di reporting); workflow dati su KNIME e Databricks (+35% efficienza).' },
      genai: { name: 'GenAI / RPA', evidence: 'Programma di hyperautomation UiPath + Appian: oltre 120 processi, più di 2.000 ore uomo/anno risparmiate; OCR/NLP e GenAI sulla documentazione tecnica.' },
      gov: { name: 'Governance / Rischio', evidence: 'Anti-phishing BforeAI e algoritmi SMASH (-40% minacce); reingegnerizzazione del BCP ISO 22301 (RTO -30%, RPO -40%); compliance DORA, GDPR, AML.' },
      pmo: { name: 'Delivery / PMO', evidence: '77 sistemi di ticketing consolidati su ServiceNow (-25% costi di servizio, +40% SLA); Road to Paperless con oltre 500 consulenti digitalizzati.' }
    },
    core: ['Trasformazione digitale', 'IT Strategy & M&A Sourcing', 'Enterprise Architecture', 'Sistemi antifrode', 'Cloud Migration', 'Data Analytics', 'Vendor Management', 'Compliance (GDPR, DORA, AML)'],
    exp: {
      eyebrow: 'Carriera', title: 'Esperienza e competenze',
      lead: 'Tre realtà dei Financial Services, un filo conduttore: una IT strategy che si traduce in risultati misurabili.',
      timelineTitle: 'Percorso professionale', splitTitle: 'Dove ho investito il tempo',
      splitSub: 'Mesi per organizzazione, calcolati fino a oggi.',
      monthsTitle: 'Mesi per organizzazione', monthsTotal: '{n} mesi in totale in tre organizzazioni.',
      stackTitle: 'Livello dello stack tecnico (1–5)', stackCaption: 'Autovalutazione dal CV. Passa sopra una barra per vedere gli strumenti.',
      certsTitle: 'Certificazioni', eduTitle: 'Formazione', langTitle: 'Lingue', clientsTitle: 'Clienti e organizzazioni',
      asEmployee: 'Come dipendente', asAdvisory: 'Advisory / progetto',
      facts: { born: 'Nato', bornValue: '19 giugno 1997, Milano', base: 'Sede', baseValue: 'Milano — disponibile al trasferimento', focus: 'Focus', focusValue: 'Canali digitali, Wealth & Data Management' }
    },
    jobs: {
      zurich: { role: 'Digital Solution Specialist – CIO & COO Office', bullets: [
        'Guido la trasformazione digitale del banking integrando i target di M&A nell’architettura AS-IS, in linea con i canali digitali.',
        'Implementato il sistema anti-phishing BforeAI (-40% minacce) e sviluppato gli algoritmi SMASH di blocco delle transazioni per la prevenzione frodi.',
        'Guidato l’iniziativa “Road to Paperless”: oltre 500 consulenti finanziari digitalizzati con l’app TrueScreen, -60% di carta.',
        'Automatizzato i workflow dati con KNIME e Databricks, +35% di efficienza di elaborazione.'] },
      kpmg: { role: 'Senior Consultant, CIO Advisory – IT Strategy (Bancassicurazione)',
        tags: ['M&A', 'IT Due Diligence', 'Carve-out', 'Strategic Sourcing', 'CIO Performance', 'Incentivi fiscali'],
        bullets: [
        ['M&A – IT due diligence', 'Condotto la IT due diligence per la joint venture Allianz x UniCredit (100% ownership), individuando EUR 15M di opportunità di risparmio annuo.'],
        ['Carve-out', 'Gestito un carve-out infrastrutturale da EUR 800M (ICCREA x Kyndryl) da IBM a Microsoft.'],
        ['Strategic sourcing', 'Guidato una partnership di outsourcing da EUR 310M (BCC SI x Accenture) su Core Banking e Data Platform.'],
        ['CIO performance', 'Sviluppato una dashboard KPI executive per il CIO (Power BI) per BNP Paribas: oltre venti metriche critiche, tempi di reporting -50%.'],
        ['Fisco e innovazione', 'Advisory su Patent Box per Intesa Sanpaolo, UniCredit, ICCREA e Nexi Group: oltre EUR 10M di risparmi fiscali annui.']] },
      ca: { role: 'Innovation Specialist – IT Governance & Sourcing Management', bullets: [
        'Consolidati 77 sistemi di ticketing in ServiceNow: -25% costi dei servizi IT, +40% compliance SLA.',
        'Progettato un framework di Enterprise Architecture su AWS per il blueprint della Joint Venture BPM, scalabile a oltre 10.000 utenti.',
        'Programma di hyperautomation (UiPath RPA, AutomationHub): oltre 120 processi automatizzati, più di 2.000 ore uomo risparmiate all’anno.',
        'Reingegnerizzazione del Business Continuity Plan (ISO 22301) tramite BIA e RIA: RTO -30%, RPO -40%.'] }
    },
    stack: { cloud: 'Cloud & Infrastruttura', security: 'Sicurezza & Compliance', data: 'Data & Analytics', pm: 'Project Management', automation: 'Automazione & AI' },
    education: {
      polimi: 'BSc Ingegneria Gestionale', urbino: 'BA Business Track, Culture Moderne',
      sole24: 'Master in Innovation Management', tag: 'Data Analytics & Green Economy Program'
    },
    languages: { it: 'Italiano', en: 'Inglese', es: 'Spagnolo', de: 'Tedesco', native: 'Madrelingua' },
    clients: {
      zurich: 'CIO & COO Office', kpmg: 'Nolan Norton – CIO Advisory', ca: 'Vita & Assicurazioni',
      iccrea: 'Carve-out da EUR 800M', kyndryl: 'Partner infrastrutturale', ibm: 'Migrazione legacy',
      microsoft: 'Piattaforma cloud target', allianz: 'IT due diligence', unicredit: 'Valutazione JV',
      bnp: 'Dashboard KPI del CIO', nexi: 'Pagamenti e canali', intesa: 'Sourcing e governance'
    },
    proj: {
      jump: { label: 'In questa pagina', results: 'Risultati', cases: 'Case study', more: 'Altri incarichi', side: 'Side project', sport: 'Endurance' },
      eyebrow: 'Case study', title: 'Progetti e risultati',
      lead: 'Contesto, azione, risultato: cosa c’era in gioco, cosa ho fatto e cosa è cambiato.',
      chartsTitle: 'I risultati in numeri', dealsTitle: 'Valore dell’outsourcing per deal (EUR M)',
      dealsCaption: 'Oltre EUR 1,1 mld di valore contrattuale complessivo — KPMG, Nolan Norton.',
      impactTitle: 'Entità del miglioramento per KPI (%)',
      impactCaption: 'Lunghezza della barra = entità del miglioramento; l’etichetta indica se il KPI è sceso o salito.',
      casesTitle: 'Case study', moreTitle: 'Altri incarichi',
      context: 'Contesto', action: 'Azione', result: 'Risultato'
    },
    impact: {
      threats: 'Minacce sui canali digitali', paper: 'Uso di carta', efficiency: 'Efficienza elaborazione dati',
      reporting: 'Tempi di reporting CIO', cost: 'Costo servizi IT', sla: 'Compliance SLA', rto: 'Recovery Time Objective', rpo: 'Recovery Point Objective'
    },
    orgShort: { zurich: 'Zurich Bank', kpmg: 'KPMG', ca: 'Crédit Agricole' },
    cases: {
      zurich: {
        tag: 'M&A · Sicurezza', title: 'Integrazione post-M&A e difesa antifrode sui canali digitali',
        metrics: { threats: 'Minacce', advisors: 'Consulenti', paper: 'Carta' },
        context: 'Un’acquisizione bancaria ha portato due architetture di canali digitali da far convivere, mentre crescevano gli attacchi di phishing verso i clienti retail.',
        action: 'Ho mappato l’AS-IS dei canali del target e disegnato l’integrazione TO-BE con il CIO & COO Office. In parallelo ho introdotto BforeAI per il rilevamento predittivo dei domini di phishing e gli algoritmi SMASH per bloccare le transazioni sospette.',
        result: '-40% di minacce rilevate sui canali digitali e una roadmap di integrazione approvata dallo steering committee. In più, oltre 500 consulenti finanziari digitalizzati con TrueScreen (-60% di carta).'
      },
      kpmg: {
        tag: 'M&A · Sourcing · EUR 1,1 mld', title: 'Due diligence M&A, carve-out e outsourcing per oltre EUR 1,1 mld',
        metrics: { deal: 'Valore deal', savings: 'Risparmi individuati', reporting: 'Reporting' },
        context: 'Due gruppi bancari cooperativi dovevano ridefinire il proprio modello di sourcing IT: core banking e data platform da un lato, carve-out infrastrutturale dall’altro, nel rispetto dei vincoli DORA.',
        action: 'Ho costruito business case, perimetri di servizio e SLA per la partnership BCC SI x Accenture (EUR 310M) e il carve-out ICCREA x Kyndryl (EUR 800M), incluso il piano di migrazione IBM → Microsoft. Ho condotto la IT due diligence per la JV Allianz x UniCredit.',
        result: 'Contratti firmati per oltre EUR 1,1 mld complessivi, EUR 15M/anno di opportunità di risparmio individuate in due diligence e una dashboard KPI executive in Power BI per BNP Paribas che ha dimezzato i tempi di reporting.'
      },
      ca: {
        tag: 'Automazione · Governance', title: 'Consolidamento dell’IT service management e programma di hyperautomation',
        metrics: { cost: 'Costo servizi', hours: 'Ore uomo', processes: 'Processi' },
        context: '77 sistemi di ticketing frammentati rendevano impossibile misurare gli SLA, centinaia di processi operativi erano manuali e il piano di continuità operativa era obsoleto.',
        action: 'Ho guidato il consolidamento su ServiceNow con un unico catalogo servizi e SLA misurabili, avviato un programma di hyperautomation su UiPath e Appian e reingegnerizzato il BCP secondo la ISO 22301. Ho inoltre disegnato il blueprint AWS per la JV BPM.',
        result: '-25% costo dei servizi IT, +40% compliance SLA, oltre 120 processi automatizzati con più di 2.000 ore uomo risparmiate all’anno, RTO -30% e RPO -40%.'
      }
    },
    more: [
      { kicker: 'KPMG · Allianz x UniCredit', title: 'IT due diligence per una joint venture', text: 'Individuati EUR 15M di opportunità di risparmio annuo.' },
      { kicker: 'KPMG · BNP Paribas', title: 'Dashboard KPI executive per il CIO', text: 'Dashboard Power BI su oltre 20 metriche critiche; tempi di reporting -50%.' },
      { kicker: 'KPMG · Intesa, UniCredit, ICCREA, Nexi', title: 'Incentivi fiscali Patent Box', text: 'Advisory con oltre EUR 10M di risparmi fiscali annui.' },
      { kicker: 'Zurich Bank · KNIME, Databricks', title: 'Workflow dati automatizzati', text: 'Pipeline dati automatizzate, efficienza di elaborazione +35%.' }
    ],
    blog: {
      back: 'Tutti gli articoli', eyebrow: 'Insights e contatti', title: 'Insights',
      lead: 'Note su IT strategy, sourcing, normative e automazione nei Financial Services.',
      postsTitle: 'Articoli', allLangs: 'Mostra articoli in tutte le lingue', read: 'Leggi',
      none: 'Ancora nessun articolo in questa lingua — mostro tutte le lingue.',
      contactTitle: 'Contatti', contactSub: 'Aperto a ruoli in CIO advisory, IT strategy e trasformazione digitale. Disponibile al trasferimento.',
      phone: 'Telefono'
    },
    side: {
      title: 'Side project', sub: 'Hackathon, percorsi e progetti che costruisco fuori dal lavoro.',
      items: [
        {'id': 'site', 'when': 'Dic 2026 · GitHub', 'title': 'Questo portfolio', 'text': 'Sito statico in tre lingue con grafici interattivi, articoli scritti come singoli file Markdown e un batch giornaliero su GitHub Actions che sincronizza i miei numeri Strava.', 'tags': ['Jekyll', 'Chart.js', 'GitHub Actions', 'Strava API'], 'link': 'https://github.com/imonlyalobster/Portfolio-2027'},
        {'id': 'buildathon', 'when': '15 nov 2025 · Milano', 'title': 'Buildathon @ Milan: voice agent con l’AI', 'text': 'Il primo buildathon del suo genere in Italia: 65 builder e 13 team da Underdogs Group (CityLife), con 12 ore per realizzare un voice agent AI funzionante per un verticale a scelta. Costruito e presentato in team con ElevenLabs e Lovable; organizzato dai fondatori della community Fonderia.', 'tags': ['GenAI', 'Voice AI', 'ElevenLabs', 'Lovable']},
        {'id': 'bacup', 'when': '12 ott 2023 · Milano', 'title': 'Business Analyst Cup — Università Cattolica', 'text': 'Per Crédit Agricole Vita ho co-presentato una challenge sui dati agli studenti di Economia, mostrando perché l’analisi dei dati e le nuove tecnologie contano anche nelle assicurazioni.', 'tags': ['Data analysis', 'Assicurazioni', 'Università']},
        {'id': 'masterz', 'when': 'Mag–giu 2022 · MasterZ', 'title': 'Smarket: magazzino tokenizzato a garanzia', 'text': 'Project work per BlockInvest × Crédit Agricole Italia nel percorso MasterZ Blockchain & Digital Assets, in un team di quattro. Le aziende agroalimentari tokenizzano parte delle scorte DOP/IGP a lunga stagionatura e le danno in garanzia (pegno rotativo) per ottenere credito più rapido e a tassi migliori. Soluzione: security token ERC-1400 su Polygon PoS, tre scenari finanziari, caso di riferimento Credem × Latteria Soresina.', 'tags': ['Blockchain', 'Tokenizzazione', 'ERC-1400', 'Polygon']},
        {'id': 'ntt', 'when': '20 mag 2022 · Bari', 'title': 'Hackathon Will Media × NTT DATA — Skills mismatch', 'text': 'Hackathon di quattro ore al Politecnico di Bari sul divario tra le competenze cercate dalle aziende e quelle dei giovani. Il nostro team ha presentato “Matching Skills”.', 'tags': ['Hackathon', 'Pitch', 'Futuro del lavoro']},
        {'id': 'invesco', 'when': '3 mag 2022 · Talent Garden', 'title': 'Hackathon Will Media × Invesco — Next Gen in Finance', 'text': 'Challenge di quattro ore sull’edu-fintech, con una giuria di Invesco, H-FARM, Human Foundation e un’ex ministra per l’Innovazione tecnologica. Il nostro team ha presentato il progetto di startup MYSE – My Sport Exchange.', 'tags': ['Hackathon', 'Fintech', 'Educazione finanziaria']}
      ]
    },
    sport: {
      title: 'Oltre il lavoro: endurance',
      lead: 'La corsa è il posto in cui ricarico le energie — e in cui alleno le stesse abitudini che porto nei programmi IT: un piano, i dati, la costanza e un feedback onesto. Strada, pista e trail, con nuoto e bici come allenamento complementare. Obiettivo attuale: aumentare la capacità aerobica e anaerobica.',
      kpis: { km: 'Km di corsa nel {year}', runs: 'Uscite di corsa nel {year}', hours: 'Ore di allenamento nel {year}', elev: 'Dislivello di corsa (m)' },
      prsTitle: 'Record personali', prs: { '5k': '5K', '10k': '10K', half: 'Mezza maratona', marathon: 'Maratona' },
      monthlyTitle: 'Km di corsa al mese ({year})', mixTitle: 'Tempo di allenamento per sport ({year})',
      sports: { run: 'Corsa', trail: 'Trail running', swim: 'Nuoto', bike: 'Bici', other: 'Altro' },
      updated: 'Dati al {date} · sincronizzati ogni giorno da Strava', profile: 'Profilo Strava', powered: 'Powered by Strava', hours: 'h'
    },
    report: {
      title: 'CIO Advisor – IT Strategy, Financial Services', summary: 'Profilo professionale', kpis: 'Metriche di impatto',
      experience: 'Percorso professionale', cases: 'Case study (contesto / azione / risultato)', competencies: 'Livello di competenza oggi (0–100)',
      stack: 'Stack', certs: 'Certificazioni', education: 'Formazione', languages: 'Lingue', clients: 'Clienti e organizzazioni'
    }
  };

  /* ------------------------------- Español ------------------------------- */
  var es = {
    ui: {
      viewShortApp: 'Vista móvil', viewShortDesktop: 'Vista escritorio', viewApp: 'Vista previa de la versión app (móvil)', viewDesktop: 'Mostrar la versión de escritorio', viewBack: 'Volver a la versión app', viewTitle: 'Vista previa app · 390 px', close: 'Cerrar', skip: 'Ir al contenido', menu: 'Menú', theme: 'Cambiar tema claro/oscuro', downloadCv: 'Descargar CV',
      viewTable: 'Ver tabla de datos', filter: 'Filtro', present: 'Actualidad', months: 'meses', years: 'años', all: 'Todos'
    },
    nav: { home: 'Inicio', experience: 'Experiencia', projects: 'Proyectos', blog: 'Insights' },
    footer: { tagline: 'CIO Advisor · IT Strategy · Financial Services — Milán, Italia', built: 'Sitio estático · GitHub Pages' },
    hero: {
      eyebrow: 'CIO Advisor · IT Strategy · Financial Services',
      lead: 'CIO Advisor con seis años de experiencia en Financial Services. Especializado en IT Strategy, GenAI, RPA y Enterprise Architecture. He liderado alianzas de outsourcing por más de mil millones de euros, implantado sistemas antifraude y digitalizado redes de más de 500 asesores financieros.',
      focus: ['Canales digitales', 'Wealth & Data Management', 'IT Strategy & M&A Sourcing', 'DORA · GDPR · AML'],
      ctaProjects: 'Ver casos de estudio',
      location: 'Milán, Italia · Disponible para reubicación',
      badges: ['Azure AZ-900', 'ITIL 4', 'PMO', 'DORA']
    },
    kpi: {
      outsourcing: { label: 'Outsourcing liderado', note: 'BCC SI x Accenture · ICCREA x Kyndryl' },
      advisors: { label: 'Asesores digitalizados', note: 'Road to Paperless · TrueScreen' },
      fraud: { label: 'Amenazas de fraude', note: 'Anti-phishing BforeAI · Zurich Bank' },
      rpa: { label: 'Horas-hombre RPA / año', note: '120+ procesos · UiPath · Appian' }
    },
    home: {
      kpiTitle: 'Métricas de impacto', radarTitle: 'Radar de competencias',
      radarSub: 'Nivel de competencia al inicio de mi carrera y hoy (0–100).',
      radarCaption: 'Autoevaluación. Usa los botones o la leyenda para mostrar una sola serie.',
      histTitle: 'Crecimiento por competencia', histCaption: 'Inicio vs hoy, puntos sobre 100.',
      coreTitle: 'Competencias clave', exploreTitle: 'Explorar',
      exploreExperience: 'Trayectoria profesional, habilidades, certificaciones y formación.',
      exploreProjects: 'Casos de estudio con contexto, acción y resultados medidos.',
      exploreBlog: 'Artículos sobre IT strategy, sourcing, regulación y automatización — y contacto.',
      exploreSport: 'Endurance', exploreSportText: 'Running y trail, con mis datos de Strava actualizados cada día.', exploreSportStat: '{km} km corridos en {year}'
    },
    chart: { both: 'Ambos', start: 'Inicio', today: 'Hoy', points: 'puntos', level: 'Nivel', months: 'Meses', change: 'Variación', total: 'Total' },
    vals: { 'EUR 1.1B+': 'EUR 1.100 M+', 'EUR 15M/yr': 'EUR 15 M/año', '2,000+/yr': '2.000+/año' },
    kpiFmt: { outsourcing: { value: 1100, decimals: 0, suffix: ' M+' } },
    competencies: {
      strategy: { name: 'IT Strategy', evidence: 'Business cases y perímetros de servicio para EUR 1.100 M de outsourcing (BCC SI x Accenture, ICCREA x Kyndryl); IT due diligence para la JV Allianz x UniCredit.' },
      ea: { name: 'Enterprise Architecture', evidence: 'Integración de canales digitales post-M&A en Zurich Bank; blueprint AWS para la JV BPM escalable a más de 10.000 usuarios; migración IBM → Microsoft.' },
      data: { name: 'Data & Analytics', evidence: 'Dashboard ejecutivo de KPI en Power BI para BNP Paribas (-50% tiempo de reporting); flujos de datos en KNIME y Databricks (+35% eficiencia).' },
      genai: { name: 'GenAI / RPA', evidence: 'Programa de hiperautomatización UiPath + Appian: más de 120 procesos y más de 2.000 horas-hombre/año ahorradas; OCR/NLP y GenAI aplicados a documentación técnica.' },
      gov: { name: 'Gobierno / Riesgo', evidence: 'Anti-phishing BforeAI y algoritmos SMASH (-40% amenazas); rediseño del BCP según ISO 22301 (RTO -30%, RPO -40%); cumplimiento DORA, GDPR, AML.' },
      pmo: { name: 'Delivery / PMO', evidence: '77 sistemas de ticketing consolidados en ServiceNow (-25% coste de servicio, +40% SLA); Road to Paperless con más de 500 asesores digitalizados.' }
    },
    core: ['Transformación digital', 'IT Strategy & M&A Sourcing', 'Enterprise Architecture', 'Sistemas antifraude', 'Cloud Migration', 'Data Analytics', 'Gestión de proveedores', 'Cumplimiento (GDPR, DORA, AML)'],
    exp: {
      eyebrow: 'Carrera', title: 'Experiencia y competencias',
      lead: 'Tres organizaciones de Financial Services, un hilo conductor: una IT strategy que se traduce en resultados medibles.',
      timelineTitle: 'Trayectoria profesional', splitTitle: 'Dónde he invertido el tiempo',
      splitSub: 'Meses por organización, calculados hasta hoy.',
      monthsTitle: 'Meses por organización', monthsTotal: '{n} meses en total en tres organizaciones.',
      stackTitle: 'Nivel del stack técnico (1–5)', stackCaption: 'Autoevaluación del CV. Pasa el cursor sobre una barra para ver las herramientas.',
      certsTitle: 'Certificaciones', eduTitle: 'Formación', langTitle: 'Idiomas', clientsTitle: 'Clientes y organizaciones',
      asEmployee: 'Como empleado', asAdvisory: 'Consultoría / proyecto',
      facts: { born: 'Nacido', bornValue: '19 de junio de 1997, Milán', base: 'Residencia', baseValue: 'Milán, Italia — disponible para reubicación', focus: 'Enfoque', focusValue: 'Canales digitales, Wealth & Data Management' }
    },
    jobs: {
      zurich: { role: 'Digital Solution Specialist – CIO & COO Office', bullets: [
        'Lidero la transformación de la banca digital integrando los objetivos de M&A en la arquitectura AS-IS, alineada con los canales digitales.',
        'Implanté el sistema anti-phishing BforeAI (-40% amenazas) y desarrollé los algoritmos SMASH de bloqueo de transacciones para prevenir el fraude.',
        'Lideré la iniciativa “Road to Paperless”: más de 500 asesores financieros digitalizados con la app TrueScreen, -60% de papel.',
        'Automaticé flujos de datos con KNIME y Databricks, +35% de eficiencia de procesamiento.'] },
      kpmg: { role: 'Senior Consultant, CIO Advisory – IT Strategy (Banca-Seguros)',
        tags: ['M&A', 'IT Due Diligence', 'Carve-out', 'Strategic Sourcing', 'CIO Performance', 'Incentivos fiscales'],
        bullets: [
        ['M&A – IT due diligence', 'Dirigí la IT due diligence de la joint venture Allianz x UniCredit (100% ownership), identificando EUR 15 M en oportunidades de ahorro anual.'],
        ['Carve-out', 'Gestioné un carve-out de infraestructura de EUR 800 M (ICCREA x Kyndryl) de IBM a Microsoft.'],
        ['Strategic sourcing', 'Lideré una alianza de outsourcing de EUR 310 M (BCC SI x Accenture) centrada en Core Banking y Data Platform.'],
        ['CIO performance', 'Desarrollé un dashboard ejecutivo de KPI para el CIO (Power BI) para BNP Paribas: más de veinte métricas críticas, -50% de tiempo de reporting.'],
        ['Fiscalidad e innovación', 'Asesoré a Intesa Sanpaolo, UniCredit, ICCREA y Nexi Group sobre incentivos fiscales Patent Box: más de EUR 10 M de ahorro fiscal anual.']] },
      ca: { role: 'Innovation Specialist – IT Governance & Sourcing Management', bullets: [
        'Consolidé 77 sistemas de ticketing en ServiceNow: -25% de costes de servicios IT, +40% de cumplimiento de SLA.',
        'Diseñé un marco de Enterprise Architecture sobre AWS para el blueprint de la Joint Venture BPM, escalable a más de 10.000 usuarios.',
        'Programa de hiperautomatización (UiPath RPA, AutomationHub): más de 120 procesos automatizados y más de 2.000 horas-hombre ahorradas al año.',
        'Rediseño del Plan de Continuidad de Negocio (ISO 22301) mediante BIA y RIA: RTO -30%, RPO -40%.'] }
    },
    stack: { cloud: 'Cloud e Infraestructura', security: 'Seguridad y Cumplimiento', data: 'Data & Analytics', pm: 'Gestión de proyectos', automation: 'Automatización e IA' },
    education: {
      polimi: 'BSc Ingeniería de Organización', urbino: 'BA Business Track, Culturas Modernas',
      sole24: 'Máster en Innovation Management', tag: 'Data Analytics & Green Economy Program'
    },
    languages: { it: 'Italiano', en: 'Inglés', es: 'Español', de: 'Alemán', native: 'Nativo' },
    clients: {
      zurich: 'CIO & COO Office', kpmg: 'Nolan Norton – CIO Advisory', ca: 'Vita & Assicurazioni',
      iccrea: 'Carve-out de EUR 800 M', kyndryl: 'Socio de infraestructura', ibm: 'Migración del legacy',
      microsoft: 'Plataforma cloud objetivo', allianz: 'IT due diligence', unicredit: 'Evaluación de la JV',
      bnp: 'Dashboard de KPI del CIO', nexi: 'Pagos y canales', intesa: 'Sourcing y gobierno'
    },
    proj: {
      jump: { label: 'En esta página', results: 'Resultados', cases: 'Casos', more: 'Otros proyectos', side: 'Proyectos personales', sport: 'Endurance' },
      eyebrow: 'Casos de estudio', title: 'Proyectos y resultados',
      lead: 'Contexto, acción, resultado: qué estaba en juego, qué hice y qué cambió.',
      chartsTitle: 'Resultados en cifras', dealsTitle: 'Valor del outsourcing por acuerdo (EUR M)',
      dealsCaption: 'Más de EUR 1.100 M de valor contractual total — KPMG, Nolan Norton.',
      impactTitle: 'Magnitud de la mejora por KPI (%)',
      impactCaption: 'Longitud de la barra = magnitud de la mejora; la etiqueta indica si el KPI bajó o subió.',
      casesTitle: 'Casos de estudio', moreTitle: 'Otros proyectos',
      context: 'Contexto', action: 'Acción', result: 'Resultado'
    },
    impact: {
      threats: 'Amenazas en canales digitales', paper: 'Uso de papel', efficiency: 'Eficiencia de procesamiento',
      reporting: 'Tiempo de reporting del CIO', cost: 'Coste de servicios IT', sla: 'Cumplimiento de SLA', rto: 'Recovery Time Objective', rpo: 'Recovery Point Objective'
    },
    orgShort: { zurich: 'Zurich Bank', kpmg: 'KPMG', ca: 'Crédit Agricole' },
    cases: {
      zurich: {
        tag: 'M&A · Seguridad', title: 'Integración post-M&A y defensa antifraude en canales digitales',
        metrics: { threats: 'Amenazas', advisors: 'Asesores', paper: 'Papel' },
        context: 'Una adquisición bancaria trajo dos arquitecturas de canales digitales que debían convivir, mientras crecían los ataques de phishing a clientes retail.',
        action: 'Mapeé el AS-IS de canales del objetivo y diseñé la integración TO-BE con el CIO & COO Office. En paralelo introduje BforeAI para la detección predictiva de dominios de phishing y los algoritmos SMASH para bloquear transacciones sospechosas.',
        result: '-40% de amenazas detectadas en canales digitales y una hoja de ruta de integración aprobada por el comité de dirección. Además, más de 500 asesores digitalizados con TrueScreen (-60% de papel).'
      },
      kpmg: {
        tag: 'M&A · Sourcing · EUR 1.100 M', title: 'Due diligence M&A, carve-out y outsourcing por más de EUR 1.100 M',
        metrics: { deal: 'Valor del acuerdo', savings: 'Ahorro identificado', reporting: 'Reporting' },
        context: 'Dos grupos bancarios cooperativos debían redefinir su modelo de sourcing IT: core banking y data platform por un lado, un carve-out de infraestructura por otro, bajo las restricciones de DORA.',
        action: 'Elaboré los business cases, perímetros de servicio y SLA para la alianza BCC SI x Accenture (EUR 310 M) y el carve-out ICCREA x Kyndryl (EUR 800 M), incluido el plan de migración IBM → Microsoft. Dirigí la IT due diligence de la JV Allianz x UniCredit.',
        result: 'Contratos firmados por más de EUR 1.100 M, EUR 15 M/año de oportunidades de ahorro identificadas en la due diligence y un dashboard ejecutivo de KPI en Power BI para BNP Paribas que redujo el tiempo de reporting un 50%.'
      },
      ca: {
        tag: 'Automatización · Gobierno', title: 'Consolidación de la gestión de servicios IT y programa de hiperautomatización',
        metrics: { cost: 'Coste de servicio', hours: 'Horas-hombre', processes: 'Procesos' },
        context: '77 sistemas de ticketing fragmentados impedían medir los SLA, cientos de procesos operativos seguían siendo manuales y el plan de continuidad estaba obsoleto.',
        action: 'Lideré la consolidación en ServiceNow con un único catálogo de servicios y SLA medibles, lancé un programa de hiperautomatización en UiPath y Appian y rediseñé el BCP según ISO 22301. También diseñé el blueprint AWS para la JV BPM.',
        result: '-25% de coste de servicios IT, +40% de cumplimiento de SLA, más de 120 procesos automatizados con más de 2.000 horas-hombre ahorradas al año, RTO -30% y RPO -40%.'
      }
    },
    more: [
      { kicker: 'KPMG · Allianz x UniCredit', title: 'IT due diligence para una joint venture', text: 'EUR 15 M en oportunidades de ahorro anual identificadas.' },
      { kicker: 'KPMG · BNP Paribas', title: 'Dashboard ejecutivo de KPI para el CIO', text: 'Dashboard en Power BI con más de 20 métricas críticas; tiempo de reporting -50%.' },
      { kicker: 'KPMG · Intesa, UniCredit, ICCREA, Nexi', title: 'Incentivos fiscales Patent Box', text: 'Asesoramiento con más de EUR 10 M de ahorro fiscal anual.' },
      { kicker: 'Zurich Bank · KNIME, Databricks', title: 'Flujos de datos automatizados', text: 'Pipelines de datos automatizados, eficiencia de procesamiento +35%.' }
    ],
    blog: {
      back: 'Todos los artículos', eyebrow: 'Insights y contacto', title: 'Insights',
      lead: 'Notas sobre IT strategy, sourcing, regulación y automatización en Financial Services.',
      postsTitle: 'Artículos', allLangs: 'Mostrar artículos en todos los idiomas', read: 'Leer',
      none: 'Aún no hay artículos en este idioma — se muestran todos los idiomas.',
      contactTitle: 'Contacto', contactSub: 'Abierto a roles de CIO advisory, IT strategy y transformación digital. Disponible para reubicación.',
      phone: 'Teléfono'
    },
    side: {
      title: 'Proyectos personales', sub: 'Hackathons, programas y cosas que construyo fuera del trabajo.',
      items: [
        {'id': 'site', 'when': 'Dic 2026 · GitHub', 'title': 'Este portfolio', 'text': 'Sitio estático en tres idiomas con gráficos interactivos, artículos escritos como un único archivo Markdown y un proceso diario en GitHub Actions que sincroniza mis datos de Strava.', 'tags': ['Jekyll', 'Chart.js', 'GitHub Actions', 'Strava API'], 'link': 'https://github.com/imonlyalobster/Portfolio-2027'},
        {'id': 'buildathon', 'when': '15 nov 2025 · Milán', 'title': 'Buildathon @ Milan: agentes de voz con IA', 'text': 'El primer buildathon de este tipo en Italia: 65 builders y 13 equipos en Underdogs Group (CityLife), con 12 horas para crear un agente de voz con IA funcional para un sector a elección. Construido y presentado en equipo con ElevenLabs y Lovable; organizado por los fundadores de la comunidad Fonderia.', 'tags': ['GenAI', 'Voice AI', 'ElevenLabs', 'Lovable']},
        {'id': 'bacup', 'when': '12 oct 2023 · Milán', 'title': 'Business Analyst Cup — Università Cattolica', 'text': 'En nombre de Crédit Agricole Vita copresenté un reto de datos a estudiantes de Economía, mostrando por qué el análisis de datos y las nuevas tecnologías también importan en los seguros.', 'tags': ['Análisis de datos', 'Seguros', 'Universidad']},
        {'id': 'masterz', 'when': 'May–jun 2022 · MasterZ', 'title': 'Smarket: almacén tokenizado como garantía', 'text': 'Project work para BlockInvest × Crédit Agricole Italia en el programa MasterZ Blockchain & Digital Assets, en un equipo de cuatro. Las empresas agroalimentarias tokenizan parte de su stock DOP/IGP de larga maduración y lo dan en garantía (prenda rotativa) para obtener crédito más rápido y barato. Solución: security token ERC-1400 en Polygon PoS, tres escenarios financieros y caso de referencia Credem × Latteria Soresina.', 'tags': ['Blockchain', 'Tokenización', 'ERC-1400', 'Polygon']},
        {'id': 'ntt', 'when': '20 may 2022 · Bari', 'title': 'Hackathon Will Media × NTT DATA — Skills mismatch', 'text': 'Hackathon de cuatro horas en el Politecnico di Bari sobre la brecha entre las competencias que buscan las empresas y las de los jóvenes. Nuestro equipo presentó “Matching Skills”.', 'tags': ['Hackathon', 'Pitch', 'Futuro del trabajo']},
        {'id': 'invesco', 'when': '3 may 2022 · Talent Garden', 'title': 'Hackathon Will Media × Invesco — Next Gen in Finance', 'text': 'Reto de cuatro horas sobre edu-fintech, con un jurado de Invesco, H-FARM, Human Foundation y una exministra italiana de Innovación Tecnológica. Nuestro equipo presentó el proyecto de startup MYSE – My Sport Exchange.', 'tags': ['Hackathon', 'Fintech', 'Educación financiera']}
      ]
    },
    sport: {
      title: 'Más allá del trabajo: resistencia',
      lead: 'Correr es donde recargo energía — y donde entreno los mismos hábitos que aplico en los programas IT: un plan, datos, constancia y feedback honesto. Asfalto, pista y trail, con natación y ciclismo como entrenamiento complementario. Objetivo actual: aumentar la capacidad aeróbica y anaeróbica.',
      kpis: { km: 'Km corriendo en {year}', runs: 'Salidas a correr en {year}', hours: 'Horas de entrenamiento en {year}', elev: 'Desnivel corriendo (m)' },
      prsTitle: 'Marcas personales', prs: { '5k': '5K', '10k': '10K', half: 'Media maratón', marathon: 'Maratón' },
      monthlyTitle: 'Km corriendo por mes ({year})', mixTitle: 'Tiempo de entrenamiento por deporte ({year})',
      sports: { run: 'Carrera', trail: 'Trail running', swim: 'Natación', bike: 'Ciclismo', other: 'Otros' },
      updated: 'Datos a {date} · sincronizados a diario desde Strava', profile: 'Perfil de Strava', powered: 'Powered by Strava', hours: 'h'
    },
    report: {
      title: 'CIO Advisor – IT Strategy, Financial Services', summary: 'Perfil profesional', kpis: 'Métricas de impacto',
      experience: 'Trayectoria profesional', cases: 'Casos de estudio (contexto / acción / resultado)', competencies: 'Nivel de competencia hoy (0–100)',
      stack: 'Stack', certs: 'Certificaciones', education: 'Formación', languages: 'Idiomas', clients: 'Clientes y organizaciones'
    }
  };

  window.SITE_DATA = DATA;
  window.I18N = { en: en, it: it, es: es };
})();
