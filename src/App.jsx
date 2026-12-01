import { useState } from 'react'
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Zap,
  Settings,
  Wrench,
  Building2,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react'

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from 'react-router-dom'


const products = [
  {
    title: 'Diesel Generators',
    description: 'Power generation equipment for industrial and commercial requirements.',
    image:
      'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=900',
    icon: Zap,
  },
  {
    title: 'Elevators & Lifts',
    description: 'Elevator solutions for commercial and residential buildings.',
    image:
      'https://images.unsplash.com/photo-1590725121839-892b458a74fe?w=900',
    icon: Building2,
  },
  {
    title: 'UPS & Power Backup',
    description: 'Backup power solutions for dependable electrical supply.',
    image:
      'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=900',
    icon: ShieldCheck,
  },
]

const services = [
  {
    icon: Settings,
    title: 'Installation & Commissioning',
    description: 'Professional equipment installation and commissioning services.',
  },
  {
    icon: Wrench,
    title: 'Maintenance & Repair',
    description: 'Technical maintenance and repair support for equipment.',
  },
  {
    icon: ShieldCheck,
    title: 'Technical Support',
    description: 'Engineering assistance and after-sales technical support.',
  },
]


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    ['Home', '/'],
    ['About Us', '/about'],
    ['Products', '/products'],
    ['Services', '/services'],
    ['Projects', '/projects'],
    ['Brands', '/brands'],
    ['Contact', '/contact'],
  ]

  return (
    <header className="navbar">
      <div className="container nav-content">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-icon">
            <Zap size={25} />
          </span>
          <span>RANPOWER</span>
        </Link>

        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          {links.map(([label, path]) => (
            <Link
              key={label}
              to={path}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}

          <Link
            to="/quote"
            className="nav-quote mobile-quote"
            onClick={() => setMenuOpen(false)}
          >
            Request a Quote <ArrowUpRight size={16} />
          </Link>
        </nav>

        <Link to="/quote" className="nav-quote desktop-quote">
          Request a Quote <ArrowUpRight size={16} />
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}



function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-content">
        <div className="hero-layout">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              ENGINEERING & POWER SOLUTIONS
            </div>

            <h1>
              Powering Industries.
              <br />
              <span>Engineering</span>
              <br />
              Reliability.
            </h1>

            <p>
              Dependable power equipment and engineering solutions
              designed to support businesses, industries and infrastructure.
            </p>

            <div className="hero-actions">
              <a href="#products" className="button button-orange">
                Explore Products <ArrowRight size={18} />
              </a>

              <a href="#about" className="button button-outline">
                Discover RANPOWER
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200"
              alt="Industrial engineering and equipment"
            />
            <div className="hero-image-caption">
              <span className="caption-line" />
              <div>
                <strong>ENGINEERING SOLUTIONS</strong>
                <small>Powering progress with reliability</small>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>ENGINEERED FOR PERFORMANCE</span>
          <span>POWER • TECHNOLOGY • RELIABILITY</span>
        </div>
      </div>
    </section>
  )
}


