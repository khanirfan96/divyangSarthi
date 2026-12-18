import { Monitor, UserRound, Users, GraduationCap, NotebookText, Target, Eye, House, BriefcaseBusiness, Heart, MapPin, ClipboardList, BookOpen } from 'lucide-react'
import { IMAGE_SOURCES, imagePath, rawImagePath, responsiveImage, STATE_LOGO_KEYS, STATE_LOGO_WIDTH, stateLogoName } from './images'

export const fieldClass = 'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100'

export const buttonClass = 'inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:bg-white disabled:hover:text-slate-700'

// White card surface shared by panels and tables; add padding / overflow at the call site.
export const cardClass = 'rounded-2xl border border-slate-200/80 bg-white shadow-sm'

// Pill colours for <Badge tone="...">
export const BADGE_TONES = {
  indigo: 'bg-indigo-50 text-indigo-700 ring-indigo-100',
  emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  amber: 'bg-amber-50 text-amber-700 ring-amber-100',
  slate: 'bg-slate-100 text-slate-600 ring-slate-200',
  plain: 'bg-slate-100 text-slate-600 ring-transparent',
}

export const PAGE_SIZE = 10

export const DIRECTORY_TABS = [
  { id: 'institutes', label: 'Institutes' },
  { id: 'professionals', label: 'Professionals' },
]

export const LABEL_KEYS = ['label', 'name', 'category', 'type', 'gender', 'ageGroup', 'age_group', 'disability', '_id', 'key']
export const VALUE_KEYS = ['count', 'value', 'total', 'students', 'totalStudents']

/* ---------- Landing page ---------- */

// Professionals = every practitioner role in the summary
const PROFESSIONAL_KEYS = ['educators', 'individualeducator', 'speechtherapist', 'physiotherapist', 'psychologist', 'occupationaltherapist']

export const LANDING_STATS = [
  { key: 'institutes', label: 'Institutes', Icon: Monitor, accent: 'bg-amber-200', iconBg: 'bg-amber-50 text-amber-500', tint: 'to-amber-50/70', getValue: (d) => d.institutes },
  { key: 'professionals', label: 'Professionals', Icon: UserRound, accent: 'bg-sky-200', iconBg: 'bg-sky-50 text-slate-800', tint: 'to-sky-50/70', getValue: (d) => PROFESSIONAL_KEYS.reduce((sum, k) => sum + (Number(d[k]) || 0), 0) },
  { key: 'parents', label: 'Parents', Icon: Users, accent: 'bg-violet-200', iconBg: 'bg-violet-50 text-violet-600', tint: 'to-violet-50/70', getValue: (d) => d.parents },
  { key: 'pwids', label: 'PwIDs', Icon: GraduationCap, accent: 'bg-teal-200', iconBg: 'bg-teal-50 text-teal-600', tint: 'to-teal-50/70', getValue: (d) => d.students ?? d.totalStudents },
  { key: 'assessments', label: 'Assessments', Icon: NotebookText, accent: 'bg-indigo-200', iconBg: 'bg-indigo-50 text-indigo-700', tint: 'to-indigo-50/70', getValue: (d) => d.assessments?.total },
]

// Logos and banners are optimized copies served from public/img (see src/constant/images.js).

export const HEADER_LOGOS = {
  ashoka: responsiveImage('logo-ashoka'),
  divyangSarthi: responsiveImage('logo-divyang-sarthi'),
  manuu: responsiveImage('logo-manuu'),
  pm: responsiveImage('pm-image'),
}

