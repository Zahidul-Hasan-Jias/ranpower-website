// ---------------------------------------------------------------
// RANPOWER - all company information lives in THIS file.
// Source: https://ranpowerbd.com (home page and About page).
// If a phone number, email or address changes, change it here only.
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

  // Google Maps embed copied from the company's current website
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14594.085625925325!2d90.35780021318358!3d23.8711228087434!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x6256a6ddb9b12706!2sRAN%20POWER%20ENGINEERING!5e0!3m2!1sen!2sbd!4v1646811473288!5m2!1sen!2sbd',

  elevatorBrochure: 'https://ranpowerbd.com/mglift-elevetor-brochure.pdf',
}

// Numbers shown on the company's current home page.
// TODO: confirm with the company before public launch.
export const stats = [
  { value: '2,477+', label: 'Finished projects' },
  { value: '30+', label: 'Employees' },
  { value: 'UK & USA', label: 'Perkins and Cummins generator ranges' },
]

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Clients', to: '/clients' },
  { label: 'Contact', to: '/contact' },
]

// Product groups (names follow the company's current website menu)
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
    text: 'Diesel generator sets from other brands.',
    quote: 'Diesel generator - other brand',
    image: 'https://ranpowerbd.com/public/images/category/1649058346about.jpg',
  },
]

export const elevatorParts = [
  'Cabin design',
  'Guide system',
  'Cabin system',
  'Door system',
  'Traction system',
  'Safety system',
  'Electric system',
  'Accessories',
]

export const electricalItems = [
  { name: 'Automatic voltage regulators (AVR) and stabilizers', quote: 'AVR / voltage stabilizer' },
  { name: 'Distribution transformers (BD)', quote: 'Substation equipment' },
  { name: 'HT and LT switchgear (BD)', quote: 'Substation equipment' },
  { name: 'PFI plant (BD)', quote: 'Substation equipment' },
  { name: 'UPS', quote: 'UPS / IPS' },
  { name: 'IPS', quote: 'UPS / IPS' },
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

// Client names shown on the company's current home page
export const clients = [
  'DPDC',
  'PGD',
  'Gevency',
  'Islami Bank',
  'Development Bank',
  'CP Bangladesh Co., Ltd.',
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