function Intro() {
  return (
    <section className="intro section-padding" id="about">
      <div className="container intro-grid">
        <div className="intro-visual">
          <img
            src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1000"
            alt="Engineering professionals working with industrial equipment"
          />

          <div className="intro-visual-label">
            <Zap size={24} />
            <div>
              <strong>RANPOWER</strong>
              <span>Engineering & Power Solutions</span>
            </div>
          </div>
        </div>

        <div className="intro-content">
          <div className="section-label">ABOUT RANPOWER</div>

          <h2>
            Engineering solutions
            <br />
            <span>for a powerful future.</span>
          </h2>

          <p>
            RANPOWER is an engineering solutions company serving equipment
            and technical requirements across power and infrastructure
            sectors.
          </p>

          <p>
            Its business areas include diesel generators, elevators,
            UPS and IPS systems, electrical equipment, spare parts,
            installation and maintenance services.
          </p>

          <div className="intro-highlights">
            <div>
              <ShieldCheck size={21} />
              <span>Power Equipment Solutions</span>
            </div>

            <div>
              <Settings size={21} />
              <span>Engineering & Technical Services</span>
            </div>

            <div>
              <Building2 size={21} />
              <span>Commercial & Industrial Applications</span>
            </div>
          </div>

          <a href="#products" className="text-link">
            Explore our solutions <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}


function Products() {
  return (
    <section className="products section-padding" id="products">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="section-label">OUR PRODUCT RANGE</div>
            <h2>Power solutions for every need.</h2>
          </div>
          <a href="#contact" className="text-link">
            Explore all products <ArrowRight size={18} />
          </a>
        </div>

        <div className="product-grid">
          {products.map((product, index) => {
            const Icon = product.icon

            return (
              <article className="product-card" key={product.title}>
                <div className="product-image">
                  <img src={product.image} alt={product.title} />
                  <span className="product-number">
                    0{index + 1}
                  </span>
                </div>

                <div className="product-info">
                  <div className="product-icon"><Icon size={21} /></div>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                  <a href="#contact" aria-label={`Ask about ${product.title}`}>
                    <ArrowUpRight size={20} />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}


function Services() {
  return (
    <section className="services section-padding" id="services">
      <div className="container">
        <div className="services-heading">
          <div>
            <div className="section-label">ENGINEERING & SUPPORT</div>

            <h2>
              Reliable support.
              <br />
              <span>Beyond the equipment.</span>
            </h2>

            <p>
              From installation to ongoing maintenance, RANPOWER
              provides engineering support for your equipment
              and power requirements.
            </p>
          </div>

          <a href="#contact" className="button button-dark">
            Talk to Our Team <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <article className="service-card" key={service.title}>
                <div className="service-card-top">
                  <span className="service-number">
                    0{index + 1}
                  </span>

                  <div className="service-icon-box">
                    <Icon size={25} />
                  </div>
                </div>

                <div className="service-card-content">
                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <a href="#contact">
                    Discuss your requirement
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}



function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    const name = formData.get('name')
    const email = formData.get('email')
    const phone = formData.get('phone')
    const service = formData.get('service')
    const message = formData.get('message')

    const subject = encodeURIComponent(
      `RANPOWER Inquiry - ${service}`
    )

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nRequirement: ${service}\n\nMessage:\n${message}`
    )

    window.location.href =
      `mailto:info@ranpowerbd.com?subject=${subject}&body=${body}`
  }

  return (
    <section className="contact section-padding" id="contact">
      <div className="container">
        <div className="contact-heading">
          <div className="section-label">GET IN TOUCH</div>
          <h2>
            Let's discuss your
            <br />
            <span>engineering requirements.</span>
          </h2>
          <p>
            Tell us about your project or equipment requirements.
            Our team can discuss a suitable solution with you.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-info">
            <span className="contact-info-label">
              CONTACT RANPOWER
            </span>

            <h3>
              We're ready to
              <br />
              hear from you.
            </h3>

            <p>
              Contact us to discuss equipment, engineering
              solutions and service requirements.
            </p>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <div className="contact-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <small>EMAIL</small>
                  <a href="mailto:info@ranpowerbd.com">
                    info@ranpowerbd.com
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <small>PHONE</small>
                  <span>Contact our team</span>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <small>LOCATION</small>
                  <span>Bangladesh</span>
                </div>
              </div>
            </div>

            <div className="contact-info-footer">
              RANPOWER — ENGINEERING & POWER SOLUTIONS
            </div>
          </div>

          <div className="contact-form-wrapper">
            <div className="contact-form-heading">
              <h3>Request a Quote</h3>
              <p>Fill in the details below to send your inquiry.</p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">Full Name *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Email Address *</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-phone">Phone Number *</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-service">Requirement *</label>
                  <select
                    id="contact-service"
                    name="service"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select a requirement
                    </option>
                    <option>Diesel Generators</option>
                    <option>Generator Spare Parts</option>
                    <option>Elevators & Lifts</option>
                    <option>UPS & IPS Systems</option>
                    <option>AVR & Stabilizers</option>
                    <option>Electrical Equipment</option>
                    <option>Installation & Maintenance</option>
                    <option>Other Inquiry</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">
                  Your Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Describe your project or equipment requirements..."
                  required
                />
              </div>

              <button type="submit" className="button button-orange">
                Send Inquiry <ArrowUpRight size={18} />
              </button>

              <p className="form-note">
                * Required fields. Your email application will open
                with your inquiry prepared for sending.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}


function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">

          <div className="footer-about">
            <a href="#home" className="brand footer-brand">
              <span className="brand-icon">
                <Zap size={23} />
              </span>
              <span>RANPOWER</span>
            </a>

            <p>
              Engineering solutions for power generation,
              electrical equipment and technical requirements.
              Engineering reliability. Powering progress.
            </p>
          </div>

          <div className="footer-column">
            <h4>QUICK LINKS</h4>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#products">Products</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-column">
            <h4>OUR PRODUCTS</h4>
            <a href="#products">Diesel Generators</a>
            <a href="#products">Generator Spare Parts</a>
            <a href="#products">Elevators & Lifts</a>
            <a href="#products">UPS & IPS Systems</a>
            <a href="#products">Electrical Equipment</a>
          </div>

          <div className="footer-column footer-contact">
            <h4>GET IN TOUCH</h4>
            <a href="mailto:info@ranpowerbd.com">
              <Mail size={16} />
              info@ranpowerbd.com
            </a>
            <a href="#contact">
              <Phone size={16} />
              Contact our team
            </a>
            <span>
              <MapPin size={16} />
              Bangladesh
            </span>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} RANPOWER. All rights reserved.
          </p>

          <a href="#home">
            Back to top <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </footer>
  )
}


function HomePage() {
  return (
    <main>
      <Hero />
      <Intro />
      <Products />
      <Services />
      <Contact />
    </main>
  )
}


function AboutPage() {
  return (
    <section className="about-page">
      <div className="container about-page-container">

        <div className="about-page-content">
          <div className="section-label">
            <span className="about-label-line"></span>
            ABOUT RANPOWER
          </div>

          <h1>
            Engineering solutions
            <br />
            built around <span>your needs.</span>
          </h1>

          <p className="about-description">
            RANPOWER focuses on power and engineering solutions
            for commercial and industrial requirements.
          </p>

          <p className="about-secondary">
            Explore our product range and engineering services
            to understand how we can support your requirements.
          </p>
        </div>

        <div className="about-page-image">
          <img
            src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1200"
            alt="Industrial engineering equipment"
          />

          <div className="about-image-accent"></div>
        </div>

      </div>
    </section>
  )
}



function ProductsPage() {
  return (
    <main className="products-page">

      <section className="products-page-hero">
        <div className="container">
          <div className="section-label">
            <span className="products-label-line"></span>
            OUR PRODUCTS
          </div>

          <h1>
            Reliable equipment.
            <br />
            <span>Powerful solutions.</span>
          </h1>

          <p>
            Explore our range of power generation, electrical
            and engineering equipment for commercial and
            industrial requirements.
          </p>
        </div>
      </section>

      <section className="products-catalog section-padding">
        <div className="container">

          <div className="products-catalog-heading">
            <div>
              <div className="section-label">PRODUCT CATALOGUE</div>
              <h2>Explore our product range</h2>
            </div>
            <p>
              Find equipment and solutions for your
              engineering requirements.
            </p>
          </div>

          <div className="product-grid">
            {products.map((product, index) => {
              const Icon = product.icon

              return (
                <article className="product-card" key={product.title}>
                  <div className="product-image">
                    <img
                      src={product.image}
                      alt={product.title}
                    />

                    <span className="product-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="product-info">
                    <div className="product-icon">
                      <Icon size={21} />
                    </div>

                    <h3>{product.title}</h3>

                    <p>{product.description}</p>

                    <Link
                      to="/quote"
                      className="product-inquiry-link"
                    >
                      Request an Inquiry
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>

        </div>
      </section>

    </main>
  )
}



function ServicesPage() {
  const serviceItems = [
    {
      number: '01',
      icon: Settings,
      title: 'Installation & Commissioning',
      description:
        'Equipment installation and commissioning support for power and engineering requirements.',
    },
    {
      number: '02',
      icon: Wrench,
      title: 'Maintenance & Repair',
      description:
        'Maintenance and repair support to help keep equipment operating reliably.',
    },
    {
      number: '03',
      icon: ShieldCheck,
      title: 'Technical Support',
      description:
        'Technical assistance for equipment-related questions and engineering requirements.',
    },
  ]

  return (
    <main className="services-page">

      <section className="services-page-hero">
        <div className="container">
          <div className="section-label">
            <span className="services-label-line"></span>
            OUR SERVICES
          </div>

          <h1>
            Engineering support.
            <br />
            <span>Beyond the equipment.</span>
          </h1>

          <p>
            Discover engineering support services designed
            around commercial and industrial equipment needs.
          </p>
        </div>
      </section>

      <section className="services-page-content section-padding">
        <div className="container">

          <div className="services-page-heading">
            <div className="section-label">WHAT WE DO</div>
            <h2>Support throughout the equipment lifecycle.</h2>
            <p>
              Explore our range of engineering support services.
            </p>
          </div>

          <div className="services-page-grid">
            {serviceItems.map((service) => {
              const Icon = service.icon

              return (
                <article className="services-page-card" key={service.number}>
                  <div className="services-card-top">
                    <span>{service.number}</span>
                    <Icon size={32} />
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <Link to="/quote" className="service-inquiry-link">
                    Discuss your requirement
                    <ArrowUpRight size={18} />
                  </Link>
                </article>
              )
            })}
          </div>

        </div>
      </section>

    </main>
  )
}



function ProjectsPage() {
  const projectAreas = [
    {
      number: '01',
      category: 'POWER GENERATION',
      title: 'Diesel Generator Solutions',
      description:
        'Power generation equipment solutions for commercial and industrial requirements.',
      image:
        'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1000',
    },
    {
      number: '02',
      category: 'ELEVATOR SYSTEMS',
      title: 'Elevator & Lift Solutions',
      description:
        'Elevator and lift equipment solutions for different building requirements.',
      image:
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000',
    },
    {
      number: '03',
      category: 'ELECTRICAL SYSTEMS',
      title: 'Electrical & Power Solutions',
      description:
        'Electrical and power equipment solutions for commercial and industrial applications.',
      image:
        'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1000',
    },
  ]

  return (
    <main className="projects-page">

      <section className="projects-page-hero">
        <div className="container">
          <div className="section-label">
            <span className="projects-label-line"></span>
            PROJECTS & SOLUTIONS
          </div>

          <h1>
            Engineering ideas.
            <br />
            <span>Practical solutions.</span>
          </h1>

          <p>
            Explore the engineering and equipment solution
            areas related to RANPOWER's product range and services.
          </p>
        </div>
      </section>

      <section className="projects-showcase section-padding">
        <div className="container">

          <div className="projects-heading">
            <div>
              <div className="section-label">OUR WORK AREAS</div>
              <h2>Areas of engineering solutions</h2>
            </div>

            <p>
              Discover the different areas where power and
              engineering equipment solutions can be applied.
            </p>
          </div>

          <div className="projects-grid">
            {projectAreas.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-card-image">
                  <img src={project.image} alt={project.title} />

                  <span className="project-card-number">
                    {project.number}
                  </span>
                </div>

                <div className="project-card-content">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <Link to="/quote" className="project-link">
                    Discuss a Similar Requirement
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

    </main>
  )
}



function BrandsPage() {
  const brandItems = [
    {
      number: '01',
      icon: Zap,
      title: 'Power Generation',
      description:
        'Generator equipment and power generation solutions.',
    },
    {
      number: '02',
      icon: Building2,
      title: 'Elevator Systems',
      description:
        'Elevator and lift equipment solutions for buildings.',
    },
    {
      number: '03',
      icon: Settings,
      title: 'Power Backup',
      description:
        'UPS, IPS and power backup equipment solutions.',
    },
    {
      number: '04',
      icon: ShieldCheck,
      title: 'Electrical Equipment',
      description:
        'Electrical, substation and power distribution equipment.',
    },
  ]

  return (
    <main className="brands-page">

      <section className="brands-page-hero">
        <div className="container">
          <div className="section-label">
            <span className="brands-label-line"></span>
            BRANDS & SOLUTIONS
          </div>

          <h1>
            Trusted technology.
            <br />
            <span>Reliable solutions.</span>
          </h1>

          <p>
            Explore the equipment categories and technology
            areas connected with RANPOWER's engineering solutions.
          </p>
        </div>
      </section>

      <section className="brands-content section-padding">
        <div className="container">

          <div className="brands-heading">
            <div className="section-label">OUR SOLUTION AREAS</div>
            <h2>Equipment and technology categories</h2>
            <p>
              Discover the different equipment categories
              available across our product range.
            </p>
          </div>

          <div className="brands-grid">
            {brandItems.map((item) => {
              const Icon = item.icon

              return (
                <article className="brand-card" key={item.number}>
                  <div className="brand-card-top">
                    <span>{item.number}</span>
                    <Icon size={34} />
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <Link to="/products" className="brand-card-link">
                    Explore Products
                    <ArrowUpRight size={18} />
                  </Link>
                </article>
              )
            })}
          </div>

        </div>
      </section>

    </main>
  )
}


function ContactPage() {
  const handleSubmit = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    const subject = encodeURIComponent('Contact Inquiry - RANPOWER')
    const body = encodeURIComponent(
      `Name: ${formData.get('name')}
Email: ${formData.get('email')}
Phone: ${formData.get('phone')}
Message: ${formData.get('message')}`
    )

    window.location.href =
      `mailto:info@ranpowerbd.com?subject=${subject}&body=${body}`
  }

  return (
    <main className="contact-page">
      <section className="contact-page-section">
        <div className="container contact-page-grid">

          <div className="contact-page-info">
            <div className="section-label">
              <span className="contact-label-line"></span>
              CONTACT RANPOWER
            </div>

            <h1>
              Let's start a
              <br />
              <span>conversation.</span>
            </h1>

            <p>
              Have a question about our products or services?
              Contact us to discuss your engineering requirements.
            </p>

            <div className="contact-page-details">
              <div className="contact-page-detail">
                <span><Mail size={21} /></span>
                <div>
                  <small>EMAIL US</small>
                  <p>info@ranpowerbd.com</p>
                </div>
              </div>

              <div className="contact-page-detail">
                <span><MapPin size={21} /></span>
                <div>
                  <small>LOCATION</small>
                  <p>Bangladesh</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <h2>Send us a message</h2>
              <p>Fill in the details below to get in touch.</p>
            </div>

            <form onSubmit={handleSubmit} className="contact-page-form">
              <label>Your Name</label>
              <input name="name" placeholder="Enter your name" required />

              <label>Email Address</label>
              <input
                name="email"
                type="email"
                placeholder="Enter your email"
                required
              />

              <label>Phone Number</label>
              <input
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
              />

              <label>Your Message</label>
              <textarea
                name="message"
                rows="5"
                placeholder="How can we help you?"
                required
              />

              <button type="submit" className="button button-orange">
                Send Message <ArrowUpRight size={18} />
              </button>
            </form>
          </div>

        </div>
      </section>
    </main>
  )
}



function QuotePage() {
  const handleSubmit = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    const subject = encodeURIComponent('Quote Request - RANPOWER')
    const body = encodeURIComponent(
      `Name: ${formData.get('name')}
Company: ${formData.get('company')}
Email: ${formData.get('email')}
Phone: ${formData.get('phone')}
Product/Service: ${formData.get('service')}
Quantity: ${formData.get('quantity')}
Requirements: ${formData.get('message')}`
    )

    window.location.href =
      `mailto:info@ranpowerbd.com?subject=${subject}&body=${body}`
  }

  return (
    <main className="quote-page">
      <section className="quote-page-section">
        <div className="container quote-page-grid">

          <div className="quote-page-info">
            <div className="section-label">
              <span className="quote-label-line"></span>
              REQUEST A QUOTE
            </div>

            <h1>
              Let's discuss
              <br />
              <span>your requirements.</span>
            </h1>

            <p>
              Looking for reliable power and engineering
              solutions? Share your requirements with us.
              Our team can review your inquiry and discuss
              a suitable solution.
            </p>

            <div className="quote-benefits">
              <div className="quote-benefit">
                <span><Zap size={21} /></span>
                <div>
                  <h3>Power Solutions</h3>
                  <p>Generator and power backup requirements.</p>
                </div>
              </div>

              <div className="quote-benefit">
                <span><Settings size={21} /></span>
                <div>
                  <h3>Engineering Equipment</h3>
                  <p>Electrical and industrial equipment inquiries.</p>
                </div>
              </div>

              <div className="quote-benefit">
                <span><Wrench size={21} /></span>
                <div>
                  <h3>Technical Services</h3>
                  <p>Installation, maintenance and service inquiries.</p>
                </div>
              </div>
            </div>

            <div className="quote-contact-note">
              <Mail size={19} />
              <span>info@ranpowerbd.com</span>
            </div>
          </div>

          <div className="quote-form-panel">
            <div className="quote-form-heading">
              <span>GET STARTED</span>
              <h2>Tell us what you need</h2>
              <p>Complete the form to prepare your quote request.</p>
            </div>

            <form onSubmit={handleSubmit} className="quote-form">

              <div className="quote-form-row">
                <div className="quote-field">
                  <label>Full Name *</label>
                  <input
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="quote-field">
                  <label>Company Name</label>
                  <input
                    name="company"
                    type="text"
                    placeholder="Company name"
                  />
                </div>
              </div>

              <div className="quote-form-row">
                <div className="quote-field">
                  <label>Email Address *</label>
                  <input
                    name="email"
                    type="email"
                    placeholder="Your email address"
                    required
                  />
                </div>

                <div className="quote-field">
                  <label>Phone Number *</label>
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Your phone number"
                    required
                  />
                </div>
              </div>

              <div className="quote-field">
                <label>Product / Service *</label>
                <select name="service" required defaultValue="">
                  <option value="" disabled>
                    Select a product or service
                  </option>
                  <option value="Diesel Generators">Diesel Generators</option>
                  <option value="Elevators & Lifts">Elevators & Lifts</option>
                  <option value="UPS / IPS / Power Backup">UPS / IPS / Power Backup</option>
                  <option value="AVR / Stabilizers">AVR / Stabilizers</option>
                  <option value="Electrical Equipment">Electrical Equipment</option>
                  <option value="Installation & Commissioning">Installation & Commissioning</option>
                  <option value="Maintenance & Repair">Maintenance & Repair</option>
                  <option value="Other">Other Requirements</option>
                </select>
              </div>

              <div className="quote-field">
                <label>Estimated Quantity</label>
                <input
                  name="quantity"
                  type="text"
                  placeholder="Example: 2 units"
                />
              </div>

              <div className="quote-field">
                <label>Describe Your Requirements *</label>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Tell us about your project, specifications or requirements..."
                  required
                />
              </div>

              <button type="submit" className="button button-orange quote-submit">
                Submit Quote Request
                <ArrowUpRight size={19} />
              </button>

              <p className="quote-form-note">
                Your email application will open with your inquiry details.
              </p>

            </form>
          </div>

        </div>
      </section>
    </main>
  )
}



export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/about" element={<AboutPage />} />
  <Route path="/products" element={<ProductsPage />} />
  <Route path="/services" element={<ServicesPage />} />
  <Route path="/projects" element={<ProjectsPage />} />
  <Route path="/brands" element={<BrandsPage />} />
  <Route path="/contact" element={<ContactPage />} />
  <Route path="/quote" element={<QuotePage />} />

</Routes>

      <Footer />
    </BrowserRouter>
  )
}

