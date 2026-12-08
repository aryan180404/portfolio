// Everything on the page comes from here. Edit freely.
// Facts are taken from the resume + HUL enrollment form. Nothing invented.

export const me = {
  name: 'Aryan Agarwal',
  fullName: 'Aryan Nilesh Agarwal',
  photo: './aryan.jpg',
  resume: './Aryan-Agarwal-Resume.pdf',
  college: 'CoEP Technological University, Pune',
  degree: 'B.Tech, Instrumentation & Control',
  year: '2027',
  minor: 'Minor in Economics',
  emailPrimary: 'aryan180404@gmail.com',
  emailCollege: 'agarwalan23.instru@coeptech.ac.in',
  phone: '+91 99670 70224',
  phoneHref: 'tel:+919967070224',
  linkedin: 'https://www.linkedin.com/in/aryan180404',
  github: 'https://github.com/aryan180404',
  languages: 'English, Hindi, Marathi',
  // Contact form → your inbox via Formspree (same form as Kelvin Forward's site).
  // To use a separate form, create one at formspree.io and paste its endpoint here.
  formEndpoint: 'https://formspree.io/f/mbgodznz',
}

export const projects = [
  {
    id: 'nps',
    name: 'NPS & CX Analysis',
    kind: 'Data science',
    year: 'Dec 2026',
    shot: './shots/nps.jpg',
    oneLiner: 'Asks which of India’s 10-minute delivery apps makes customers happiest, and where each one falls short.',
    detail:
      'Structured customer feedback across 4 quick-commerce platforms into a relational database, Excel workbook, Tableau dashboard and benchmarking report. Analysed NPS and key CX drivers to identify customer pain points and competitive gaps across delivery, pricing, product availability and app experience.',
    tags: ['Data analysis', 'SQL', 'Python', 'Excel', 'Tableau'],
    links: [{ label: 'Live site', href: 'https://nps-aryan.vercel.app' }],
  },
  {
    id: 'janseva',
    name: 'JanSeva AI',
    kind: 'Product',
    year: 'Nov 2026',
    shot: './shots/janseva.jpg',
    oneLiner: 'Fills in a government form while you talk, in English, Hindi or Marathi.',
    detail:
      'An AI-powered voice calling agent that guides people through filling in government forms. It collects and stores their details in Supabase, reads uploaded PDFs with OCR, handles corrections, and confirms by text, to cut down on agents and repeat visits to government offices.',
    tags: ['Voice AI', 'LLMs', 'Product', 'Web'],
    links: [
      { label: 'Live app', href: 'https://aryanjanseva123.vercel.app' },
      { label: 'Pitch deck', href: './decks/janseva-deck.html' },
      { label: 'GitHub', href: 'https://github.com/aryan180404/Janseva_doc' },
      { label: 'Code map', href: './maps/janseva.html' },
    ],
  },
  {
    id: 'shipassist',
    name: 'Ship-Assist',
    kind: 'Product',
    year: 'Dec 2026',
    shot: './shots/shipassist.jpg',
    oneLiner: 'AI support chat for a shipping marketplace that only calls a big model when it has to.',
    detail:
      'A policy-grounded shipping support agent built on 85,907 care cases, routing queries across 3 LLMs at a 0.8 confidence gate: a small model identifies the query, a frontier model handles escalation and summary, and another consolidates the chat. RAG pulls in company policies. Cut tokens 88% per routine query (1.8k vs. 15.6k).',
    tags: ['LLMs', 'RAG', 'Product', 'Web'],
    links: [{ label: 'Live app', href: 'https://shipassist-omega.vercel.app' }],
  },
  {
    id: 'kelvin',
    name: 'Kelvin Forward',
    logo: './logos/kelvin-forward-mark.svg',
    kind: 'Founder',
    year: '2026 — now',
    shot: './shots/kelvin.jpg',
    oneLiner: 'Tells a boiler operator the steam temperature one to ten minutes before it moves.',
    detail:
      'My startup, grown out of my B.Tech project. Machine learning on the sensors a plant already has, built for the small and mid-sized manufacturers who can’t afford big process-control suites. 14 models benchmarked on 17,000+ unseen readings; the hybrids cut 1, 5 and 10-minute error by 75%, 59% and 37% against persistence. Presented to a panel of six professors; now in customer validation with two industrial clients.',
    tags: ['Machine learning', 'Data science', 'Forecasting', 'Web'],
    links: [
      { label: 'Live site', href: 'https://kelvin-forward.vercel.app' },
      { label: 'Pitch deck', href: './decks/kelvin-forward-deck.html' },
      { label: 'Code map', href: './maps/kelvin-forward.html' },
    ],
  },
  {
    id: 'voc',
    name: 'Voice of Customer Copilot',
    kind: 'Product',
    year: 'Jul 2026',
    shot: './shots/voc.jpg',
    oneLiner: 'Turns thousands of messy reviews, tickets and posts into the five problems a PM should fix first.',
    detail:
      'An LLM copilot that cleans and unifies app reviews, support tickets and surveys, then clusters and sentiment-scores 1,000+ entries to rank pain points and the top five churn drivers. The model labels; code counts; every insight links back to real reviews. Cut analysis to about 10 minutes on free-tier Gemini.',
    tags: ['Machine learning', 'Data cleaning', 'LLMs', 'Product'],
    links: [
      { label: 'Live app', href: 'https://aryansvoc.streamlit.app' },
      { label: 'Deck', href: './decks/voc-copilot-deck.html' },
      { label: 'Code map', href: './maps/voc-copilot.html' },
    ],
  },
  {
    id: 'chrome',
    name: 'Compact toolbar for Chrome',
    kind: 'Product',
    year: 'Nov 2026',
    shot: './shots/chrome.jpg',
    oneLiner: 'Gives the web page back the screen height Chrome’s two-row toolbar takes on a laptop.',
    detail:
      'An interactive product concept. On a 1366 × 768 laptop, Chrome’s tab row and toolbar take 80 pixels, 11% of the browser window. A Compact toolbar switch under Settings, Appearance (off by default) offers a single-row layout, modelled on Vivaldi, that returns 38 pixels, or an auto-hide toolbar that returns 42. Nothing is removed; the address bar slides back with Control + L.',
    tags: ['Product', 'User research', 'Prototype', 'Web'],
    links: [
      { label: 'Live demo', href: 'https://chrome-compact-toolbar.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/aryan180404/chrome-compact-toolbar' },
    ],
  },
  {
    id: 'intent',
    name: 'Intent Recognition Assistant',
    kind: 'Data science',
    year: 'Nov 2026',
    shot: './shots/intent.jpg',
    oneLiner: 'Understands 150 kinds of request, and knows when to say “that’s not something I can do”.',
    detail:
      'A virtual assistant’s understanding layer, trained on CLINC150. 11 models compared, from naive Bayes and logistic regression to networks trained from scratch and fine-tuned DistilBERT. With 100 examples per intent, logistic regression beats every network trained from scratch. A tuned confidence threshold turns away out-of-scope messages, and a chat front end answers the rest. Runs entirely in the browser.',
    tags: ['Data science', 'Machine learning', 'NLP', 'Python'],
    links: [
      { label: 'Live demo', href: 'https://aryan180404.github.io/intent/' },
      { label: 'GitHub', href: 'https://github.com/aryan180404/intent' },
    ],
  },
]

