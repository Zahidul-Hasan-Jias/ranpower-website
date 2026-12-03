import { useEffect, useState } from 'react'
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
import { motion, MotionConfig } from 'framer-motion'
import {
  Menu,
  X,
  ArrowRight,
  ArrowUp,
  Phone,
  Mail,
  MapPin,
  Zap,
  Settings,
  Wrench,
  Building2,
  Truck,
  FileText,
  Package,
  Gauge,
  Download,
  ClipboardList,
} from 'lucide-react'
import {
  company,
  stats,
  navLinks,
  generatorBrands,
  elevatorParts,
  electricalItems,
  quoteOptions,
  services,
  clients,
  values,
  management,
} from './data/company'

/* ---------- small helpers ---------- */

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

// Picture that quietly disappears if the image cannot load
function SafeImage({ src, alt }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return null
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
}

/* ---------- header and footer ---------- */

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="utility">
        <div className="container utility-inner">
          <span>Sales and service, Dhaka</span>
          <span className="utility-links">
            <a href={`tel:${company.phones[0].tel}`}>{company.phones[0].display}</a>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </span>
        </div>
      </div>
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
          <Link to="/quote" className="btn btn-accent nav-cta">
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
          </ul>
        </div>

        <div>
          <h3>Contact</h3>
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
              <span>
                {company.offices[1].lines.join(', ')}
              </span>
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

/* ---------- shared page pieces ---------- */

function PageHeader({ title, intro }) {
  return (
    <section className="page-header">
      <div className="container">
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
      </div>
    </section>
  )
}

function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <h2>Tell us what you need and we will reply with a quote.</h2>
        <div className="cta-actions">
          <Link to="/quote" className="btn btn-light">
            Request a quote <ArrowRight size={18} />
          </Link>
          <a href={`tel:${company.phones[0].tel}`} className="btn btn-outline-light">
            <Phone size={18} /> {company.phones[0].display}
          </a>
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
      <button type="submit" className="btn btn-accent">
        {isQuote ? 'Send quote request' : 'Send message'} <ArrowRight size={18} />
      </button>
      <p className="form-note">
        This opens your email app with the message ready to send to {company.email}.
      </p>
    </form>
  )
}

/* ---------- home page ---------- */

const rise = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}
const stagger = { show: { transition: { staggerChildren: 0.12 } } }

