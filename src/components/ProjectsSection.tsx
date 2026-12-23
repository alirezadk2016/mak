import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import FadeIn from './FadeIn'
import Picture from './Picture'
import BrandCover from './BrandCover'
import BrowserShot from './BrowserShot'
import { useLang } from '../contexts/LanguageContext'
import { t } from '../translations'

type Shot = { src: string; url: string; alt: { da: string; en: string } }
type Project = {
  num: string
  category: { da: string; en: string }
  sub: { da: string; en: string } | null
  name: string
  href: string
  accent: string
  fg: string
  img: string | null
  shot?: Shot
}

const projects: Project[] = [
  {
    num: '01',
    category: { da: 'Skole, Aarhus Tech', en: 'School, Aarhus Tech' },
    sub: null,
    name: 'Svendeprøve',
    href: '/projects/svendeproeve',
    accent: '#FF6B00',
    fg: '#FF9248',
    img: '/photo_2026-05-08_09-04-19.jpg',
  },
  {
    num: '02',
    category: { da: 'Personligt projekt', en: 'Personal Project' },
    sub: null,
    name: 'Gaming PC Build',
    href: '/projects/gaming-pc',
    accent: '#7C5CBF',
    fg: '#A58BE0',
    img: '/gaming-pc.jpeg',
  },
  {
    num: '03',
    category: { da: 'Kunde', en: 'Client' },
    sub: { da: 'Webløsning · Booking', en: 'Web solution · Booking' },
    name: 'Elite Vask',
    href: '/projects/elite-vask',
    accent: '#3E9BD6',
    fg: '#6DB8EA',
    img: null,
    shot: { src: '/projects/elite-vask.webp', url: 'elite-vask.dk', alt: { da: 'Forsiden på Elite Vask: mobil bilvask på Sjælland', en: 'Front page of Elite Vask: mobile car wash in Zealand' } },
  },
  {
    num: '04',
    category: { da: 'Kunde · Australien', en: 'Client · Australia' },
    sub: { da: 'Hjemmeside · Admin-panel', en: 'Website · Admin panel' },
    name: 'MAK Painting',
    href: '/projects/mak-painting',
    accent: '#C9A96E',
    fg: '#C9A96E',
    img: null,
    shot: { src: '/projects/mak-painting.webp', url: 'makvandi.info', alt: { da: 'Forsiden på MAK Painting, malere i Melbourne', en: 'Front page of MAK Painting, painters in Melbourne' } },
  },
  {
    num: '05',
    category: { da: 'Eget projekt', en: 'Own project' },
    sub: { da: 'B2B · Tosproget · SEO', en: 'B2B · Bilingual · SEO' },
    name: 'Kestro',
    href: '/projects/kestro',
    accent: '#7C5CBF',
    fg: '#A58BE0',
    img: null,
    shot: { src: '/projects/kestro.webp', url: 'kestro.dk', alt: { da: 'Forsiden på Kestro: refurbished erhvervscomputere', en: 'Front page of Kestro: refurbished business computers' } },
  },
]

/** Internal routes use the router; external addresses open in a new tab. */
function CardLink({ href, children }: { href: string; children: React.ReactNode }) {
  const className = 'block h-full'
  return href.startsWith('http') ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
  ) : (
    <Link to={href} className={className}>{children}</Link>
  )
}