export const smallerWork = [
  { name: 'Movie Recommender', tag: 'Machine learning', what: 'Name a film and get five more that share its genres, cast and crew: content-based recommendations over the TMDB 5000 dataset.', href: 'https://github.com/aryan180404/Movie-recommender' },
  { name: 'Medsetu', tag: 'Hardware', what: 'An Arduino ECG that streams a clean heartbeat to a live browser dashboard with AI-written readings.', href: 'https://github.com/aryan180404/MEDSETU' },
  { name: 'Boiler Outlet Forecaster', tag: 'Machine learning', what: 'The B.Tech project behind Kelvin Forward: forecasts boiler outlet steam temperature 1, 5 and 10 minutes ahead from 35 sensor readings.', href: 'https://github.com/aryan180404/Boiler_ese' },
  { name: 'Layoffs data cleaning', tag: 'SQL', what: 'SQL pipeline: de-duplication and standardisation of a global layoffs dataset.', href: 'https://github.com/aryan180404/Data_Cleaning' },
  { name: 'Sales dashboard', tag: 'Tableau', what: 'Tableau dashboard over orders, customers, products and locations.', href: 'https://github.com/aryan180404/Dashboard' },
]

export const experience = [
  {
    org: 'EY (Ernst & Young)',
    logo: './logos/ey.svg',
    role: 'Technical Consultant',
    when: 'May — Jul 2026',
    what: 'Gathered requirements from finance teams across five business units of Tata Capital, wrote business requirement documents and tested the Tagetik planning platform. The gaps I found saved 30+ hours a week.',
  },
  {
    org: 'Tech Mahindra',
    logo: './logos/techm.png',
    role: 'Python Intern',
    when: 'May — Jul 2025',
    what: 'Wrote Python scripts automating customer registration across four core services for Rogers Communications, Canada, taking manual data entry off a ten-person operations team.',
  },
  {
    org: 'ISRO',
    logo: './logos/isro.svg',
    role: 'Research Intern',
    when: 'Jun — Aug 2025',
    what: 'Indian Space Lab programme taught by ISRO, DRDO and NASA faculty. Supported a disaster-response drone project with CAD modelling, weight distribution and structural feasibility planning.',
  },
  {
    org: 'Tech Mahindra Foundation',
    logo: './logos/techm-foundation.png',
    role: 'Team Lead Intern',
    when: 'Apr — May 2024',
    what: 'Led three volunteers across education and welfare drives that reached 100+ children.',
  },
]

