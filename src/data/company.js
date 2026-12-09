// ---------------------------------------------------------------
// RANPOWER - all company information lives in THIS file.
// Source: https://ranpowerbd.com (home page and About page).
// If a phone number, email, address or link changes, change it here only.
// ---------------------------------------------------------------

export const company = {
  brandName: 'RANPOWER',
  legalName: 'RAN Power Engineering',

  // Logo is loaded from the company's current website for now.
  // Later: save the logo as public/images/ranpower-logo.jpg and
  // change this line to '/images/ranpower-logo.jpg'
  logo: 'https://ranpowerbd.com/public/images/info/Ran-Power-Engineering-logo.jpg',

  email: 'sales@ranpowerbd.com',
  website: 'www.ranpowerbd.com',

  phones: [
    { display: '01713036168', tel: '+8801713036168' },
    { display: '01948888755', tel: '+8801948888755' },
  ],

  offices: [
    {
      label: 'Corporate office',
      lines: [
        'House 60, Road 1, Block D',
        'Nishat Nagar (Uttara Sector 15), Diabari, Turag',
        'Dhaka-1230',
      ],
    },
    {
      label: 'Present address',
      lines: ['House 24, Road 10, Sector 11', 'Uttara, Dhaka-1230'],
    },
  ],

  // Google Maps embed (copied from the company's current website)
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14594.085625925325!2d90.35780021318358!3d23.8711228087434!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x6256a6ddb9b12706!2sRAN%20POWER%20ENGINEERING!5e0!3m2!1sen!2sbd!4v1646811473288!5m2!1sen!2sbd',

  // Standard Google Maps search link (opens directions in the Maps app)
  mapLink:
    'https://www.google.com/maps/search/?api=1&query=RAN+POWER+ENGINEERING+Uttara+Dhaka',

  elevatorBrochure: 'https://ranpowerbd.com/mglift-elevetor-brochure.pdf',

  // Photo from the company's current About section (hidden if it cannot load)
  aboutImage: 'https://ranpowerbd.com/public/asset/images/23-min.jpg',

  // Wide photos from the company's current home page slider (hidden if they cannot load)
  heroImage: 'https://ranpowerbd.com/public/images/slide/Slide-1.jpg',
  bannerImage: 'https://ranpowerbd.com/public/images/slide/Slide-2.jpg',
}

// ---------------------------------------------------------------
// SOCIAL MEDIA LINKS
// I could not find official pages, so these are empty on purpose.
// Paste the real full address between the quotes, for example:
//   url: 'https://www.facebook.com/your-page-name'
// An icon appears in the footer and on the Contact page ONLY when
// its url is filled in, so no broken or wrong links are ever shown.
// ---------------------------------------------------------------
export const socials = [
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/ranpowereng/' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/ran-power-engineering' },
  { id: 'whatsapp', label: 'WhatsApp', url: 'https://wa.me/8801713036168' }, // e.g. 'https://wa.me/8801713036168'
  { id: 'youtube', label: 'YouTube', url: '' },
]

// Numbers shown on the company's current home page.
// TODO: confirm with the company before public launch.
export const stats = [
  { to: 2477, suffix: '+', label: 'Finished projects' },
  { to: 30, suffix: '+', label: 'Team members' },
]

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Clients', to: '/clients' },
  { label: 'Contact', to: '/contact' },
]

export const generatorBrands = [
  {
    id: 'perkins',
    title: 'With Perkins (UK)',
    text: 'Diesel generator sets in the Perkins (UK) range.',
    quote: 'Diesel generator - Perkins (UK)',
    image: 'https://ranpowerbd.com/public/images/category/1649057262about.jpg',
  },
  {
    id: 'cummins',
    title: 'With Cummins (USA)',
    text: 'Diesel generator sets in the Cummins (USA) range.',
    quote: 'Diesel generator - Cummins (USA)',
    image: 'https://ranpowerbd.com/public/images/category/1649057334about.jpg',
  },
  {
    id: 'other',
    title: 'With other brands',
    text: 'Diesel generator sets from other brands. Ask us what is available.',
    quote: 'Diesel generator - other brand',
    image: 'https://ranpowerbd.com/public/images/category/1649058346about.jpg',
  },
]

export const elevatorParts = [
  { name: 'Cabin design', text: 'The lift car and its interior finish.' },
  { name: 'Guide system', text: 'Guides that keep the car on its path.' },
  { name: 'Cabin system', text: 'Car frame and fittings.' },
  { name: 'Door system', text: 'Door operators and door equipment.' },
  { name: 'Traction system', text: 'The machine that moves the car.' },
  { name: 'Safety system', text: 'Safety devices for the lift.' },
  { name: 'Electric system', text: 'Controls and electrical equipment.' },
  { name: 'Accessories', text: 'Fittings and accessories.' },
]

export const electricalItems = [
  {
    name: 'AVR and voltage stabilizers',
    text: 'Keep voltage steady to protect connected equipment.',
    art: 'stabilizer',
    quote: 'AVR / voltage stabilizer',
  },
  {
    name: 'Distribution transformers (BD)',
    text: 'Step voltage down for distribution to buildings and facilities.',
    art: 'transformer',
    quote: 'Substation equipment',
  },
  {
    name: 'HT and LT switchgear (BD)',
    text: 'Control, protect and isolate electrical circuits.',
    art: 'switchgear',
    quote: 'Substation equipment',
  },
  {
    name: 'PFI plant (BD)',
    text: 'Power factor improvement equipment that reduces wasted power.',
    art: 'capacitor',
    quote: 'Substation equipment',
  },
  {
    name: 'UPS',
    text: 'Battery backup that keeps equipment running through short outages.',
    art: 'ups',
    quote: 'UPS / IPS',
  },
  {
    name: 'IPS',
    text: 'Battery backup system that supplies power when mains power fails.',
    art: 'ips',
    quote: 'UPS / IPS',
  },
]