function ProjectCard({ project, index, lang, btnLabel, wide = false }: {
  project: Project
  index: number
  lang: 'da' | 'en'
  btnLabel: string
  wide?: boolean
}) {
  const accent = project.accent

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group h-full"
    >
      <CardLink href={project.href}>
      <motion.div
        whileHover={{ y: -8, boxShadow: `0 24px 48px -20px ${accent}55` }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-[22px] overflow-hidden h-full"
        style={{
          background: 'linear-gradient(160deg, rgba(232,224,213,0.045) 0%, rgba(232,224,213,0.015) 100%)',
          border: '1px solid rgba(232,224,213,0.09)',
        }}
      >
        {/* Accent top line, grows on hover */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px] z-10 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
          style={{ background: `linear-gradient(to right, ${accent}, transparent 80%)` }}
        />

        {/* Cover */}
        <div className="relative overflow-hidden" style={{ aspectRatio: wide && !project.shot ? '24/7' : '16/9' }}>
          <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
            {project.shot ? (
              <BrowserShot src={project.shot.src} alt={project.shot.alt[lang]} url={project.shot.url} className="w-full h-full" />
            ) : project.img ? (
              <Picture
                name={project.img === '/gaming-pc.jpeg' ? 'gaming-pc' : 'server-room'}
                widths={project.img === '/gaming-pc.jpeg' ? [640, 1000, 1600] : [640, 960]}
                fallback={project.img}
                alt={project.name}
                width={project.img === '/gaming-pc.jpeg' ? 1600 : 960}
                height={project.img === '/gaming-pc.jpeg' ? 1200 : 1280}
                sizes="(min-width: 1024px) 560px, (min-width: 640px) 45vw, 92vw"
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <BrandCover
                name={project.name}
                sub={project.sub ? project.sub[lang] : undefined}
                accent={accent}
                className="w-full h-full"
              />
            )}
          </div>
          {project.img && (
            <div className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
              style={{ background: 'linear-gradient(to top, rgba(13,12,10,0.85), transparent)' }} />
          )}
          {!project.shot && (<>{/* Number badge */}
          <span
            className="absolute top-4 left-5 font-black leading-none pointer-events-none"
            style={{ color: '#E8DDD0', opacity: 0.55, fontSize: '44px', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {project.num}
          </span></>)}
        </div>

        {/* Text */}
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between mb-2.5">
            <span style={{ color: project.fg, fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 600 }}>
              {project.category[lang]}
            </span>
            <span
              className="flex items-center gap-1.5 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300"
              style={{ color: '#E8DDD0', fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase' }}
            >
              {btnLabel}
              <ArrowUpRight size={12} strokeWidth={1.8} style={{ color: project.fg }} />
            </span>
          </div>
          <h3 className="font-bold uppercase" style={{ color: '#E8DDD0', fontSize: '17px', letterSpacing: '0.01em' }}>
            {project.name}
          </h3>
        </div>
      </motion.div>
      </CardLink>
    </motion.div>
  )
}

export default function ProjectsSection() {
  const { lang } = useLang()
  const tx = t[lang].projects

  return (
    <section
      id="projects"
      className="px-5 sm:px-8 md:px-10 pt-6 sm:pt-8 md:pt-10 pb-14 sm:pb-20 md:pb-24 relative z-10"
      style={{ background: '#0A0908' }}
    >
      <FadeIn delay={0} y={16}>
        <p className="serif-accent text-center mb-2" style={{ color: '#C9A96E', fontSize: 'clamp(1.05rem, 1.6vw, 1.4rem)', opacity: 0.85 }}>
          {lang === 'da' ? 'ting, jeg har bygget' : 'things I have built'}
        </p>
      </FadeIn>
      <FadeIn delay={0.05} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-5"
          style={{ fontSize: 'clamp(2.6rem, 10vw, 120px)' }}
        >
          {tx.heading}
        </h2>
      </FadeIn>
      <FadeIn delay={0.15} y={20}>
        <p
          className="text-center max-w-xl mx-auto mb-10 sm:mb-12 md:mb-14 font-light leading-relaxed"
          style={{ color: '#E8DDD0', opacity: 0.62, fontSize: 'clamp(0.9rem, 1.4vw, 1.05rem)' }}
        >
          {tx.subheading}
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5 max-w-5xl mx-auto">
        {projects.map((p, i) => (
          <div key={p.num} className={i === projects.length - 1 && projects.length % 2 === 1 ? 'sm:col-span-2 sm:max-w-[calc(50%-0.625rem)] sm:mx-auto w-full' : ''}>
            <ProjectCard project={p} index={i} lang={lang} btnLabel={tx.viewProject} wide={i === projects.length - 1 && projects.length % 2 === 1} />
          </div>
        ))}
      </div>
    </section>
  )
}
