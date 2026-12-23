import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { useLang } from '../contexts/LanguageContext'
import BrowserShot from '../components/BrowserShot'

const packages = [
  {
    name: { da: 'Udvendig', en: 'Exterior' },
    desc: { da: 'Komplet udvendig dampvask, karrosseri, fælge og ruder.', en: 'Complete exterior steam wash, bodywork, rims and windows.' },
  },
  {
    name: { da: 'Indvendig', en: 'Interior' },
    desc: { da: 'Dybderengøring af kabinen, sæder, gulvmåtter, dashboard og alle overflader.', en: 'Deep cleaning of the cabin, seats, floor mats, dashboard and all surfaces.' },
  },
  {
    name: { da: 'Helvask', en: 'Full Wash' },
    desc: { da: 'Den komplette pakke, udvendig + indvendig. Alt i én booking.', en: 'The complete package, exterior + interior. Everything in one booking.' },
  },
  {
    name: { da: 'Gold', en: 'Gold' },
    desc: { da: 'Alt fra Helvask + motorvask, lakforsegling og polering. Premium finish.', en: 'Everything from Full Wash + engine wash, lacquer sealing and polishing. Premium finish.' },
  },
]

const features = [
  {
    title: { da: 'Online booking', en: 'Online Booking' },
    items: [
      { da: 'Kunden vælger biltype og pakke, pris vises øjeblikkeligt', en: 'Customer selects car type and package, price shown instantly' },
      { da: 'Valg af dato og ledig tidslot direkte i kalenderen', en: 'Selection of date and available time slot directly in calendar' },
      { da: 'Automatisk e-mailbekræftelse ved gennemført booking', en: 'Automatic email confirmation upon completed booking' },
      { da: 'Betaling sker efter endt service, ikke online', en: 'Payment after service is completed, not online' },
    ],
  },
  {
    title: { da: 'Admin panel', en: 'Admin Panel' },
    items: [
      { da: 'Ugentlig kalender med real-time visning af alle bookinger', en: 'Weekly calendar with real-time view of all bookings' },
      { da: 'Tidslinje pr. dag med klokkeslæt og kundeinfo', en: 'Timeline per day with times and customer info' },
      { da: 'Dansk tidszone (Europe/Copenhagen) korrekt håndteret', en: 'Danish timezone (Europe/Copenhagen) correctly handled' },
      { da: 'Fuldt responsivt, fungerer på mobil og desktop', en: 'Fully responsive, works on mobile and desktop' },
    ],
  },
]

const stack = ['Next.js 15', 'App Router', 'Vercel', 'Upstash Redis', 'Vercel Blob', 'SMTP Mail', 'TypeScript', 'Tailwind CSS']

const highlights = [
  { num: '4', label: { da: 'Pakker', en: 'Packages' } },
  { num: 'Online', label: { da: 'Booking', en: 'Booking' } },
  { num: 'Live', label: { da: 'Status', en: 'Status' } },
  { num: 'DK', label: { da: 'Marked', en: 'Market' } },
]