export const quoteOptions = [
  'Diesel generator - Perkins (UK)',
  'Diesel generator - Cummins (USA)',
  'Diesel generator - other brand',
  'Generator spare parts',
  'Elevator / lift',
  'Elevator parts',
  'AVR / voltage stabilizer',
  'Substation equipment',
  'UPS / IPS',
  'Installation',
  'After-sales service',
  'Other',
]

// Services described on the company's About page
export const services = [
  {
    id: 'supply',
    title: 'Import and supply',
    text: 'We import and supply generators, lifts and electrical equipment, with a focus on the right brand, quality and delivery on time.',
    quote: 'Other',
  },
  {
    id: 'install',
    title: 'Installation',
    text: 'Installation of generator sets, lifts and related electrical equipment at your site.',
    quote: 'Installation',
  },
  {
    id: 'service',
    title: 'After-sales service',
    text: 'Regular servicing after installation, so the equipment you bought keeps running.',
    quote: 'After-sales service',
  },
  {
    id: 'logistics',
    title: 'Logistics, documents and liaison',
    text: 'Help with project documentation and liaison with government, semi-government and non-government organisations, guidance on local rules and regulations, and consultancy on banking.',
    quote: 'Other',
  },
]

// Why customers choose us: the company's stated commitment
export const whyUs = [
  { title: 'The right brand', text: 'We match you with proven brands such as Perkins (UK) and Cummins (USA).' },
  { title: 'Quality equipment', text: 'Quality is part of the commitment we make to every customer.' },
  { title: 'Supply on time', text: 'Equipment supplied when you need it, so your project keeps moving.' },
  { title: 'Strong after-sales service', text: 'We stay with you after installation with regular servicing.' },
]

// Who the company says it serves (home page statement)
export const sectors = [
  { id: 'industries', title: 'Industries', text: 'Electric power solutions for factories and industrial sites.' },
  { id: 'banks', title: 'Banks', text: 'Electric power solutions for banks and financial institutions.' },
  { id: 'commercial', title: 'Commercial buildings', text: 'Generators, lifts and electrical equipment for commercial buildings.' },
  { id: 'residential', title: 'Residential buildings', text: 'Electric power and lift solutions for residential buildings.' },
]

// Client logos come from the company's current website.
// If a logo cannot load, the name is shown instead.
export const clients = [
  { name: 'DPDC', logo: 'https://ranpowerbd.com/public/images/logo/1646911388.png' },
  { name: 'PGD', logo: 'https://ranpowerbd.com/public/images/logo/1646911501.png' },
  { name: 'Gevency', logo: 'https://ranpowerbd.com/public/images/logo/1650960494.jpg' },
  { name: 'Islami Bank', logo: 'https://ranpowerbd.com/public/images/logo/1650969774.png' },
  { name: 'Development Bank', logo: 'https://ranpowerbd.com/public/images/logo/1650969790.png' },
  { name: 'CP Bangladesh Co., Ltd.', logo: 'https://ranpowerbd.com/public/images/logo/1652256981.jpg' },
]

// Project case studies. EMPTY on purpose: the Clients page shows this
// section automatically once you add real projects here, like:
// { client: 'Name', title: 'Project title', equipment: 'What was supplied',
//   detail: 'Short description', year: '2024' }
export const caseStudies = []

export const faqs = [
  {
    q: 'Which generator brands do you offer?',
    a: 'We offer diesel generator sets with Perkins (UK) and Cummins (USA), and other brands too. Tell us the capacity you need and we will help you choose.',
  },
  {
    q: 'Do you install and service what you sell?',
    a: 'Yes. Installation and after-sales service are part of our work, so we stay with you after delivery.',
  },
  {
    q: 'Can you supply lift parts?',
    a: 'Yes. We supply parts for cabin, guide, door, traction, safety and electric systems, plus accessories. An elevator brochure is available on the Products page.',
  },
  {
    q: 'What electrical equipment do you supply?',
    a: 'AVR and voltage stabilizers, distribution transformers, HT and LT switchgear, PFI plant, UPS and IPS.',
  },
  {
    q: 'How do I get a quote?',
    a: 'Use the quote form, or call 01713036168 or 01948888755. Include the capacity, quantity and site location if you know them.',
  },
  {
    q: 'Where are you based?',
    a: 'Our offices are in Uttara, Dhaka. You can find both addresses and a map on the Contact page.',
  },
]

export const values = [
  { title: 'Excellence', text: 'We aim for the best in everything we do and keep raising the standard.' },
  { title: 'Flexibility', text: 'We respond positively to change and look for better ways to serve customers.' },
  { title: 'People', text: 'People are our greatest asset. We work as a team to achieve more than we could alone.' },
  { title: 'Integrity', text: 'We aim to be honorable, trustworthy and credible.' },
]

export const management = [
  {
    name: 'M. M. Rezaul Karim',
    role: 'Chairman',
    education: 'B.Com (Hons), M.Com (Accounting), Islamic University, Bangladesh',
    experience: '25 years of work experience',
  },
  {
    name: 'A.S.M. Shahriar Mahmud',
    role: '',
    education: 'B.Com (Hons), M.Com (Management), University of Dhaka',
    experience: '17 years of work experience',
  },
  {
    name: 'Md. Asif Raihan',
    role: '',
    education: 'B.Sc. in EEE, Ahsanullah University of Science and Technology',
    experience: '13 years of work experience',
  },
]