function Hero() {
  const plateRows = [
    ['Generators', 'Diesel generator sets, Perkins (UK), Cummins (USA) and other brands'],
    ['Elevators', 'Lifts, lift parts and accessories'],
    ['Electrical', 'AVR and stabilizers, UPS, IPS, substation equipment'],
    ['Service', 'Import, installation and after-sales service'],
    ['Office', 'Uttara, Dhaka'],
  ]
  return (
    <section className="hero">
      <div className="container hero-grid">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.h1 variants={rise}>
            Generators, lifts and electrical equipment, supplied and serviced across Bangladesh.
          </motion.h1>
          <motion.p variants={rise} className="hero-lead">
            RANPOWER is a sales and service company. We focus on the right brand,
            the right quality, supply on time and strong after-sales service.
          </motion.p>
          <motion.div variants={rise} className="hero-actions">
            <Link to="/quote" className="btn btn-accent">
              Request a quote <ArrowRight size={18} />
            </Link>
            <a href={`tel:${company.phones[0].tel}`} className="btn btn-outline-light">
              <Phone size={18} /> {company.phones[0].display}
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="plate"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: 'easeOut' }}
        >
          <p className="plate-title">{company.legalName}</p>
          <dl>
            {plateRows.map(([k, v]) => (
              <div key={k} className="plate-row">
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  )
}

function StatsBand() {
  return (
    <section className="stats">
      <div className="container stats-grid">
        {stats.map((s) => (
          <div key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

const supplyRows = [
  { id: 'generators', icon: Zap, title: 'Diesel generators', text: 'Generator sets with Perkins (UK), Cummins (USA) and other brands.' },
  { id: 'spare-parts', icon: Settings, title: 'Generator spare parts', text: 'Spare parts to keep your generator running.' },
  { id: 'elevators', icon: Building2, title: 'Elevators and parts', text: 'Cabin, guide, door, traction, safety and electric systems.' },
  { id: 'electrical', icon: Gauge, title: 'Electrical equipment', text: 'AVR and stabilizers, transformers, switchgear, UPS and IPS.' },
]

function HomePage() {
  usePageTitle('')
  return (
    <>
      <Hero />
      <StatsBand />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>What we supply</h2>
            <Link to="/products" className="text-link">
              See all products <ArrowRight size={16} />
            </Link>
          </div>
          <ul className="supply-list">
            {supplyRows.map(({ id, icon: Icon, title, text }) => (
              <li key={id}>
                <Link to={`/products#${id}`} className="supply-row">
                  <Icon size={28} aria-hidden="true" />
                  <span className="supply-title">{title}</span>
                  <span className="supply-text">{text}</span>
                  <ArrowRight size={20} className="supply-arrow" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>Generators by brand</h2>
          </div>
          <div className="brand-grid">
            {generatorBrands.map((b) => (
              <Link key={b.id} to={`/quote?product=${encodeURIComponent(b.quote)}`} className="brand-card">
                <div className="brand-media">
                  <SafeImage src={b.image} alt={b.title} />
                </div>
                <div className="brand-body">
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                  <span className="text-link">Ask for a quote <ArrowRight size={16} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>How we work</h2>
            <Link to="/services" className="text-link">
              All services <ArrowRight size={16} />
            </Link>
          </div>
          <ol className="steps">
            {services.slice(0, 3).map((s, i) => (
              <li key={s.id}>
                <span className="step-no">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>Clients we work with</h2>
            <Link to="/clients" className="text-link">
              View clients <ArrowRight size={16} />
            </Link>
          </div>
          <ul className="client-list">
            {clients.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

/* ---------- about ---------- */

function AboutPage() {
  usePageTitle('About')
  return (
    <>
      <PageHeader
        title="About RANPOWER"
        intro="A sales and service company for generators, elevators and electrical equipment, based in Dhaka."
      />

      <section className="section">
        <div className="container about-grid">
          <div className="prose">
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
            <h2>Mission</h2>
            <p>
              To deliver high-quality, resource-efficient services that have a
              positive impact on customers and the wider community.
            </p>
            <h2>Vision</h2>
            <p>
              To support our community by using local talent and resources, keeping
              our sustainability standards up to date, and helping the public and
              the business community understand sustainable living and commerce.
            </p>
          </div>

          <aside className="plate plate-light">
            <p className="plate-title">Company details</p>
            <dl>
              <div className="plate-row"><dt>Company</dt><dd>{company.legalName}</dd></div>
              <div className="plate-row"><dt>Business</dt><dd>Import, sales, installation and after-sales service</dd></div>
              <div className="plate-row"><dt>Corporate office</dt><dd>{company.offices[0].lines.join(', ')}</dd></div>
              <div className="plate-row"><dt>Phone</dt><dd>{company.phones.map((p) => p.display).join(', ')}</dd></div>
              <div className="plate-row"><dt>Email</dt><dd>{company.email}</dd></div>
              <div className="plate-row"><dt>Website</dt><dd>{company.website}</dd></div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head"><h2>Our values</h2></div>
          <div className="value-grid">
            {values.map((v) => (
              <div key={v.title} className="value">
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head"><h2>Management team</h2></div>
          <div className="people">
            {management.map((m) => (
              <div key={m.name} className="person">
                <h3>{m.name}</h3>
                {m.role && <p className="person-role">{m.role}</p>}
                <p>{m.education}</p>
                <p>{m.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

/* ---------- products ---------- */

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
          <div className="section-head"><h2>Diesel generators</h2></div>
          <div className="brand-grid">
            {generatorBrands.map((b) => (
              <Link key={b.id} to={`/quote?product=${encodeURIComponent(b.quote)}`} className="brand-card">
                <div className="brand-media"><SafeImage src={b.image} alt={b.title} /></div>
                <div className="brand-body">
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                  <span className="text-link">Ask for a quote <ArrowRight size={16} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt anchor" id="spare-parts">
        <div className="container split">
          <div>
            <h2>Generator spare parts</h2>
            <p className="lead">
              Spare parts for diesel generators. Tell us the generator brand and
              model and we will help you find what you need.
            </p>
          </div>
          <Link to={`/quote?product=${encodeURIComponent('Generator spare parts')}`} className="btn btn-accent">
            Ask about spare parts <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="section anchor" id="elevators">
        <div className="container">
          <div className="section-head">
            <h2>Elevators and parts</h2>
            <a href={company.elevatorBrochure} className="text-link" target="_blank" rel="noreferrer">
              Elevator brochure (PDF) <Download size={16} />
            </a>
          </div>
          <ul className="chip-grid">
            {elevatorParts.map((p) => (
              <li key={p}>
                <Link to={`/quote?product=${encodeURIComponent('Elevator parts')}`}>{p}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-alt anchor" id="electrical">
        <div className="container">
          <div className="section-head"><h2>Electrical equipment</h2></div>
          <ul className="supply-list">
            {electricalItems.map((it) => (
              <li key={it.name}>
                <Link to={`/quote?product=${encodeURIComponent(it.quote)}`} className="supply-row supply-row-simple">
                  <span className="supply-title">{it.name}</span>
                  <span className="supply-text">Ask for a quote</span>
                  <ArrowRight size={20} className="supply-arrow" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

/* ---------- services ---------- */

const serviceIcons = { supply: Package, install: Wrench, service: ClipboardList, logistics: Truck }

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
          {services.map((s) => {
            const Icon = serviceIcons[s.id] || FileText
            return (
              <article key={s.id} className="service">
                <Icon size={32} aria-hidden="true" />
                <div>
                  <h2>{s.title}</h2>
                  <p>{s.text}</p>
                </div>
                <Link to={`/quote?product=${encodeURIComponent(s.quote)}`} className="text-link">
                  Ask about this <ArrowRight size={16} />
                </Link>
              </article>
            )
          })}
        </div>
      </section>
      <CtaBand />
    </>
  )
}

/* ---------- clients ---------- */

function ClientsPage() {
  usePageTitle('Clients')
  return (
    <>
      <PageHeader
        title="Clients"
        intro="Organisations that have worked with RANPOWER."
      />
      <section className="section">
        <div className="container">
          <ul className="client-list client-list-large">
            {clients.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <div className="stats-inline">
            {stats.slice(0, 2).map((s) => (
              <div key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

/* ---------- contact and quote ---------- */

function ContactPage() {
  usePageTitle('Contact')
  return (
    <>
      <PageHeader title="Contact" intro="Call, email or send us a message. We will get back to you." />
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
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
          </div>
          <div>
            <h2>Send a message</h2>
            <InquiryForm variant="contact" />
          </div>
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
          <InquiryForm variant="quote" />
          <aside className="plate plate-light">
            <p className="plate-title">Prefer to talk?</p>
            <dl>
              {company.phones.map((p) => (
                <div key={p.tel} className="plate-row">
                  <dt>Call</dt>
                  <dd><a href={`tel:${p.tel}`}>{p.display}</a></dd>
                </div>
              ))}
              <div className="plate-row">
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
          <Link to="/" className="btn btn-accent">Go to the home page</Link>
        </div>
      </section>
    </>
  )
}

/* ---------- app ---------- */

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