// Landing-page carousel and the Important Links page (which shows `desc` too)
export const STAKEHOLDERS = [
  { name: 'MeitY', title: 'Ministry of Electronics and Information Technology', url: 'https://www.meity.gov.in/', logo: imagePath('stakeholder-meity', 192),
    desc: "Steering India's digital revolution, the Ministry of Electronics and Information Technology (MeitY) plays a pivotal role. It focuses on two key areas: boosting the electronics industry and shaping the IT landscape..." },
  { name: 'DEPwD', title: 'Department of Empowerment of Persons with Disabilities', url: 'https://depwd.gov.in/', logo: imagePath('stakeholder-depwd', 192),
    desc: 'The Department of Empowerment of Persons with Disabilities (DEPwD) in India works tirelessly to improve the lives of millions. It tackles a wide range of issues, from issuing disability certificates to advocating for...' },
  { name: 'NIEPID', title: 'National Institute for the Empowerment of Persons with Intellectual Disabilities', url: 'https://niepid.nic.in/', logo: imagePath('stakeholder-niepid', 192),
    desc: "NIEPID, India's leading institute for intellectual disabilities (ID), empowers individuals through programs, research, and advocacy. It offers crucial services like early intervention, education, training, and rehabilitation..." },
  { name: 'PARIVAAR', title: 'PARIVAAR', url: 'https://parivaarncpo.org/', logo: imagePath('stakeholder-parivaar', 192),
    desc: 'Multiple Disabilities. PARIVAAR-NCPO is a thought leader in the field of Intellectual & Developmental disabilities with pro-active grass root level organization located in 138 urban, 116 semi-urban and 47 rural...' },
  { name: 'SNEH', title: 'SNEH (Special Need Education Home)', url: 'https://www.snehnagda.org/', logo: imagePath('stakeholder-sneh', 192),
    desc: 'SNEH (Special Need Education Home) is a national award-winning organization empowering individuals with intellectual and developmental disabilities through therapy, special education, rehabilitation, and inclusive community programs since 2009.' },
  { name: 'Jaivakeel', title: 'Jai Vakeel Foundation', url: 'https://jaivakeel.org/', logo: imagePath('stakeholder-jaivakeel', 192),
    desc: 'Jai Vakeel Foundation, located in Mumbai, Maharashtra, For over 80 years, Jai Vakeel Foundation has supported individuals with Intellectual Disabilities (ID), many from underserved communities...' },
  { name: 'NIMHANS', title: 'National Institute of Mental Health and Neurosciences', url: 'https://nimhans.ac.in/', logo: imagePath('stakeholder-nimhans', 192),
    desc: "NIMHANS, India's apex institute for mental health and neurosciences, shines a light on hope. Based in Bangalore, they offer comprehensive care, train professionals, and drive cutting-edge research. From early..." },
  { name: 'National Trust', title: 'The National Trust', url: 'https://nationaltrust.nic.in/', logo: imagePath('stakeholder-tnt', 192),
    desc: "India's National Trust, championing 'Empowering Abilities,' fights for individuals with autism, cerebral palsy, and other disabilities. They've provided a lifeline through guardianship, education, training, and..." },
  { name: 'RCI', title: 'Rehabilitation Council of India', url: 'https://rehabcouncil.nic.in/', logo: imagePath('stakeholder-rci', 192),
    desc: "India's RCI, acts as the regulatory body for disability rehabilitation and special education. They ensure standardized training, maintain a central register of qualified professionals, and set the bar for ethical practices..." },
  { name: 'ALIMCO', title: 'Artificial Limbs Manufacturing Corporation of India', url: 'https://alimco.in/', logo: imagePath('stakeholder-alimco', 192),
    desc: "Artificial Limbs Manufacturing Corporation of India (ALIMCO) is a Schedule 'C' Miniratna Category II Central Public Sector Enterprise, registered under Section 8 (Not for Profit motive) of the Companies Act 2013..." },
  { name: 'NIEPMD', title: 'National Institute for the Empowerment of Persons with Multiple Disabilities', url: 'https://niepmd.nic.in/', logo: imagePath('stakeholder-niepmd', 192),
    desc: "NIEPMD, India's champion for individuals with multiple disabilities (deafness, blindness, mental illness, etc.). They offer life-changing programs like B.P.O. training and teacher specialization, conduct research..." },
]

