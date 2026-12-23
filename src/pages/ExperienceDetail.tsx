import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { useLang } from '../contexts/LanguageContext'
import { t } from '../translations'
import BrandCover from '../components/BrandCover'
import { glossaryBySlug } from '../data/glossary'

// Related glossary terms per experience (internal linking / SEO)
const relatedViden: Record<string, string[]> = {
  yousee: ['pc-hardware', 'lan-wlan'],
  fourcom: ['pc-hardware', 'windows-server', 'backup'],
  aarhustech: ['active-directory', 'dns', 'dhcp', 'windows-server'],
  folkehuse: ['lan-wlan', 'pc-hardware'],
}

type ExpData = {
  company: string
  role: { da: string; en: string }
  period: { da: string; en: string }
  url: string
  priceUrl: string
  color: string
  tasks: { title: { da: string; en: string }; items: { da: string; en: string }[] }[]
}

// Lighter tints of the brand colours for text on the dark background (WCAG AA)
const accentText: Record<string, string> = {
  yousee: '#FF6B83',
  fourcom: '#6FA8F5',
  aarhustech: '#FF9248',
  folkehuse: '#6CC777',
}

const experiences: Record<string, ExpData> = {
  yousee: {
    company: 'YouSee',
    role: { da: 'Butiksadministration & varehåndtering', en: 'Store Administration & Inventory' },
    period: { da: 'IGU-forløb', en: 'IGU programme' },
    url: 'https://yousee.dk/',
    priceUrl: 'https://yousee.dk/tv/pakker',
    color: '#E4002B',
    tasks: [
      {
        title: { da: 'Varehåndtering', en: 'Inventory & Goods' },
        items: [
          { da: 'Bestilling af varer og styr på butikkens varebeholdning', en: 'Ordering goods and keeping track of the shop\'s stock' },
          { da: 'Afstemning af afvigelser: manglende eller overskydende varer', en: 'Reconciling discrepancies: missing or surplus items' },
          { da: 'Varemodtagelse: kontrol af leverancer samt registrering og bogføring af mobiltelefoner, modemmer og routere i systemet', en: 'Goods receipt: checking deliveries and registering and booking mobile phones, modems and routers in the system' },
          { da: 'Klargøring og opsætning af nye telefoner som demomodeller i butikken', en: 'Preparing and setting up new phones as demo models in the shop' },
        ],
      },
      {
        title: { da: 'Kundeordrer', en: 'Customer Orders' },
        items: [
          { da: 'Besked til kunder via systemet, når en vare kunne afhentes', en: 'Notifying customers via the system when an item was ready for pickup' },
          { da: 'Koordinering af afhentning, eller omfordeling af varen til en anden kunde, hvis den ikke blev hentet', en: 'Coordinating pickup, or reallocating the item to another customer if it was not collected' },
          { da: 'Hjalp indimellem kunder med spørgsmål', en: 'Occasionally helped customers with questions' },
        ],
      },
    ],
  },
  fourcom: {
    company: 'Fourcom',
    role: { da: 'IT Support Praktikant', en: 'IT Support Intern' },
    period: { da: '2 måneders praktik', en: '2-month internship' },
    url: 'https://en.fourcom.dk/',
    priceUrl: 'https://en.fourcom.dk/services',
    color: '#0057B8',
    tasks: [
      {
        title: { da: 'Hardware Support', en: 'Hardware Support' },
        items: [
          { da: 'Kontrollerede hvert system først, installerede den rigtige Windows-version og fandt de nødvendige installationsfiler', en: 'Checked each system first, installed the appropriate Windows version and found the required installation files' },
          { da: 'Ofte 50+ maskiner om dagen og op til 100 ved opdatering og installation', en: 'Often 50+ machines a day, up to 100 on update and installation days' },
          { da: 'Slettede data og indstillede BIOS', en: 'Wiped data and configured BIOS settings' },
          { da: 'Udskiftning af hardware (RAM, harddiske) under ESD-forholdsregler, fx 20+ harddiske eller 30 RAM-moduler på en travl dag', en: 'Replaced hardware (RAM, hard drives) following ESD precautions, e.g. 20+ hard drives or 30 RAM modules on a busy day' },
          { da: 'Klargøring af nye computere til slutbrugere', en: 'Preparation of new computers for end users' },
        ],
      },
      {
        title: { da: 'Teknisk Support', en: 'Technical Support' },
        items: [
          { da: 'Brugersupport ved tekniske problemer', en: 'User support for technical issues' },
          { da: 'Dokumentation af udførte opgaver', en: 'Documentation of completed tasks' },
          { da: 'Samarbejde med senior-teknikere om komplekse sager', en: 'Collaboration with senior technicians on complex cases' },
        ],
      },
    ],
  },
  aarhustech: {
    company: 'Aarhus Tech',
    role: { da: 'IT Support, Skoleoplæring', en: 'IT Support, School Placement' },
    period: { da: 'Skoleoplæring', en: 'School Placement' },
    url: 'https://www.aarhustech.dk/',
    priceUrl: 'https://www.aarhustech.dk/',
    color: '#FF6B00',
    tasks: [
      {
        title: { da: 'Tech Desk', en: 'Tech Desk' },
        items: [
          { da: 'Bemandede skolens Tech Desk, hvor elever kom forbi med deres IT-problemer', en: 'Staffed the school\'s Tech Desk, where students dropped by with their IT problems' },
          { da: 'Hjalp med adgangskoder, Wi-Fi, Windows-installation, opdateringer og printeropsætning', en: 'Helped with passwords, Wi-Fi, Windows installation, updates and printer setup' },
          { da: 'Support af Microsoft 365, bl.a. Outlook og Teams', en: 'Microsoft 365 support, including Outlook and Teams' },
          { da: 'Skiftede defekte dele i skolens computere', en: 'Replaced faulty parts in school computers' },
          { da: 'Udleverede udstyr til elevprojekter, fx netværkskabler, switches og routere', en: 'Handed out equipment for student projects, e.g. network cables, switches and routers' },
        ],
      },
      {
        title: { da: 'Teknisk Support Under Eksamener', en: 'Technical Support During Exams' },
        items: [
          { da: 'Ydede professionel IT-support til studerende under eksamensforhold', en: 'Provided professional IT support to students under exam conditions' },
          { da: 'Diagnosticerede og løste hardware-, software- og netværksproblemer on-site', en: 'Diagnosed and resolved hardware, software and network issues on-site' },
          { da: 'Håndterede systemfrysning, loginproblemer og softwarefejl hurtigt og effektivt', en: 'Handled system freezes, login issues and software errors quickly and efficiently' },
          { da: 'Sikrede minimal forstyrrelse af eksamensforløbet gennem struktureret problemløsning', en: 'Ensured minimal disruption to the exam process through structured problem-solving' },
        ],
      },
      {
        title: { da: 'Infrastruktur & Koordinering', en: 'Infrastructure & Coordination' },
        items: [
          { da: 'Konfigurering og fejlfinding af printere og netværkstilslutninger i eksamenslokalerne', en: 'Configuration and troubleshooting of printers and network connections in exam rooms' },
          { da: 'Tæt samarbejde med skolens IT-afdeling om eskalering af komplekse sager', en: 'Close collaboration with the school IT department on escalating complex cases' },
          { da: 'Opretholdt overblik over tekniske ressourcer og sikrede driftstabilitet', en: 'Maintained oversight of technical resources and ensured operational stability' },
        ],
      },
    ],
  },
  folkehuse: {
    company: 'Folkehuse Aarhus',
    role: { da: 'IT Support, Skoleoplæring', en: 'IT Support, School Placement' },
    period: { da: 'Skoleoplæring, Aarhus Tech', en: 'School Placement, Aarhus Tech' },
    url: 'https://folkehuse.aarhus.dk/',
    priceUrl: 'https://folkehuse.aarhus.dk/',
    color: '#2E7D32',
    tasks: [
      {
        title: { da: 'Brugersupport', en: 'User Support' },
        items: [
          { da: 'IT-support på tværs af flere institutioner i Aarhus', en: 'IT support across multiple institutions in Aarhus' },
          { da: 'Hjælp til ældre borgere på plejehjem med daglig IT-brug', en: 'Assistance to elderly citizens at care homes with daily IT use' },
          { da: 'Teknisk support under eksamener', en: 'Technical support during exams' },
        ],
      },
      {
        title: { da: 'Daglige Opgaver', en: 'Daily Tasks' },
        items: [
          { da: 'Loginproblemer og adgangsstyring', en: 'Login issues and access management' },
          { da: 'Opsætning af e-mail og fejlfinding', en: 'Email setup and troubleshooting' },
          { da: 'Printeropsætning og vedligeholdelse', en: 'Printer setup and maintenance' },
          { da: 'Softwareinstallation og opdateringer', en: 'Software installation and updates' },
        ],
      },
    ],
  },
}

