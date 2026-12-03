import { useEffect, useRef, useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  Navigate,
  useLocation,
  useSearchParams,
} from 'react-router-dom'
import {
  motion,
  MotionConfig,
  AnimatePresence,
  animate,
  useInView,
  useReducedMotion,
} from 'framer-motion'
import {
  Menu,
  X,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  Download,
  Check,
  Plus,
  Minus,
  Navigation,
  MessageCircle,
  Factory,
  Landmark,
  Building2,
  Home as HomeIcon,
} from 'lucide-react'
import Illustration from './components/Illustrations'
import {
  company,
  socials,
  stats,
  navLinks,
  generatorBrands,
  elevatorParts,
  electricalItems,
  quoteOptions,
  services,
  whyUs,
  sectors,
  clients,
  caseStudies,
  faqs,
  values,
  management,
} from './data/company'

/* ================= helpers ================= */

function usePageTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} | RANPOWER`
      : 'RANPOWER | Diesel generators, elevators and electrical equipment, Dhaka'
  }, [title])
}

// Scrolls to the top on every page change, or to #section if the link has one
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

// Fades a block in when it scrolls into view
function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

// Number that counts up when it scrolls into view
function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, to, {
      duration: 1.8,
      ease: 'easeOut',
      onUpdate: (v) => setVal(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduce, to])

  const shown = reduce ? to : val
  return (
    <span ref={ref}>
      {shown.toLocaleString('en-US')}
      {suffix}
    </span>
  )
}

function Logo({ light = false }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <span className={light ? 'logo-fallback logo-fallback-light' : 'logo-fallback'}>
        {company.brandName}
      </span>
    )
  }
  return (
    <span className={light ? 'logo-tile' : 'logo-plain'}>
      <img
        src={company.logo}
        alt={`${company.legalName} logo`}
        onError={() => setFailed(true)}
      />
    </span>
  )
}

// Shows a photo; if it cannot load, shows the matching illustration instead
function PhotoOrArt({ src, alt, art }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <div className="photo-art">
        <Illustration name={art} />
      </div>
    )
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
}

// Client logo; if it cannot load, the client's name is shown
function ClientLogo({ client }) {
  const [failed, setFailed] = useState(false)
  if (!client.logo || failed) {
    return <span className="client-name">{client.name}</span>
  }
  return (
    <img
      src={client.logo}
      alt={client.name}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

// Client card: logo with the name underneath (name only if the logo cannot load)
function ClientCard({ client }) {
  const [failed, setFailed] = useState(false)
  const hasLogo = client.logo && !failed
  return (
    <div className="client-card">
      <div className="client-logo">
        {hasLogo ? (
          <img
            src={client.logo}
            alt={client.name}
            loading="lazy"
            onError={() => setFailed(true)}
          />
        ) : (
          <span className="client-name">{client.name}</span>
        )}
      </div>
      {hasLogo && <p>{client.name}</p>}
    </div>
  )
}

/* ================= social icons ================= */

function SocialIcon({ id }) {
  if (id === 'whatsapp') return <MessageCircle size={20} />
  const common = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true }
  if (id === 'facebook') {
    return (
      <svg {...common}>
        <path d="M13.5 21v-7.5h2.6l.5-3.1h-3.1V8.5c0-.9.4-1.6 1.7-1.6h1.5V4.2c-.3 0-1.2-.2-2.3-.2-2.4 0-4 1.5-4 4.1v2.3H7.8v3.1h2.6V21h3.1z" />
      </svg>
    )
  }
  if (id === 'linkedin') {
    return (
      <svg {...common}>
        <circle cx="6.6" cy="6.6" r="1.9" />
        <rect x="4.9" y="9.3" width="3.4" height="9.8" rx="0.4" />
        <path d="M10.2 9.3h3.2v1.4c.5-.9 1.6-1.7 3.2-1.7 3 0 3.7 1.9 3.7 4.5v5.6h-3.4v-5c0-1.2-.1-2.4-1.6-2.4s-1.8 1.1-1.8 2.3v5.1h-3.3V9.3z" />
      </svg>
    )
  }
  if (id === 'youtube') {
    return (
      <svg {...common}>
        <path d="M21 8.2c-.2-.9-.9-1.5-1.8-1.7C17.7 6.2 12 6.2 12 6.2s-5.7 0-7.2.3c-.9.2-1.6.8-1.8 1.7C2.7 9.6 2.7 12 2.7 12s0 2.4.3 3.8c.2.9.9 1.5 1.8 1.7 1.5.3 7.2.3 7.2.3s5.7 0 7.2-.3c.9-.2 1.6-.8 1.8-1.7.3-1.4.3-3.8.3-3.8s0-2.4-.3-3.8zM10.2 14.7V9.3l4.6 2.7-4.6 2.7z" />
      </svg>
    )
  }
  return null
}

// Shows only the social links that have a real URL in company.js
function SocialLinks() {
  const active = socials.filter((s) => s.url)
  return (
    <ul className="social">
      <li>
        <a href={`mailto:${company.email}`} aria-label="Email RANPOWER" title="Email">
          <Mail size={20} />
        </a>
      </li>
      <li>
        <a href={`tel:${company.phones[0].tel}`} aria-label="Call RANPOWER" title="Call">
          <Phone size={20} />
        </a>
      </li>
      {active.map((s) => (
        <li key={s.id}>
          <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`RANPOWER on ${s.label}`} title={s.label}>
            <SocialIcon id={s.id} />
          </a>
        </li>
      ))}
    </ul>
  )
}

/* ================= header and footer ================= */

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav-row">
        <Link to="/" className="brand" aria-label="RANPOWER home">
          <Logo />
        </Link>

        <nav
          className={`nav ${open ? 'is-open' : ''}`}
          aria-label="Main"
          onClick={() => setOpen(false)}
        >
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/quote" className="btn btn-primary nav-cta">
            Request a quote
          </Link>
        </nav>

        <button
          className="nav-toggle"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo light />
          <p className="footer-about">
            Sales and service of diesel generators, elevators and electrical
            equipment in Bangladesh.
          </p>
          <SocialLinks />
        </div>

        <div>
          <h3>Products</h3>
          <ul>
            <li><Link to="/products#generators">Diesel generators</Link></li>
            <li><Link to="/products#spare-parts">Generator spare parts</Link></li>
            <li><Link to="/products#elevators">Elevators and parts</Link></li>
            <li><Link to="/products#electrical">Electrical equipment</Link></li>
          </ul>
        </div>

        <div>
          <h3>Company</h3>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/clients">Clients</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/quote">Request a quote</Link></li>
          </ul>
        </div>

        <div>
          <h3>Get in touch</h3>
          <ul className="footer-contact">
            <li>
              <Mail size={16} />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            {company.phones.map((p) => (
              <li key={p.tel}>
                <Phone size={16} />
                <a href={`tel:${p.tel}`}>{p.display}</a>
              </li>
            ))}
            <li>
              <MapPin size={16} />
              <a href={company.mapLink} target="_blank" rel="noopener noreferrer">
                {company.offices[1].lines.join(', ')}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container">
        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {company.brandName}. All rights reserved.
          </span>
          <button
            className="to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to top <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}

/* ================= shared pieces ================= */

function PageHeader({ title, intro }) {
  return (
    <section className="page-header">
      <div className="container">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          {title}
        </motion.h1>
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          >
            {intro}
          </motion.p>
        )}
      </div>
    </section>
  )
}

function SectionHead({ title, text, link, to }) {
  return (
    <Reveal className="section-head">
      <div>
        <h2>{title}</h2>
        {text && <p className="section-text">{text}</p>}
      </div>
      {link && (
        <Link to={to} className="text-link">
          {link} <ArrowRight size={16} />
        </Link>
      )}
    </Reveal>
  )
}

function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <Reveal>
          <h2>Need power, a lift or electrical equipment? Tell us what you need.</h2>
          <p>We will reply with a quote. You can also call us directly.</p>
        </Reveal>
        <Reveal delay={0.1} className="cta-actions">
          <Link to="/quote" className="btn btn-light">
            Request a quote <ArrowRight size={18} />
          </Link>
          <a href={`tel:${company.phones[0].tel}`} className="btn btn-outline-light">
            <Phone size={18} /> {company.phones[0].display}
          </a>
        </Reveal>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section section-tint">
      <div className="container faq-wrap">
        <SectionHead title="Common questions" text="Quick answers before you get in touch." />
        <div className="faq">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  className="faq-q"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span>{f.q}</span>
                  {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="faq-a"
                    >
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// One form for both the Contact page and the Quote page.
// It opens the visitor's email app with the message filled in.
function InquiryForm({ variant }) {
  const [params] = useSearchParams()
  const wanted = params.get('product') || ''
  const isQuote = variant === 'quote'

  function handleSubmit(e) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    const subject = isQuote
      ? `Quote request: ${d.product || 'General'}`
      : `Website message from ${d.name}`
    const lines = [
      `Name: ${d.name}`,
      d.company ? `Company: ${d.company}` : null,
      `Email: ${d.email}`,
      d.phone ? `Phone: ${d.phone}` : null,
      d.product ? `Interested in: ${d.product}` : null,
      d.details ? `Details (capacity, quantity, site): ${d.details}` : null,
      '',
      d.message,
    ].filter((l) => l !== null)
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(lines.join('\n'))}`
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Your name
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Email
          <input name="email" type="email" required autoComplete="email" />
        </label>
        {isQuote && (
          <label>
            Company
            <input name="company" autoComplete="organization" />
          </label>
        )}
      </div>
      {isQuote && (
        <>
          <label>
            What do you need?
            <select name="product" defaultValue={quoteOptions.includes(wanted) ? wanted : ''}>
              <option value="">Choose one</option>
              {quoteOptions.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </label>
          <label>
            Capacity, quantity or site details
            <input name="details" placeholder="Example: 250 kVA, 1 unit, Gazipur" />
          </label>
        </>
      )}
      <label>
        Message
        <textarea name="message" rows="5" required />
      </label>
      <button type="submit" className="btn btn-primary">
        {isQuote ? 'Send quote request' : 'Send message'} <ArrowRight size={18} />
      </button>
      <p className="form-note">
        This opens your email app with the message ready to send to {company.email}.
      </p>
    </form>
  )
}