// Menu -> Important Links: the stakeholders plus the UDID portal
export const IMPORTANT_LINKS = [
  ...STAKEHOLDERS,
  { name: 'UDID', title: 'Unique Disability Identification (UDID)', url: 'https://swavlambancard.gov.in/', logo: imagePath('logo-udid', 192),
    desc: 'UDID sub scheme is being implemented with a view of creating a National Database for Persons with Disabilities across the country. Under the UDID project, certificates of disability and Unique Disability ...' },
]

// 1440x600 originals; rendered at most 1320px wide.
export const BANNER_IMAGES = ['banner-13', 'banner-14', 'banner-15', 'banner-16', 'banner-17', 'banner-18'].map(responsiveImage)
export const BANNER_SIZES = '(min-width: 1320px) 1320px, 100vw'

export const WELCOME_AUDIENCES = [
  { label: 'Parents', className: 'border-blue-200 bg-blue-50 text-blue-900' },
  { label: 'Professionals', className: 'border-violet-200 bg-violet-50 text-violet-900' },
  { label: 'Divyangjans', className: 'border-emerald-200 bg-emerald-50 text-emerald-900' },
  { label: 'Society', className: 'border-amber-200 bg-amber-50 text-amber-900' },
]

export const STAKEHOLDER_PER_VIEW = { 0: 1, 480: 2, 768: 3, 1024: 5 }

export const WELCOME_CONTENT = {
  eyebrow: 'Welcome to',
  title: 'Divyang SARTHI',
  description: 'Divyang SARTHI is that companion — a single platform where parents find direction, professionals find tools, and Divyangjans find a world built for them. Here, you can assess where you stand today, learn and grow through engaging animations and games that turn therapy into play, and track real progress every step of the way. This is more than a portal; it is a movement to ensure that no family searches alone, no potential goes unseen, and no individual is left behind. Together — parents, experts, Divyangjans, and society — we walk as one toward a future where every ability is recognised, nurtured, and celebrated.',
  quote: '"Together, we walk as one."',
  tagline: 'हर क्षमता का सारथी',
}

export const INTRO_VIDEO = {
  title: 'Introduction to Divyang SARTHI',
  url: 'https://d3f1x00603sllf.cloudfront.net/portal-content/about-us/Divyang_Sarathi_5_HLS/Divyang_Sarathi_5.m3u8',
  poster: responsiveImage('intro-poster'), // thumbnail shown before the video starts
}

export const MISSION_VISION = [
  {
    key: 'mission',
    title: 'Our Mission',
    Icon: Target,
    accent: 'before:bg-blue-300',
    iconBg: 'bg-blue-50 text-slate-900',
    text: 'Our mission is to provide an adaptive assistive system to help children with intellectual disabilities learn and succeed. We aim to offer a supportive and inclusive environment where children can learn meaningfully, develop essential skills, and gain confidence in their abilities.',
  },
  {
    key: 'vision',
    title: 'Our Vision',
    Icon: Eye,
    accent: 'before:bg-teal-300',
    iconBg: 'bg-teal-50 text-slate-900',
    text: 'Our vision is that every child with an intellectual disability thrives and achieves their goals. Our adaptive assistive system will help children with intellectual disabilities overcome challenges and reach their full potential.',
  },
]

export const HOW_IT_WORKS = {
  eyebrow: 'How it works',
  title: 'Easy Steps for Holistic Education',
  background: rawImagePath('how-it-works-bg'),
  image: rawImagePath('how-it-works-process'),
  steps: [
    {
      title: 'Child Assessment',
      badge: 'bg-emerald-50 text-emerald-800 border-emerald-100',
      text: "The assessment helps to identify each child's needs, abilities, and learning levels, forming the basis for determining the skills and support they require and enabling the creation of an appropriate, personalized learning plan.",
    },
    {
      title: 'Individualised Education Plan (IEP) Generation',
      badge: 'bg-orange-50 text-orange-800 border-orange-100',
      text: "Based on the assessment, Divyang-SARTHI creates an individualized education plan with interactive lessons, videos, and games tailored to the child's needs. The system continuously updates the learning plan as per the child's need.",
    },
    {
      title: 'Progress Tracking',
      badge: 'bg-indigo-50 text-indigo-800 border-indigo-100',
      text: "Divyang-SARTHI tracks the child's performance and generates detailed reports for teachers, parents, and rehabilitation professionals. These insights help to identify strengths, challenges and areas needing support, enabling data-driven teaching decisions.",
    },
  ],
}

