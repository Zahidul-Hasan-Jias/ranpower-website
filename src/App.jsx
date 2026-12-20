import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  Navigate,
  useLocation,
  useNavigate,
  useParams,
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
  Gauge,
  Zap,
  ToggleRight,
  Activity,
  BatteryCharging,
  Battery,
  Settings,
  Image as ImageIcon,
  Search,
} from 'lucide-react'
import {
  company,
  socials,
  stats,
  navLinks,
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
import { generatorRanges, liftCategories } from './data/catalog'
import {
  getNode,
  getProduct,
  countItems,
  quoteOptionFor,
  photoFor,
  badgeFor,
  searchProducts,
} from './data/catalogTools'
import { supabase } from './lib/supabase'

// The staff page is only downloaded when someone opens /admin
const AdminPage = lazy(() => import('./pages/AdminPage'))
const ChatWidget = lazy(() => import('./components/ChatWidget'))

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

// Fades a block in when it scrolls into view (kept small and quick)
function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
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
      duration: 1.6,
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

const quoteLink = (product, item) =>
  `/quote?product=${encodeURIComponent(product)}${item ? `&item=${encodeURIComponent(item)}` : ''}`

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

// Shows a real photo; if it cannot load, a plain placeholder is shown
function PhotoOrArt({ src, alt }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <div className="photo-art" role="img" aria-label={alt}>
        <ImageIcon size={34} />
      </div>
    )
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
}

// Wide photo used as a background; it quietly disappears if it cannot load
function BgPhoto({ src, className }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return null
  return (
    <img
      className={className}
      src={src}
      alt=""
      aria-hidden="true"
      onError={() => setFailed(true)}
    />
  )
}

// Client logo used in the scrolling strip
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