export const leadership = [
  {
    title: 'Convenor, COEP English Debate Society',
    when: 'Apr 2025 — Apr 2026',
    what: 'Ran the flagship debate competition with a 30+ person team and trained students in public speaking and argument. Raised ₹2 lakh: revenue up 100%, profit up 200%, outside participation up 200%.',
  },
  { title: 'Member, COEP Octane Racing', when: 'Formula Student', what: 'Electrical systems of the race car, mainly the Battery Management System.' },
  { title: 'Media Head, COEP ICESA', when: 'Instrumentation society', what: 'Headed publication and documentation of the society’s events.' },
]

export const awards = [
  { what: 'Symbiosis MUN ’26, Rank 3', where: 'Symbiosis School of Economics, Pune', when: 'Jan 2026' },
  { what: 'CEO Challenge, Runner-up', where: 'PSF, COEP', when: 'Jan 2026' },
  { what: 'Court Clashers, Finalist', where: 'PSF, COEP', when: 'Jan 2026' },
  { what: 'Novice Runner-up', where: 'GLC National Debate Championship, Mumbai', when: 'Mar 2025' },
]

// Add a verifyUrl to make a certificate clickable.
export const certificates = [
  // TODO: add IBM Product Management verify link (Coursera credential URL) as verifyUrl below. Not known; do not guess.
  { name: 'Product Management', issuer: 'IBM · Coursera', when: 'June 2026', logo: './logos/ibm.png', verifyUrl: '' },
  { name: 'Google Data Analytics', issuer: 'Google · Coursera', when: 'June 2026', logo: './logos/google.png', verifyUrl: '' },
]

export const skills = ['Python', 'SQL', 'Machine learning', 'Data science', 'Data cleaning', 'Data analysis', 'Tableau', 'MS Office', 'Stakeholder management', 'Client communication', 'Project management']