export default function EliteVaskPage() {
  const { lang } = useLang()

  return (
    <main className="min-h-screen" style={{ background: '#0A0908' }}>
      {/* Header */}
      <div className="px-6 sm:px-10 py-6 flex items-center justify-between border-b border-[#E8DDD0]/10">
        <Link
          to="/"
          className="flex items-center gap-2 text-[#E8DDD0]/60 hover:text-[#E8DDD0] transition-colors text-sm uppercase tracking-widest"
        >
          <ArrowLeft size={16} />
          {lang === 'da' ? 'Tilbage' : 'Back'}
        </Link>
        <a
          href="https://www.elite-vask.dk/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-[#E8DDD0]/60 hover:text-[#E8DDD0] transition-colors text-sm uppercase tracking-widest"
        >
          elite-vask.dk
          <ExternalLink size={14} />
        </a>
      </div>

      <div className="px-6 sm:px-10 pt-16 pb-20 max-w-5xl mx-auto">
        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="uppercase tracking-widest text-xs mb-3" style={{ color: '#3E9BD6', opacity: 0.85, letterSpacing: '0.28em', fontWeight: 600 }}>
            {lang === 'da' ? 'Kunde · Web Design & Udvikling' : 'Client · Web Design & Development'}
          </p>
          <h1
            className="font-black uppercase leading-none tracking-tight mb-3"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 100px)', color: '#E8DDD0' }}
          >
            Elite Vask
          </h1>
          <p className="serif-accent mb-4" style={{ color: '#C9A96E', fontSize: 'clamp(1.1rem, 1.8vw, 1.5rem)', opacity: 0.85 }}>
            {lang === 'da' ? 'fra idé til færdig løsning, for en rigtig kunde' : 'from idea to finished solution, for a real client'}
          </p>
          <p className="text-[#E8DDD0]/60 text-lg mb-2 max-w-2xl leading-relaxed">
            {lang === 'da'
              ? 'Komplet hjemmeside med online bookingsystem til mobil dampvask. Kunden booker, og systemet håndterer resten: bekræftelse, kalender og admin.'
              : 'Complete website with online booking system for mobile steam car wash. The customer books and the system handles the rest: confirmation, calendar and admin.'}
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="grid grid-cols-4 gap-3 mt-10 mb-16"
        >
          {highlights.map((h) => (
            <div key={h.num} className="rounded-[16px] border border-[#E8DDD0]/10 p-4 sm:p-5 text-center">
              <span className="block font-black text-2xl sm:text-4xl" style={{ color: '#E8DDD0' }}>{h.num}</span>
              <span className="block text-[10px] uppercase tracking-widest mt-1" style={{ color: '#E8DDD0', opacity: 0.55 }}>{h.label[lang]}</span>
            </div>
          ))}
        </motion.div>

        {/* Screenshot */}
        <motion.a
          href="https://www.elite-vask.dk/"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="block overflow-hidden rounded-[24px] border border-[#E8DDD0]/15 group mb-16"
          style={{ aspectRatio: '16/7' }}
        >
          <div className="relative w-full h-full">
            <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
              <BrowserShot src="/projects/elite-vask.webp" url="elite-vask.dk" alt={lang === 'da' ? 'Forsiden på Elite Vask' : 'Front page of Elite Vask'} className="w-full h-full" />
            </div>
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/25 transition-all duration-300 flex items-center justify-center">
              <span className="text-white font-medium uppercase tracking-widest border border-white/60 rounded-full px-6 py-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {lang === 'da' ? 'Besøg site →' : 'Visit Site →'}
              </span>
            </div>
          </div>
        </motion.a>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="rounded-[20px] border border-[#E8DDD0]/10 p-6"
            >
              <h2 className="font-bold uppercase tracking-widest text-xs mb-5" style={{ color: '#E8DDD0', opacity: 0.6 }}>
                {f.title[lang]}
              </h2>
              <ul className="space-y-3">
                {f.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-[#E8DDD0]/65 text-sm leading-relaxed">
                    <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#E8DDD0', opacity: 0.4 }} />
                    {item[lang]}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Packages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="rounded-[20px] border border-[#E8DDD0]/10 p-6 mb-5"
        >
          <h2 className="font-bold uppercase tracking-widest text-xs mb-6" style={{ color: '#E8DDD0', opacity: 0.6 }}>
            {lang === 'da' ? 'Servicepakker' : 'Service Packages'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {packages.map((pkg, i) => (
              <div key={i} className="flex gap-3 p-4 rounded-[14px]" style={{ background: 'rgba(232,224,213,0.03)', border: '1px solid rgba(232,224,213,0.06)' }}>
                <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: '#E8DDD0', opacity: 0.3 }} />
                <div>
                  <p className="font-semibold text-sm uppercase tracking-wider mb-1" style={{ color: '#E8DDD0', opacity: 0.8 }}>{pkg.name[lang]}</p>
                  <p className="text-xs leading-relaxed" style={{ color: '#E8DDD0', opacity: 0.6 }}>{pkg.desc[lang]}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tech stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="rounded-[20px] border border-[#E8DDD0]/10 p-6"
        >
          <h2 className="font-bold uppercase tracking-widest text-xs mb-5" style={{ color: '#E8DDD0', opacity: 0.6 }}>
            {lang === 'da' ? 'Teknologier' : 'Technologies'}
          </h2>
          <div className="flex flex-wrap gap-2">
            {stack.map(tag => (
              <span key={tag} className="text-xs uppercase tracking-wider px-3 py-1.5 rounded-full border" style={{ color: '#E8DDD0', borderColor: 'rgba(232,224,213,0.15)', opacity: 0.7 }}>
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  )
}