const TESTIMONIAL_BASE = 'https://d3f1x00603sllf.cloudfront.net/portal-content/Testimonials/'
export const EXPERT_THUMB_SIZES = '(min-width: 768px) 300px, 70vw'

export const EXPERTS_TITLE = 'What Experts Say'

export const EXPERT_PER_VIEW = { 0: 1, 768: 3 }

export const EXPERTS = [
  {
    name: 'Shri Ganesh Sheregar',
    location: 'Hyderabad',
    detail: 'HOD, NIEPID',
    thumbnail: responsiveImage('expert-ganesh'),
    video: `${TESTIMONIAL_BASE}Videos/Ganesh%20ji%20Feedback_HLS/Ganesh%20ji%20Feedback.m3u8`,
  },
  {
    name: 'Dr. Pankaj Maru',
    location: 'Madhya Pradesh',
    detail: 'Member of the National Trust',
    thumbnail: responsiveImage('expert-pankaj'),
    video: `${TESTIMONIAL_BASE}Videos/Pankaj%20ji%20Feedback%20Final_HLS/Pankaj%20ji%20Feedback%20Final.m3u8`,
  },
  {
    name: 'Tongpang L Jamir',
    location: 'Nagaland',
    detail: 'State Commissioner for PwD',
    thumbnail: responsiveImage('expert-tongpang'),
    video: `${TESTIMONIAL_BASE}Videos/Tongpang%20ji%20Feedback_HLS/Tongpang%20ji%20Feedback.m3u8`,
  },
  {
    name: 'Dr. T Vijay Kumar',
    location: 'Hyderabad',
    detail: 'Head, NIRDPR',
    thumbnail: responsiveImage('expert-vijay'),
    video: `${TESTIMONIAL_BASE}Videos/Vijay%20Kumar%20ji%20Feedback_HLS/Vijay%20Kumar%20ji%20Feedback.m3u8`,
  },
]

/* ---------- About pages (Divyang-SARTHI, MANUU) ---------- */

// Photo carousel slides for components/PhotoGallery:
//   { name, src, srcSet, full (largest file, used when enlarged), width, height (image pixels),
//     photos: [{ left, top, width, height }] - where each photo sits inside the image }
// A slide can be one photo, or a collage of several photos side by side; clicking enlarges the one under the pointer.
const gallerySlide = (name, width, height, photos = [{ left: 0, top: 0, width, height }]) => ({
  name, ...responsiveImage(name), full: imagePath(name, IMAGE_SOURCES[name].widths.at(-1)), width, height, photos,
})

// Divyang-SARTHI: 1200x600 collages of 2-3 photos. [left, right] pixel edges of each photo; all run from y=8 to y=592.
const ABOUT_PHOTO_SPLITS = [
  [[8, 450], [458, 730], [738, 1192]],
  [[8, 395], [403, 1192]],
  [[8, 802], [810, 1192]],
  [[8, 806], [814, 1192]],
  [[8, 806], [814, 1192]],
  [[8, 605], [613, 1192]],
  [[8, 482], [490, 1192]],
  [[8, 605], [613, 1192]],
  [[8, 605], [613, 1192]],
]
export const ABOUT_PHOTO_SLIDES = ABOUT_PHOTO_SPLITS.map((splits, i) =>
  gallerySlide(`about-photo-${i + 1}`, 1200, 600, splits.map(([left, right]) => ({ left, top: 8, width: right - left, height: 584 }))))