function HeaderSearch() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const results = q.trim().length >= 2 ? searchProducts(q).slice(0, 6) : []

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function go(e) {
    e.preventDefault()
    const v = q.trim()
    if (!v) return
    setOpen(false)
    navigate(`/search?q=${encodeURIComponent(v)}`)
  }

  return (
    <>
      <button
        className="search-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close search' : 'Search products'}
        aria-expanded={open}
      >
        {open ? <X size={22} /> : <Search size={22} />}
      </button>
      {open && (
        <div className="search-panel">
          <div className="container">
            <form className="search-form" onSubmit={go} role="search">
              <Search size={20} aria-hidden="true" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search products: 500 kVA, Perkins, cabin, guide shoes..."
                aria-label="Search products"
              />
              <button type="submit" className="btn btn-primary btn-small">Search</button>
            </form>
            {results.length > 0 && (
              <ul className="search-suggest">
                {results.map(({ item, root }) => (
                  <li key={item.id}>
                    <Link to={`/product/${item.id}`} onClick={() => setOpen(false)}>
                      <span>{item.name}</span>
                      <small>{root.title}</small>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {q.trim().length >= 2 && results.length === 0 && (
              <p className="search-empty">No product matches yet. Press Search to see more options.</p>
            )}
          </div>
        </div>
      )}
    </>
  )
}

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

        <div className="nav-tools">
          <HeaderSearch />
          <button
            className="nav-toggle"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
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

function Breadcrumbs({ trail }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {trail.map((t, i) => (
        <span key={t.label}>
          {t.to ? <Link to={t.to}>{t.label}</Link> : <span aria-current="page">{t.label}</span>}
          {i < trail.length - 1 && <span className="crumb-sep"> / </span>}
        </span>
      ))}
    </nav>
  )
}

function PageHeader({ title, intro, trail }) {
  return (
    <section className="page-header">
      <div className="container">
        {trail && <Breadcrumbs trail={trail} />}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          {title}
        </motion.h1>
        {intro && <p>{intro}</p>}
      </div>
    </section>
  )
}

function SectionHead({ title, text, link, to, light = false }) {
  return (
    <Reveal className={`section-head ${light ? 'section-head-light' : ''}`}>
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
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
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
// It saves the request in the database. If the database is not set up,
// or saving fails, the visitor can send the same message by email.
function InquiryForm({ variant }) {
  const [params] = useSearchParams()
  const wanted = params.get('product') || ''
  const item = params.get('item') || ''
  const isQuote = variant === 'quote'
  const [status, setStatus] = useState('idle') // idle | sending | done | error
  const [mailHref, setMailHref] = useState('')

  function buildMailHref(d) {
    const subject = isQuote
      ? `Quote request: ${d.details && item ? item : d.product || 'General'}`
      : `Website message from ${d.name}`
    const lines = [
      `Name: ${d.name}`,
      d.company ? `Company: ${d.company}` : null,
      `Email: ${d.email}`,
      d.phone ? `Phone: ${d.phone}` : null,
      d.product ? `Interested in: ${d.product}` : null,
      d.details ? `Details: ${d.details}` : null,
      '',
      d.message,
    ].filter((l) => l !== null)
    return `mailto:${company.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(lines.join('\n'))}`
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    const href = buildMailHref(d)
    setMailHref(href)

    // Hidden "website" field: real people leave it empty, spam robots fill it.
    if (d.website) {
      setStatus('done')
      return
    }

    // Database not set up yet: use the old email way
    if (!supabase) {
      window.location.href = href
      return
    }

    setStatus('sending')
    const clean = (v) => (v && String(v).trim() ? String(v).trim() : null)
    const { error } = await supabase.from('inquiries').insert({
      source: isQuote ? 'quote' : 'contact',
      name: String(d.name).trim(),
      email: String(d.email).trim(),
      phone: clean(d.phone),
      company: clean(d.company),
      product: clean(d.product),
      details: clean(d.details),
      message: String(d.message).trim(),
    })
    setStatus(error ? 'error' : 'done')
  }

  if (status === 'done') {
    return (
      <div className="sent" role="status">
        <span className="sent-icon"><Check size={26} /></span>
        <h2>Thank you, your request was received.</h2>
        <p>
          We have saved your details. If it is urgent, call us on{' '}
          <a href={`tel:${company.phones[0].tel}`}>{company.phones[0].display}</a>.
        </p>
        <div className="sent-actions">
          <a href={mailHref} className="text-link">
            Also send a copy by email <ArrowRight size={16} />
          </a>
          <button type="button" className="btn btn-ghost" onClick={() => setStatus('idle')}>
            Send another request
          </button>
        </div>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Your name
          <input name="name" required maxLength={200} autoComplete="name" />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" maxLength={50} autoComplete="tel" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Email
          <input name="email" type="email" required maxLength={320} autoComplete="email" />
        </label>
        {isQuote && (
          <label>
            Company
            <input name="company" maxLength={200} autoComplete="organization" />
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
            Product, capacity, quantity or site details
            <input
              name="details"
              maxLength={500}
              defaultValue={item ? `Product: ${item}` : ''}
              placeholder="Example: 250 kVA, 1 unit, Gazipur"
            />
          </label>
        </>
      )}
      <label>
        Message
        <textarea name="message" rows="5" required maxLength={5000} />
      </label>

      <label className="hp-field" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : isQuote ? 'Send quote request' : 'Send message'}
        {status !== 'sending' && <ArrowRight size={18} />}
      </button>

      {status === 'error' && (
        <p className="form-error" role="alert">
          Sorry, we could not save your request just now.{' '}
          <a href={mailHref}>Send it by email instead</a> or call{' '}
          <a href={`tel:${company.phones[0].tel}`}>{company.phones[0].display}</a>.
        </p>
      )}

      <p className="form-note">
        {supabase
          ? 'Your details are saved securely and used only to reply to your request.'
          : `This opens your email app with the message ready to send to ${company.email}.`}
      </p>
    </form>
  )
}

/* ================= product cards ================= */

function ProductCard({ item }) {
  const badge = badgeFor(item)
  const meta = item.kva ? `${item.type} \u00b7 ${item.engine}` : ''
  return (
    <Link to={`/product/${item.id}`} className="pcard">
      <div className="pcard-media">
        <PhotoOrArt src={photoFor(item)} alt={item.name} />
        {badge && <span className={`pcard-badge ${item.kva ? 'is-kva' : ''}`}>{badge}</span>}
      </div>
      <div className="pcard-body">
        <h3>{item.name}</h3>
        {meta && <p>{meta}</p>}
        <span className="text-link">
          View details <ArrowRight size={16} />
        </span>
      </div>
    </Link>
  )
}

function liftCountLabel(c) {
  const n = countItems(c)
  if (n > 0) return `${n} product${n === 1 ? '' : 's'}`
  if (c.subs && c.subs.length) return `${c.subs.length} part types`
  return 'Ask us for details'
}

function LiftCategoryCards() {
  return (
    <div className="lift-grid">
      {liftCategories.map((c, i) => (
        <Reveal key={c.id} delay={(i % 4) * 0.05}>
          <Link to={`/products/${c.id}`} className="lift-card">
            <div className="lift-card-media">
              <PhotoOrArt src={c.image} alt={c.title} />
            </div>
            <div className="lift-card-body">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <span className="lift-count">{liftCountLabel(c)}</span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}

function RangeCards() {
  return (
    <div className="brand-grid">
      {generatorRanges.map((r, i) => (
        <Reveal key={r.id} delay={i * 0.08}>
          <Link to={`/products/${r.id}`} className="brand-card">
            <div className="brand-media">
              <PhotoOrArt src={r.image} alt={r.title} />
            </div>
            <div className="brand-body">
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <span className="text-link">
                {r.items.length} models <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}

/* ================= home page ================= */

const rise = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}
const stagger = { show: { transition: { staggerChildren: 0.1 } } }

function HeroPhotos() {
  const cabin = getProduct('elevator-cabin-mg-cb-017')
  const cards = [
    { cls: 'hp-a', to: '/products/perkins', img: generatorRanges[0].image, label: 'Diesel generators' },
    { cls: 'hp-b', to: '/products/cabin-design', img: cabin ? photoFor(cabin.item) : '', label: 'Lift cabins' },
  ]
  return (
    <motion.div
      className="hero-photos"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
    >
      {cards.map((c) => (
        <Link key={c.cls} to={c.to} className={`hero-photo ${c.cls}`}>
          <div className="hero-photo-img">
            <PhotoOrArt src={c.img} alt={c.label} />
          </div>
          <span className="hero-photo-label">{c.label}</span>
        </Link>
      ))}
    </motion.div>
  )
}

function Hero() {
  return (
    <section className="hero">
      <BgPhoto src={company.heroImage} className="hero-bg" />
      <div className="hero-shade" aria-hidden="true" />
      <div className="container hero-grid">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.h1 variants={rise}>
            Reliable power for industries, banks and buildings.
          </motion.h1>
          <motion.p variants={rise} className="hero-lead">
            Diesel generators, lifts and electrical equipment, supplied and
            serviced across Bangladesh.
          </motion.p>
          <motion.div variants={rise} className="hero-actions">
            <Link to="/quote" className="btn btn-primary-on-dark">
              Request a quote <ArrowRight size={18} />
            </Link>
            <Link to="/products" className="btn btn-outline-light">
              Explore products
            </Link>
          </motion.div>
        </motion.div>
        <HeroPhotos />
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

function SupplyCards() {
  const lift = getProduct('elevator-cabin-mg-cb-023')
  const big = [
    { to: '/products#generators', img: generatorRanges[1].image, title: 'Diesel generators', text: 'Perkins, Cummins and more.' },
    { to: '/products#elevators', img: lift ? photoFor(lift.item) : '', title: 'Elevators and parts', text: 'Cabins and lift parts.' },
  ]
  const small = [
    { to: '/products#spare-parts', icon: Settings, title: 'Generator spare parts' },
    { to: '/products#electrical', icon: Gauge, title: 'Electrical equipment' },
  ]
  return (
    <div className="supply">
      {big.map((b, i) => (
        <Reveal key={b.title} delay={i * 0.08}>
          <Link to={b.to} className="supply-photo">
            <div className="supply-photo-img">
              <PhotoOrArt src={b.img} alt={b.title} />
            </div>
            <div className="supply-photo-body">
              <div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
              <ArrowRight size={22} aria-hidden="true" />
            </div>
          </Link>
        </Reveal>
      ))}
      {small.map((m, i) => (
        <Reveal key={m.title} delay={0.16 + i * 0.06}>
          <Link to={m.to} className="supply-mini">
            <span className="supply-mini-icon"><m.icon size={24} /></span>
            <h3>{m.title}</h3>
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </Reveal>
      ))}
    </div>
  )
}

const sectorIcons = { industries: Factory, banks: Landmark, commercial: Building2, residential: HomeIcon }
const mosaicIds = ['elevator-cabin-mg-cb-017', 'elevator-cabin-mg-cb-028', 'elevator-cabin-mg-cb-023', 'elevator-cabin-mg-cb-013']

function HomePage() {
  usePageTitle('')
  return (
    <>
      <Hero />
      <ClientMarquee />

      <section className="section section-tint">
        <div className="container">
          <SectionHead title="What we supply" link="All products" to="/products" />
          <SupplyCards />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="Diesel generators" link="All brands" to="/products#generators" />
          <RangeCards />
        </div>
      </section>

      <section className="section section-navy">
        <div className="container lift">
          <Reveal className="lift-copy">
            <h2>Elevator cabins and lift parts</h2>
            <p>Dozens of cabin designs and parts for every main lift system.</p>
            <ul className="lift-chips">
              {liftCategories.map((c) => (
                <li key={c.id}>
                  <Link to={`/products/${c.id}`}>{c.title}</Link>
                </li>
              ))}
            </ul>
            <div className="lift-actions">
              <Link to="/products/cabin-design" className="btn btn-primary-on-dark">
                See cabin designs <ArrowRight size={18} />
              </Link>
              <a href={company.elevatorBrochure} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
                Brochure (PDF) <Download size={18} />
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="mosaic">
            {mosaicIds.map((id) => {
              const p = getProduct(id)
              return (
                <Link key={id} to={`/product/${id}`} className="mosaic-item">
                  <PhotoOrArt src={p ? photoFor(p.item) : ''} alt={p ? p.item.name : 'Lift cabin'} />
                </Link>
              )
            })}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container why">
          <Reveal className="why-intro">
            <h2>Why customers choose RANPOWER</h2>
          </Reveal>
          <div className="why-grid">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.06} className="why-item">
                <span className="why-check"><Check size={18} /></span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="banner">
        <BgPhoto src={company.bannerImage} className="banner-bg" />
        <div className="banner-shade" aria-hidden="true" />
        <div className="container banner-inner">
          <Reveal>
            <h2>A growing record of finished projects.</h2>
          </Reveal>
          <Reveal delay={0.1} className="banner-stats">
            {stats.map((s) => (
              <div key={s.label}>
                <strong><CountUp to={s.to} suffix={s.suffix} /></strong>
                <span>{s.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="Who we power" />
          <div className="sector-grid">
            {sectors.map((s, i) => {
              const Icon = sectorIcons[s.id]
              return (
                <Reveal key={s.id} delay={i * 0.06} className="sector">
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
          <SectionHead title="How we work" link="All services" to="/services" />
          <ol className="steps">
            {services.slice(0, 3).map((s, i) => (
              <li key={s.id}>
                <Reveal delay={i * 0.1}>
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
              <Reveal key={v.title} delay={i * 0.06} className="value">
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
              <Reveal key={m.name} delay={i * 0.06} className="person">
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

/* ================= products overview ================= */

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

      <section className="search-band">
        <div className="container">
          <PageSearch />
        </div>
      </section>

      <nav className="jump" aria-label="Product sections">
        <div className="container jump-inner">
          {jump.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </div>
      </nav>

      <section className="section anchor" id="generators">
        <div className="container">
          <SectionHead title="Diesel generators" />
          <RangeCards />
        </div>
      </section>

      <section className="section section-tint anchor" id="spare-parts">
        <div className="container split">
          <Reveal>
            <h2>Generator spare parts</h2>
            <p className="lead">
              Tell us your generator brand and model and we will help you find the part.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to={quoteLink('Generator spare parts')} className="btn btn-primary">
              Ask about spare parts <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section anchor" id="elevators">
        <div className="container">
          <SectionHead title="Elevators and parts" />
          <LiftCategoryCards />
          <p className="brochure-link">
            <a href={company.elevatorBrochure} className="text-link" target="_blank" rel="noopener noreferrer">
              Download the elevator brochure (PDF) <Download size={16} />
            </a>
          </p>
        </div>
      </section>

      <section className="section section-tint anchor" id="electrical">
        <div className="container">
          <SectionHead title="Electrical equipment" />
          <div className="electric-grid">
            {electricalItems.map((it, i) => (
              <Reveal key={it.name} delay={(i % 3) * 0.06}>
                <Link to={quoteLink(it.quote, it.name)} className="electric-card">
                  <span className="electric-icon">
                    {(() => {
                      const Icon = electricIcons[it.art] || Gauge
                      return <Icon size={28} />
                    })()}
                  </span>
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

/* ================= category pages and product details ================= */

const PAGE_SIZE = 24

const electricIcons = {
  stabilizer: Gauge,
  transformer: Zap,
  switchgear: ToggleRight,
  capacitor: Activity,
  ups: BatteryCharging,
  ips: Battery,
}

function CategoryView({ entry }) {
  const { kind, node, parent, root } = entry
  const [visible, setVisible] = useState(PAGE_SIZE)
  usePageTitle(node.title)

  const items = node.items || []
  const subs = node.subs || []
  const quote = quoteOptionFor(root)
  const trail = [{ label: 'Products', to: '/products' }]
  if (parent) trail.push({ label: parent.title, to: `/products/${parent.id}` })
  trail.push({ label: node.title })

  const intro =
    node.text ||
    (parent ? `${node.title}, part of the ${parent.title.toLowerCase()} range.` : '')

  return (
    <>
      <PageHeader title={node.title} intro={intro} trail={trail} />

      <section className="section">
        <div className="container">
          {node.brand && (
            <p className="brand-note">
              <Check size={16} /> Brand line: {node.brand}
            </p>
          )}

          {subs.length > 0 && (
            <>
              <h2 className="list-title">Types of {node.title.toLowerCase()} parts</h2>
              <div className="sub-grid">
                {subs.map((s, i) => (
                  <Reveal key={s.id} delay={(i % 4) * 0.05}>
                    <Link to={`/products/${s.id}`} className="lift-card">
                      <div className="lift-card-media">
                        <PhotoOrArt src={s.image} alt={s.title} />
                      </div>
                      <div className="lift-card-body">
                        <h3>{s.title}</h3>
                        <span className="lift-count">
                          {s.items.length > 0
                            ? `${s.items.length} product${s.items.length === 1 ? '' : 's'}`
                            : 'Ask us for details'}
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </>
          )}

          {items.length > 0 && (
            <>
              <h2 className="list-title">
                {kind === 'range' ? 'All models' : 'Products'}
                <span className="list-count">{items.length}</span>
              </h2>
              <div className="pgrid">
                {items.slice(0, visible).map((it) => (
                  <ProductCard key={it.id} item={it} />
                ))}
              </div>
              {visible < items.length && (
                <div className="more">
                  <button className="btn btn-ghost" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                    Show more ({items.length - visible} left)
                  </button>
                </div>
              )}
            </>
          )}

          {items.length === 0 && subs.length === 0 && (
            <div className="empty-note">
              <div className="empty-photo">
                <PhotoOrArt src={node.image} alt={node.title} />
              </div>
              <div>
                <h2>{node.title}</h2>
                <p>
                  Models and photos for this part are available on request. Tell
                  us what you need and we will send the details.
                </p>
                <Link to={quoteLink(quote, node.title)} className="btn btn-primary">
                  Ask about {node.title.toLowerCase()} <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          )}

          {items.length === 0 && subs.length > 0 && (
            <p className="subs-note">
              Need a specific part? <Link to={quoteLink(quote, node.title)} className="text-link">Request a quote <ArrowRight size={16} /></Link>
            </p>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  )
}

function CategoryPage() {
  const { id } = useParams()
  const entry = getNode(id)
  if (!entry) return <NotFoundPage />
  return <CategoryView key={id} entry={entry} />
}

function describeProduct(item, parent, root) {
  if (item.kva) {
    return `${item.name} is a ${item.kva.toLocaleString('en-US')} kVA ${item.type.toLowerCase()} diesel generator set powered by a ${item.engine} diesel engine.`
  }
  if (generatorRanges.includes(root)) {
    return `${item.name} belongs to our generator range ${root.title.toLowerCase()}.`
  }
  const where = parent && parent !== root ? `${parent.title.toLowerCase()} (${root.title.toLowerCase()})` : root.title.toLowerCase()
  return `${item.name} is part of our ${where} range.`
}

function ProductView({ entry }) {
  const { item, parent, root } = entry
  usePageTitle(item.name)
  const isGen = generatorRanges.includes(root)
  const quote = quoteOptionFor(root)

  const trail = [{ label: 'Products', to: '/products' }, { label: root.title, to: `/products/${root.id}` }]
  if (parent && parent !== root) trail.push({ label: parent.title, to: `/products/${parent.id}` })
  trail.push({ label: item.name })

  const facts = [['Group', root.title]]
  if (parent && parent !== root) facts.push(['Part type', parent.title])
  if (item.kva) facts.push(['Output', `${item.kva.toLocaleString('en-US')} kVA`])
  if (item.type) facts.push(['Type', item.type])
  if (item.engine) facts.push(['Engine', item.engine])
  const brand = (parent && parent.brand) || root.brand
  if (brand) facts.push(['Brand line', brand])

  const siblings = (parent ? parent.items : root.items).filter((x) => x.id !== item.id).slice(0, 4)

  return (
    <>
      <section className="page-header page-header-compact">
        <div className="container">
          <Breadcrumbs trail={trail} />
        </div>
      </section>

      <section className="section product-section">
        <div className="container product-grid">
          <motion.div
            className="product-photo"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <PhotoOrArt src={photoFor(item)} alt={item.name} />
          </motion.div>

          <div className="product-info">
            <p className="product-tag">{parent && parent !== root ? parent.title : root.title}</p>
            <h1>{item.name}</h1>
            <p className="product-desc">{describeProduct(item, parent, root)}</p>

            <dl className="facts">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>

            <p className="product-note">
              Full technical specifications and drawings are available on request.
              Tell us your requirements and we will send the details.
            </p>

            <div className="product-actions">
              <Link to={quoteLink(quote, item.name)} className="btn btn-primary">
                Request a quote <ArrowRight size={18} />
              </Link>
              <a href={`tel:${company.phones[0].tel}`} className="btn btn-ghost">
                <Phone size={18} /> {company.phones[0].display}
              </a>
            </div>
          </div>
        </div>
      </section>

      {siblings.length > 0 && (
        <section className="section section-tint">
          <div className="container">
            <SectionHead
              title={isGen ? 'More models in this range' : `More from ${(parent || root).title.toLowerCase()}`}
              link="See all"
              to={`/products/${parent ? parent.id : root.id}`}
            />
            <div className="pgrid">
              {siblings.map((it) => (
                <ProductCard key={it.id} item={it} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  )
}

function ProductPage() {
  const { id } = useParams()
  const entry = getProduct(id)
  if (!entry) return <NotFoundPage />
  return <ProductView key={id} entry={entry} />
}

/* ================= search ================= */

function PageSearch() {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  function go(e) {
    e.preventDefault()
    const v = q.trim()
    if (v) navigate(`/search?q=${encodeURIComponent(v)}`)
  }
  return (
    <form className="page-search" onSubmit={go} role="search">
      <Search size={20} aria-hidden="true" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search all products by name, model or kVA"
        aria-label="Search products"
      />
      <button type="submit" className="btn btn-primary">Search</button>
    </form>
  )
}

const popularSearches = ['500 kVA', 'Perkins', 'Cummins', 'Cabin', 'Guide shoes', 'Traction machine', 'Safety gear']

function SearchPage() {
  usePageTitle('Search')
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const [ui, setUi] = useState({ q: '', group: 'all', visible: PAGE_SIZE })
  // when the words change, start again from "All" and the first page
  const cur = ui.q === q ? ui : { q, group: 'all', visible: PAGE_SIZE }

  const results = searchProducts(q)
  const groups = []
  results.forEach(({ root }) => {
    const g = groups.find((x) => x.id === root.id)
    if (g) g.count += 1
    else groups.push({ id: root.id, title: root.title, count: 1 })
  })
  const shown = cur.group === 'all' ? results : results.filter((r) => r.root.id === cur.group)
  const setQuery = (value) => setParams(value ? { q: value } : {}, { replace: true })

  return (
    <>
      <PageHeader title="Search products" intro="Type a model, a power rating or a product name." />
      <section className="section">
        <div className="container">
          <form className="page-search" onSubmit={(e) => e.preventDefault()} role="search">
            <Search size={20} aria-hidden="true" />
            <input
              value={q}
              autoFocus
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Example: 500 kVA, Perkins, cabin, guide shoes"
              aria-label="Search products"
            />
          </form>

          {!q.trim() && (
            <div className="search-hints">
              <p>Popular searches</p>
              <div className="chip-row">
                {popularSearches.map((w) => (
                  <button key={w} type="button" className="chip" onClick={() => setQuery(w)}>
                    {w}
                  </button>
                ))}
              </div>
            </div>
          )}

          {q.trim() && results.length === 0 && (
            <div className="empty-note search-none">
              <div>
                <h2>No products match “{q}”</h2>
                <p>
                  Try fewer words or a different spelling. If you cannot find it,
                  ask us. We may be able to supply it.
                </p>
                <Link to={quoteLink('Other', q)} className="btn btn-primary">
                  Ask about “{q}” <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          )}

          {results.length > 0 && (
            <>
              <p className="search-count">
                {shown.length} result{shown.length === 1 ? '' : 's'} for “{q}”
              </p>
              <div className="chip-row">
                <button
                  type="button"
                  className={`chip ${cur.group === 'all' ? 'is-active' : ''}`}
                  onClick={() => setUi({ ...cur, group: 'all', visible: PAGE_SIZE })}
                >
                  All ({results.length})
                </button>
                {groups.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    className={`chip ${cur.group === g.id ? 'is-active' : ''}`}
                    onClick={() => setUi({ ...cur, group: g.id, visible: PAGE_SIZE })}
                  >
                    {g.title} ({g.count})
                  </button>
                ))}
              </div>
              <div className="pgrid">
                {shown.slice(0, cur.visible).map(({ item }) => (
                  <ProductCard key={item.id} item={item} />
                ))}
              </div>
              {cur.visible < shown.length && (
                <div className="more">
                  <button
                    className="btn btn-ghost"
                    onClick={() => setUi({ ...cur, visible: cur.visible + PAGE_SIZE })}
                  >
                    Show more ({shown.length - cur.visible} left)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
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
            <Reveal key={s.id} delay={0.04} className="service">
              <span className="service-no">{i + 1}</span>
              <div>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </div>
              <Link to={quoteLink(s.quote)} className="text-link">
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
              <Reveal key={c.name} delay={(i % 3) * 0.06}>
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
                <Reveal key={s.id} delay={i * 0.06} className="sector sector-white">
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
              <Reveal key={w.title} delay={i * 0.06} className="why-item">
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
          <Link to="/products" className="btn btn-primary">
            Browse products <ArrowUpRight size={18} />
          </Link>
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
            <Route path="/products/:id" element={<CategoryPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/quote" element={<QuotePage />} />
            <Route
              path="/admin"
              element={
                <Suspense fallback={<div className="container section">Loading...</div>}>
                  <AdminPage />
                </Suspense>
              }
            />
            {/* old addresses from the first version still work */}
            <Route path="/projects" element={<Navigate to="/clients" replace />} />
            <Route path="/brands" element={<Navigate to="/products#generators" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <Suspense fallback={null}>
          <ChatWidget />
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  )
}