/* ================= home page ================= */

const rise = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}
const stagger = { show: { transition: { staggerChildren: 0.12 } } }

function HeroScene() {
  const chips = [
    { text: 'Perkins (UK)', cls: 'chip-a', d: 5 },
    { text: 'Cummins (USA)', cls: 'chip-b', d: 6.5 },
    { text: 'Installation and service', cls: 'chip-c', d: 5.5 },
  ]
  return (
    <motion.div
      className="scene"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
    >
      <div className="scene-ring ring-1" aria-hidden="true" />
      <div className="scene-ring ring-2" aria-hidden="true" />
      <div className="scene-art">
        <Illustration name="generator" />
      </div>
      {chips.map((c) => (
        <motion.span
          key={c.text}
          className={`scene-chip ${c.cls}`}
          animate={{ y: [0, -9, 0] }}
          transition={{ duration: c.d, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Check size={14} /> {c.text}
        </motion.span>
      ))}
    </motion.div>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.h1 variants={rise}>
            Reliable power for industries, banks and buildings.
          </motion.h1>
          <motion.p variants={rise} className="hero-lead">
            RANPOWER supplies, installs and services diesel generators,
            elevators and electrical equipment across Bangladesh.
          </motion.p>
          <motion.div variants={rise} className="hero-actions">
            <Link to="/quote" className="btn btn-primary">
              Request a quote <ArrowRight size={18} />
            </Link>
            <Link to="/products" className="btn btn-ghost">
              Explore products
            </Link>
          </motion.div>
          <motion.ul variants={rise} className="hero-points">
            <li><Check size={18} /> Perkins (UK) and Cummins (USA) generators</li>
            <li><Check size={18} /> Lifts, spare parts and electrical equipment</li>
            <li><Check size={18} /> Installation and after-sales service</li>
          </motion.ul>
        </motion.div>
        <HeroScene />
      </div>
    </section>
  )
}

function ClientMarquee() {
  const doubled = [...clients, ...clients]
  return (
    <section className="trust">
      <div className="container">
        <p className="trust-label">Trusted by organisations across Bangladesh</p>
      </div>
      <div className="marquee">
        <div className="marquee-track">
          {doubled.map((c, i) => (
            <span key={`${c.name}-${i}`} className="marquee-item" aria-hidden={i >= clients.length}>
              <ClientLogo client={c} />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

const bento = [
  { id: 'generators', size: 'wide', art: 'generator', title: 'Diesel generators', text: 'Generator sets with Perkins (UK), Cummins (USA) and other brands, installed and serviced by our team.' },
  { id: 'elevators', size: 'narrow', art: 'elevator', title: 'Elevators and parts', text: 'Lift parts for cabin, guide, door, traction, safety and electric systems.' },
  { id: 'spare-parts', size: 'narrow', art: 'parts', title: 'Generator spare parts', text: 'Spare parts to keep your generator running.' },
  { id: 'electrical', size: 'wide', art: 'switchgear', title: 'Electrical equipment', text: 'AVR and stabilizers, transformers, switchgear, PFI plant, UPS and IPS.' },
]

function Bento() {
  return (
    <div className="bento">
      {bento.map((b, i) => (
        <Reveal key={b.id} delay={i * 0.08} className={`bento-item bento-${b.size}`}>
          <Link to={`/products#${b.id}`} className="bento-card">
            <div className="bento-copy">
              <h3>{b.title}</h3>
              <p>{b.text}</p>
              <span className="text-link">
                View <ArrowRight size={16} />
              </span>
            </div>
            <div className="bento-art">
              <Illustration name={b.art} />
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}

function BrandGrid() {
  return (
    <div className="brand-grid">
      {generatorBrands.map((b, i) => (
        <Reveal key={b.id} delay={i * 0.1}>
          <Link to={`/quote?product=${encodeURIComponent(b.quote)}`} className="brand-card">
            <div className="brand-media">
              <PhotoOrArt src={b.image} alt={b.title} art="generator" />
            </div>
            <div className="brand-body">
              <h3>{b.title}</h3>
              <p>{b.text}</p>
              <span className="text-link">
                Ask for a quote <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}

const sectorIcons = { industries: Factory, banks: Landmark, commercial: Building2, residential: HomeIcon }

function HomePage() {
  usePageTitle('')
  return (
    <>
      <Hero />
      <ClientMarquee />

      <section className="section">
        <div className="container">
          <SectionHead
            title="Everything for reliable power"
            text="Four product areas, one team for supply, installation and service."
            link="All products"
            to="/products"
          />
          <Bento />
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHead
            title="Diesel generators by brand"
            text="Choose a range and ask us for a quote."
          />
          <BrandGrid />
        </div>
      </section>

      <section className="section">
        <div className="container why">
          <Reveal className="why-intro">
            <h2>Why customers choose RANPOWER</h2>
            <p className="section-text">
              We are a sales and service company. Our commitment is the right
              brand, quality, supply on time and strong after-sales service.
            </p>
            <div className="why-stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <strong><CountUp to={s.to} suffix={s.suffix} /></strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <div className="why-grid">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.08} className="why-item">
                <span className="why-check"><Check size={18} /></span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container lift">
          <Reveal className="lift-copy">
            <h2>Elevators and lift parts</h2>
            <p>
              Parts for every main lift system. See the elevator brochure, or
              tell us what part you need.
            </p>
            <ul className="lift-chips">
              {elevatorParts.map((p) => (
                <li key={p.name}>{p.name}</li>
              ))}
            </ul>
            <div className="lift-actions">
              <Link to={`/quote?product=${encodeURIComponent('Elevator parts')}`} className="btn btn-primary-on-dark">
                Ask about lift parts <ArrowRight size={18} />
              </Link>
              <a href={company.elevatorBrochure} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
                Brochure (PDF) <Download size={18} />
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lift-art">
            <Illustration name="elevator" />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            title="Who we power"
            text="Electric power solutions for industries, banks, and commercial and residential buildings."
          />
          <div className="sector-grid">
            {sectors.map((s, i) => {
              const Icon = sectorIcons[s.id]
              return (
                <Reveal key={s.id} delay={i * 0.08} className="sector">
                  <Icon size={30} aria-hidden="true" />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHead
            title="How we work"
            text="From the first call to long-term service."
            link="All services"
            to="/services"
          />
          <ol className="steps">
            {services.slice(0, 3).map((s, i) => (
              <li key={s.id}>
                <Reveal delay={i * 0.12}>
                  <span className="step-no">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

/* ================= about ================= */

function AboutPage() {
  usePageTitle('About')
  const [photoFailed, setPhotoFailed] = useState(false)
  return (
    <>
      <PageHeader
        title="About RANPOWER"
        intro="A sales and service company for generators, elevators and electrical equipment, based in Dhaka."
      />

      <section className="section">
        <div className="container about-grid">
          <Reveal className="prose">
            <h2>Who we are</h2>
            <p>
              RANPOWER (RAN Power Engineering) imports, sells, installs and services
              diesel generator sets, elevators and electrical equipment. We work with
              the right brands and focus on quality, supply on time and strong
              after-sales service.
            </p>
            <p>
              Beyond supply, we help customers with project documentation, liaison
              with government and other organisations, and guidance on local rules
              and regulations.
            </p>
            <div className="about-stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <strong><CountUp to={s.to} suffix={s.suffix} /></strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="about-side">
            {!photoFailed && (
              <img
                className="about-photo"
                src={company.aboutImage}
                alt="RANPOWER"
                loading="lazy"
                onError={() => setPhotoFailed(true)}
              />
            )}
            <div className="detail-card">
              <h3>Company details</h3>
              <dl>
                <div><dt>Company</dt><dd>{company.legalName}</dd></div>
                <div><dt>Business</dt><dd>Import, sales, installation and after-sales service</dd></div>
                <div><dt>Corporate office</dt><dd>{company.offices[0].lines.join(', ')}</dd></div>
                <div><dt>Phone</dt><dd>{company.phones.map((p) => p.display).join(', ')}</dd></div>
                <div><dt>Email</dt><dd>{company.email}</dd></div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container mv">
          <Reveal className="mv-card">
            <h2>Mission</h2>
            <p>
              To deliver high-quality, resource-efficient services that have a
              positive impact on customers and the wider community.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mv-card">
            <h2>Vision</h2>
            <p>
              To support our community by using local talent and resources, keeping
              our sustainability standards up to date, and helping the public and
              the business community understand sustainable living and commerce.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="Our values" />
          <div className="value-grid">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08} className="value">
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHead title="Management team" />
          <div className="people">
            {management.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.08} className="person">
                <span className="avatar" aria-hidden="true">
                  {m.name.split(' ').filter((w) => /^[A-Z]/.test(w)).slice(-2).map((w) => w[0]).join('')}
                </span>
                <h3>{m.name}</h3>
                {m.role && <p className="person-role">{m.role}</p>}
                <p>{m.education}</p>
                <p>{m.experience}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

/* ================= products ================= */

function ProductsPage() {
  usePageTitle('Products')
  const jump = [
    ['generators', 'Diesel generators'],
    ['spare-parts', 'Spare parts'],
    ['elevators', 'Elevators'],
    ['electrical', 'Electrical equipment'],
  ]
  return (
    <>
      <PageHeader
        title="Products"
        intro="Diesel generators, generator spare parts, elevators and electrical equipment."
      />

      <nav className="jump" aria-label="Product sections">
        <div className="container jump-inner">
          {jump.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </div>
      </nav>

      <section className="section anchor" id="generators">
        <div className="container">
          <SectionHead
            title="Diesel generators"
            text="Generator sets in Perkins (UK), Cummins (USA) and other ranges."
          />
          <BrandGrid />
        </div>
      </section>

      <section className="section section-tint anchor" id="spare-parts">
        <div className="container feature">
          <Reveal className="feature-art">
            <Illustration name="parts" />
          </Reveal>
          <Reveal delay={0.1} className="feature-copy">
            <h2>Generator spare parts</h2>
            <p>
              Spare parts for diesel generators. Tell us the generator brand and
              model and we will help you find what you need.
            </p>
            <Link to={`/quote?product=${encodeURIComponent('Generator spare parts')}`} className="btn btn-primary">
              Ask about spare parts <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section anchor" id="elevators">
        <div className="container">
          <div className="feature feature-reverse">
            <Reveal className="feature-art">
              <Illustration name="elevator" />
            </Reveal>
            <Reveal delay={0.1} className="feature-copy">
              <h2>Elevators and parts</h2>
              <p>
                Parts for every main lift system. Download the elevator brochure
                or ask us about a specific part.
              </p>
              <a href={company.elevatorBrochure} className="text-link" target="_blank" rel="noopener noreferrer">
                Elevator brochure (PDF) <Download size={16} />
              </a>
            </Reveal>
          </div>
          <div className="part-grid">
            {elevatorParts.map((p, i) => (
              <Reveal key={p.name} delay={(i % 4) * 0.06}>
                <Link to={`/quote?product=${encodeURIComponent('Elevator parts')}`} className="part">
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  <ArrowUpRight size={18} className="part-arrow" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint anchor" id="electrical">
        <div className="container">
          <SectionHead
            title="Electrical equipment"
            text="Equipment for voltage control, distribution, power factor and backup power."
          />
          <div className="electric-grid">
            {electricalItems.map((it, i) => (
              <Reveal key={it.name} delay={(i % 3) * 0.08}>
                <Link to={`/quote?product=${encodeURIComponent(it.quote)}`} className="electric-card">
                  <div className="electric-art">
                    <Illustration name={it.art} />
                  </div>
                  <h3>{it.name}</h3>
                  <p>{it.text}</p>
                  <span className="text-link">
                    Ask for a quote <ArrowRight size={16} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

/* ================= services ================= */

function ServicesPage() {
  usePageTitle('Services')
  return (
    <>
      <PageHeader
        title="Services"
        intro="From supply to installation and long-term service, we look after the equipment we sell."
      />
      <section className="section">
        <div className="container service-list">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={0.05} className="service">
              <span className="service-no">{i + 1}</span>
              <div>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </div>
              <Link to={`/quote?product=${encodeURIComponent(s.quote)}`} className="text-link">
                Ask about this <ArrowRight size={16} />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <Faq />
      <CtaBand />
    </>
  )
}

/* ================= clients ================= */

function ClientsPage() {
  usePageTitle('Clients')
  return (
    <>
      <PageHeader
        title="Clients"
        intro="Organisations across Bangladesh that rely on RANPOWER for power, lifts and electrical equipment."
      />

      <section className="section">
        <div className="container">
          <SectionHead
            title="Our regular clients"
            text="Our client list keeps growing, and we aim to be a leader in the generator business."
          />
          <div className="client-grid">
            {clients.map((c, i) => (
              <Reveal key={c.name} delay={(i % 3) * 0.08}>
                <ClientCard client={c} />
              </Reveal>
            ))}
          </div>

          <div className="client-stats">
            {stats.map((s) => (
              <div key={s.label}>
                <strong><CountUp to={s.to} suffix={s.suffix} /></strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHead
            title="Who we work with"
            text="Electric power solutions for every kind of site."
          />
          <div className="sector-grid">
            {sectors.map((s, i) => {
              const Icon = sectorIcons[s.id]
              return (
                <Reveal key={s.id} delay={i * 0.08} className="sector sector-white">
                  <Icon size={30} aria-hidden="true" />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {caseStudies.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead title="Selected projects" />
            <div className="case-grid">
              {caseStudies.map((c) => (
                <article key={c.title} className="case">
                  <p className="case-client">{c.client}{c.year ? `, ${c.year}` : ''}</p>
                  <h3>{c.title}</h3>
                  <p>{c.detail}</p>
                  <p className="case-equipment">{c.equipment}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <SectionHead
            title="Why clients stay with us"
            text="The commitment behind every project."
          />
          <div className="why-grid why-grid-wide">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.08} className="why-item">
                <span className="why-check"><Check size={18} /></span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

/* ================= contact and quote ================= */

function ContactPage() {
  usePageTitle('Contact')
  return (
    <>
      <PageHeader title="Contact" intro="Call, email or send us a message. We will get back to you." />
      <section className="section">
        <div className="container contact-grid">
          <Reveal className="contact-info">
            <div>
              <h2>Phone</h2>
              {company.phones.map((p) => (
                <p key={p.tel}><a href={`tel:${p.tel}`}>{p.display}</a></p>
              ))}
            </div>
            <div>
              <h2>Email</h2>
              <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
            </div>
            {company.offices.map((o) => (
              <div key={o.label}>
                <h2>{o.label}</h2>
                {o.lines.map((l) => <p key={l}>{l}</p>)}
              </div>
            ))}
            <a href={company.mapLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark">
              <Navigation size={18} /> Get directions
            </a>
            <div>
              <h2>Follow and connect</h2>
              <SocialLinks />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="form-card">
              <h2>Send a message</h2>
              <InquiryForm variant="contact" />
            </div>
          </Reveal>
        </div>
        <div className="container map-wrap">
          <iframe
            title="RANPOWER location on Google Maps"
            src={company.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
      <Faq />
    </>
  )
}

function QuotePage() {
  usePageTitle('Request a quote')
  return (
    <>
      <PageHeader
        title="Request a quote"
        intro="Tell us what you need. Include capacity, quantity and site if you know them."
      />
      <section className="section">
        <div className="container quote-grid">
          <div className="form-card">
            <InquiryForm variant="quote" />
          </div>
          <aside className="detail-card">
            <h3>Prefer to talk?</h3>
            <dl>
              {company.phones.map((p) => (
                <div key={p.tel}>
                  <dt>Call</dt>
                  <dd><a href={`tel:${p.tel}`}>{p.display}</a></dd>
                </div>
              ))}
              <div>
                <dt>Email</dt>
                <dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </>
  )
}

function NotFoundPage() {
  usePageTitle('Page not found')
  return (
    <>
      <PageHeader title="Page not found" intro="This page does not exist or has moved." />
      <section className="section">
        <div className="container">
          <Link to="/" className="btn btn-primary">Go to the home page</Link>
        </div>
      </section>
    </>
  )
}

/* ================= app ================= */

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollManager />
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/quote" element={<QuotePage />} />
            {/* old addresses from the first version still work */}
            <Route path="/projects" element={<Navigate to="/clients" replace />} />
            <Route path="/brands" element={<Navigate to="/products#generators" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </MotionConfig>
  )
}