export const MANUU_PHOTO_SLIDES = [gallerySlide('manuu-campus', 1349, 500), gallerySlide('manuu-department', 1349, 500)]

export const ABOUT_FEATURES = {
  ...responsiveImage('about-features'),
  width: 1245,
  height: 591,
  alt: 'Divyang-SARTHI features: individualized education plans, group learning, behavioral tracking, parent integration, mobile application, student daybook, augmented reality content, responsive interface, progress mapping, and bilingual support',
}

// Decorations of the navy title banner at the top of inner pages
export const PAGE_BANNER_SHAPES = {
  books: rawImagePath('page-banner-books'),
  planet: '/img/banner-shape-planet.png',
  bulb: '/img/banner-shape-bulb.png',
  triangle: '/img/banner-shape-triangle.png',
}

/* ---------- Collaboration page ---------- */

// The five totals at the top (values from normalizeCollaborationTotals). The first card is highlighted.
export const COLLABORATION_TOTALS = [
  { key: 'institutes', label: 'Total Institutes', Icon: House, tone: 'bg-white/10 text-white' },
  { key: 'professionals', label: 'Total Professionals', Icon: BriefcaseBusiness, tone: 'bg-violet-50 text-violet-600' },
  { key: 'parents', label: 'Total Parents', Icon: Users, tone: 'bg-teal-50 text-teal-600' },
  { key: 'pwids', label: 'Total PwIDs', Icon: Heart, tone: 'bg-orange-50 text-orange-500' },
  { key: 'assessments', label: "Total Baseline Assessments, IEP's Created and Learning In Progress", Icon: ClipboardList, tone: 'bg-emerald-50 text-emerald-600' },
]

// Number columns of the state table (keys of normalizeStates' row.metrics)
export const COLLABORATION_COLUMNS = [
  { key: 'institutes', label: 'Institutes' },
  { key: 'professionals', label: 'Professionals' },
  { key: 'parents', label: 'Parents' },
  { key: 'pwids', label: 'PwIDs' },
]

// India map colour bands by institute count, highest first (the last one is "no institutes")
export const MAP_BANDS = [
  { min: 50, color: '#c5e5d5', label: '50+ Institutes' },
  { min: 20, color: '#c9e1f5', label: '20-49 Institutes' },
  { min: 10, color: '#dbd3f3', label: '10-19 Institutes' },
  { min: 5, color: '#efd2e5', label: '5-9 Institutes' },
  { min: 1, color: '#f8dfc8', label: '1-4 Institutes' },
  { min: 0, color: '#e8edf4', label: 'No Data' },
]

// Map regions (@svg-maps/india ids) whose API state name differs from the map's name. The map predates the
// 2019-2020 changes: Ladakh is drawn as part of Jammu and Kashmir, and the merged UT of Dadra and Nagar Haveli and
// Daman and Diu is two regions. Every other region matches the API name ignoring case.
export const MAP_REGION_STATES = {
  an: ['andaman and nicobar', 'andaman and nicobar islands'],
  ct: ['chattisgarh', 'chhattisgarh'],
  jk: ['jammu and kashmir', 'ladakh'],
  dn: ['dadra and nagar haveli and daman and diu'],
  dd: ['dadra and nagar haveli and daman and diu'],
}

// Where to put the name of a region whose shape centre is a poor spot (islands, coastal strips), in map units (612 x 696)
export const MAP_LABEL_POSITIONS = {
  gj: { x: 32, y: 338 }, ld: { x: 102, y: 662 }, an: { x: 537, y: 680 }, py: { x: 244, y: 600 }, ap: { x: 263, y: 500 },
  tn: { x: 211, y: 610 }, br: { x: 369, y: 275 }, or: { x: 340, y: 405 }, wb: { x: 412, y: 310 }, as: { x: 516, y: 271 },
}