export default function ExperienceDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { lang } = useLang()
  const tx = t[lang].experienceDetail
  const exp = experiences[slug ?? '']
  const fg = accentText[slug ?? ''] ?? exp?.color

  if (!exp) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0A0908' }}>
        <p className="text-white">Not found</p>
      </div>
    )
  }

  return (
    <main className="min-h-screen" style={{ background: '#0A0908' }}>
      <div className="px-6 sm:px-10 py-6 flex items-center justify-between border-b border-[#E8DDD0]/10">
        <Link
          to="/"
          className="flex items-center gap-2 text-[#E8DDD0]/60 hover:text-[#E8DDD0] transition-colors text-sm uppercase tracking-widest"
        >
          <ArrowLeft size={16} />
          {tx.back}
        </Link>
        <a
          href={exp.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-[#E8DDD0]/60 hover:text-[#E8DDD0] transition-colors text-sm uppercase tracking-widest"
        >
          {tx.visitSite}
          <ExternalLink size={14} />
        </a>
      </div>

      <div className="px-6 sm:px-10 pt-16 pb-10 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="uppercase tracking-widest text-sm mb-2" style={{ color: fg, fontSize: '11px', letterSpacing: '0.28em', fontWeight: 600 }}>
            {exp.period[lang]}
          </p>
          <h1 className="font-black uppercase leading-none tracking-tight mb-3" style={{ fontSize: 'clamp(3rem, 10vw, 120px)', color: '#E8DDD0' }}>
            {exp.company}
          </h1>
          <p className="serif-accent mb-10" style={{ color: '#C9A96E', fontSize: 'clamp(1.1rem, 1.8vw, 1.5rem)', opacity: 0.85 }}>
            {exp.role[lang]}
          </p>
        </motion.div>

        {/* Official recommendation cross-link (YouSee) */}
        {slug === 'yousee' && (
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mb-10"
          >
            <Link
              to="/recommendations"
              className="flex flex-wrap items-center justify-between gap-4 rounded-[18px] p-5 sm:p-6 group transition-transform duration-300 hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(160deg, rgba(228,0,43,0.09) 0%, rgba(232,224,213,0.02) 100%)', border: '1px solid rgba(228,0,43,0.3)', textDecoration: 'none' }}
            >
              <div>
                <p className="uppercase" style={{ color: '#FF6B83', fontSize: '10px', letterSpacing: '0.3em', fontWeight: 700, marginBottom: '6px' }}>
                  {lang === 'da' ? 'Officiel anbefaling' : 'Official recommendation'}
                </p>
                <p style={{ color: '#E8DDD0', opacity: 0.85, fontSize: '14px', fontWeight: 500 }}>
                  {lang === 'da'
                    ? 'Min butikschef skrev en skriftlig anbefaling efter næsten fire år.'
                    : 'My store manager wrote a written recommendation after almost four years.'}
                </p>
              </div>
              <span className="serif-accent whitespace-nowrap" style={{ color: '#C9A96E', fontSize: '15px' }}>
                {lang === 'da' ? 'Læs den her →' : 'Read it here →'}
              </span>
            </Link>
          </motion.div>
        )}

        <motion.a
          href={exp.priceUrl}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="block overflow-hidden rounded-[24px] border-2 border-[#E8DDD0]/20 hover:border-[#E8DDD0]/50 transition-all duration-300 group mb-16"
        >
          <div className="relative" style={{ aspectRatio: '16/7' }}>
            <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
              <BrandCover name={exp.company} sub={exp.role[lang]} accent={exp.color} className="w-full h-full" />
            </div>
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
              <span className="text-white font-medium uppercase tracking-widest border border-white rounded-full px-6 py-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {tx.viewSite}
              </span>
            </div>
          </div>
        </motion.a>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {exp.tasks.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="rounded-[20px] border border-[#E8DDD0]/15 p-6"
            >
              <h2 className="font-bold uppercase tracking-widest text-sm mb-4" style={{ color: fg }}>
                {section.title[lang]}
              </h2>
              <ul className="space-y-3">
                {section.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-[#E8DDD0]/70 text-sm leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: exp.color }} />
                    {item[lang]}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Related knowledge, internal links to the IT glossary */}
        {relatedViden[slug!] && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-10"
          >
            <p className="uppercase tracking-widest text-[10px] mb-3" style={{ color: '#E8DDD0', opacity: 0.55, letterSpacing: '0.3em' }}>
              {lang === 'da' ? 'Relateret viden' : 'Related knowledge'}
            </p>
            <div className="flex flex-wrap gap-2">
              {relatedViden[slug!].map((vSlug) => {
                const term = glossaryBySlug[vSlug]
                if (!term) return null
                return (
                  <Link
                    key={vSlug}
                    to={`/viden/${vSlug}`}
                    className="text-xs uppercase tracking-wider px-4 py-2 rounded-full border transition-opacity hover:opacity-100"
                    style={{ color: '#E8DDD0', borderColor: `${term.accent}50`, background: `${term.accent}10`, opacity: 0.85, textDecoration: 'none' }}
                  >
                    {term.name} <span aria-hidden="true" style={{ color: term.accent }}>↗</span>
                  </Link>
                )
              })}
            </div>
          </motion.div>
        )}
      </div>
    </main>
  )
}