/* ---------- Collaboration statistics ---------- */

export const COLLABORATION_TITLE = 'Collaboration Statistics'

export const STATE_CARD_PER_VIEW = { 0: 1, 768: 2, 1024: 3 }

// Keys match the state names returned by /api/analytics/public/state-summary (URLs live in images.js)
export const STATE_LOGOS = Object.fromEntries(STATE_LOGO_KEYS.map((key) => [key, imagePath(stateLogoName(key), STATE_LOGO_WIDTH)]))

export const STATE_METRICS = [
  { key: 'pwids', label: "PwID's", Icon: Users, tone: 'from-blue-50 to-white border-blue-100 text-blue-600' },
  { key: 'institutions', label: 'Institutions', Icon: House, tone: 'from-emerald-50 to-white border-emerald-100 text-emerald-600' },
  { key: 'professionals', label: 'Professionals', Icon: BriefcaseBusiness, tone: 'from-violet-50 to-white border-violet-100 text-violet-600' },
  { key: 'parents', label: 'Parents', Icon: Heart, tone: 'from-rose-50 to-white border-rose-100 text-rose-500' },
]

export const FOOTER = {
  logo: responsiveImage('logo-white'),
  tagline: 'Smart Accessible Resource and Tools for Holistic Inclusion',
  address: ['Department of Computer Science & Information Technology, Maulana Azad National Urdu University,', 'Gachibowli, Hyderabad, Telangana, India - 500032'],
  email: 'meity[dot]2ppm[at]manuu[dot]edu[dot]in',
  phone: '+91 8447 384 384',
  timing: 'Timing: 9:00 AM to 6:00 PM (Monday to Friday)',
  credit: 'Developed by CS & IT, MANUU. Supported by Ministry of Electronics & Information Technology (MeitY), Government of India',
  lastUpdated: '11 Dec 2026',
  copyright: '© 2026 MANUU, Hyderabad. All Rights Reserved.',
}

// Contact Us page (the footer keeps its own MeitY project email)
export const CONTACT = {
  art: responsiveImage('contact-art'),
  email: 'contact@divyangsarthi.in',
  emailShown: 'contact[at]divyangsarthi[dot]in', // written out so scrapers don't pick it up
  phone: '+91 8447 384 384',
  phoneHref: 'tel:+918447384384',
  days: 'Monday – Friday',
  hours: '9:00 AM – 6:00 PM',
  address: ['Department of Computer Science & Information Technology,', 'Maulana Azad National Urdu University,', 'Gachibowli, Hyderabad, Telangana, India – 500032'],
  website: 'https://divyangsarthi.in/',
  directions: 'https://www.google.com/maps/search/?api=1&query=Maulana+Azad+National+Urdu+University+Hyderabad',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.7179799206706!2d78.3608525757797!3d17.425316801710128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93f5ada6d80f%3A0x6d6400aee08b61a1!2sMaulana%20Azad%20National%20Urdu%20University!5e0!3m2!1sen!2sin!4v1751611388515!5m2!1sen!2sin',
  messageLimit: 400,
}

// Sub-menus shared by the header menu and the footer quick links
const ABOUT_LINKS = [{ label: 'Divyang-SARTHI', href: '/about/divyangsarthi' }, { label: 'MANUU', href: '/about/manuu' }]
// Gallery pages: /gallery/<slug>, one tab of the Events page each. `type` is the value the events API expects.
export const GALLERY_TYPES = [
  { slug: 'events', type: 'event', label: 'Events' },
  { slug: 'workshops', type: 'workshop', label: 'Workshops' },
  { slug: 'podcasts', type: 'podcast', label: 'Podcasts' },
]
const GALLERY_LINKS = GALLERY_TYPES.map(({ slug, label }) => ({ label, href: `/gallery/${slug}` }))

export const FOOTER_QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', children: ABOUT_LINKS },
  { label: 'Gallery', children: GALLERY_LINKS },
  { label: 'Collaboration', href: '/collaboration' },
  { label: 'Important Links', href: '/important/links' },
  { label: 'Contact Us', href: '/contact' },
]

/* ---------- Site header menu (dark bar under the logos) ---------- */

// Plain links and dropdowns (children) on the left
export const MAIN_MENU = [
  { label: 'Home', href: '/', exact: true },
  { label: 'About Us', children: ABOUT_LINKS },
  { label: 'Gallery', children: GALLERY_LINKS },
  { label: 'Collaboration', href: '/collaboration' },
  { label: 'Important Links', href: '/important/links' },
  { label: 'Contact Us', href: '/contact' },
]

// Highlighted buttons after the links. tone: 'outline' | 'accent' (orange). arrow: adds a › after the label.
// (Download App, Login and Register were removed until their pages exist.)
export const MENU_ACTIONS = [
  { label: 'Resource Hub', href: '/content', Icon: BookOpen, tone: 'outline', arrow: true },
  { label: 'Institute & Professional Locator', href: '/directory', Icon: MapPin, tone: 'accent', arrow: true },
]

/* ---------- Resource Hub (/content) ---------- */

// `id` is what the URL carries (?lang=hi); `key` is the language name the video API uses
export const RESOURCE_LANGUAGES = [
  { id: 'en', key: 'English', label: 'English', lang: 'en' },
  { id: 'hi', key: 'Hindi', label: 'हिन्दी', lang: 'hi' },
]
// Section names per language, in page order. They must match each video's `category` from the API.
export const VIDEO_CATEGORIES = {
  English: ['Self Help', 'Domestic', 'Academic', 'Self Advocacy', 'School Based Academic'],
  Hindi: ['आत्म सहायता', 'घरेलू', 'शैक्षणिक', 'स्वयं की पैरवी', 'स्कूल आधारित शैक्षणिक'],
}
export const RESOURCE_TEXT = {
  English: { top: 'Top Performing Content', main: '2D - Animation Content' },
  Hindi: { top: 'शीर्ष प्रदर्शन सामग्री', main: '2 डी - एनिमेशन कंटेंट' },
}
export const TOP_CONTENT_LIMIT = 30
export const PARENT_REGISTER_URL = 'https://dashboard.divyangsarthi.in/parent-register'

// Content Analytics reporting periods (ids are the API's `period` values); `compare` labels the % change, none for all time
export const ANALYTICS_PERIODS = [
  { id: 'last_7_days', label: 'Last 7 Days', compare: 'vs last 7 days' },
  { id: 'last_30_days', label: 'Last 30 Days', compare: 'vs last 30 days' },
  { id: 'last_90_days', label: 'Last 90 Days', compare: 'vs last 90 days' },
  { id: 'last_180_days', label: 'Last 180 Days', compare: 'vs last 180 days' },
  { id: 'last_365_days', label: 'Last 12 Months', compare: 'vs last 12 months' },
  { id: 'all', label: 'All Time' },
]
export const DEFAULT_ANALYTICS_PERIOD = 'all'
// Map colours from fewest to most views (Content Analytics), and the colour for states with none
export const VIEW_SCALE = ['#f8dfc8', '#efd2e5', '#dbd3f3', '#c9e1f5', '#c5e5d5']
export const VIEW_SCALE_EMPTY = '#e8edf4'

export const FOOTER_SOCIAL = [
  { key: 'x', label: 'X (Twitter)', href: 'https://x.com/DivyangSARTHI' },
  { key: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/divyangsarthi.in/' },
  { key: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/DivyangSarthiDotin/' },
  { key: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@DivyangSarthi_in' },
]

export const FOOTER_BADGES = [
  { label: 'MyGov - Meri Sarkar', href: 'https://www.mygov.in/', image: '/footer/mygov.webp' },
  { label: 'National Portal of India', href: 'https://www.india.gov.in/', image: '/footer/india-gov.svg' },
]
