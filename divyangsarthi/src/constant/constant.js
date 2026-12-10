import { Monitor, UserRound, Users, GraduationCap, NotebookText, Target, Eye, House, BriefcaseBusiness, Heart } from 'lucide-react'

export const PERIODS = [
  { key: 'all', label: 'Today', param: 'all' },
  { key: 'yesterday', label: 'Yesterday', param: 'last_1_day' },
  { key: 'week', label: 'This Week', param: 'last_7_days' },
]

export const fieldClass = 'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100'

export const buttonClass = 'inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:bg-white disabled:hover:text-slate-700'

export const tones = {
  indigo: 'bg-indigo-50 text-indigo-600 ring-indigo-100',
  emerald: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
  amber: 'bg-amber-50 text-amber-600 ring-amber-100',
  sky: 'bg-sky-50 text-sky-600 ring-sky-100',
}

export const PAGE_SIZE = 10

export const DIRECTORY_TABS = [
  { id: 'institutes', label: 'Institutes' },
  { id: 'professionals', label: 'Professionals' },
]

export const LANGUAGES = ['English', 'Hindi']

export const TOTAL_ALIASES = ['totalstudents', 'total_students', 'students', 'studentcount', 'totalstudent', 'total']

export const LABEL_KEYS = ['label', 'name', 'category', 'type', 'gender', 'ageGroup', 'age_group', 'disability', '_id', 'key']
export const VALUE_KEYS = ['count', 'value', 'total', 'students', 'totalStudents']

/* ---------- Landing page ---------- */

// Professionals = every practitioner role in the summary
export const PROFESSIONAL_KEYS = ['educators', 'individualeducator', 'speechtherapist', 'physiotherapist', 'psychologist', 'occupationaltherapist']

export const LANDING_STATS = [
  { key: 'institutes', label: 'Institutes', Icon: Monitor, accent: 'bg-amber-200', iconBg: 'bg-amber-50 text-amber-500', tint: 'to-amber-50/70', getValue: (d) => d.institutes },
  { key: 'professionals', label: 'Professionals', Icon: UserRound, accent: 'bg-sky-200', iconBg: 'bg-sky-50 text-slate-800', tint: 'to-sky-50/70', getValue: (d) => PROFESSIONAL_KEYS.reduce((sum, k) => sum + (Number(d[k]) || 0), 0) },
  { key: 'parents', label: 'Parents', Icon: Users, accent: 'bg-violet-200', iconBg: 'bg-violet-50 text-violet-600', tint: 'to-violet-50/70', getValue: (d) => d.parents },
  { key: 'pwids', label: 'PwIDs', Icon: GraduationCap, accent: 'bg-teal-200', iconBg: 'bg-teal-50 text-teal-600', tint: 'to-teal-50/70', getValue: (d) => d.students ?? d.totalStudents },
  { key: 'assessments', label: 'Assessments', Icon: NotebookText, accent: 'bg-indigo-200', iconBg: 'bg-indigo-50 text-indigo-700', tint: 'to-indigo-50/70', getValue: (d) => d.assessments?.total },
]

export const STAKEHOLDER_BASE = 'https://d3f1x00603sllf.cloudfront.net/portal-content/Stakeholders/'

export const STAKEHOLDERS = [
  { name: 'MeitY', title: 'Ministry of Electronics and Information Technology', url: 'https://www.meity.gov.in/', logo: `${STAKEHOLDER_BASE}ministry.webp` },
  { name: 'DEPwD', title: 'Department of Empowerment of Persons with Disabilities', url: 'https://depwd.gov.in/', logo: `${STAKEHOLDER_BASE}depwd.webp` },
  { name: 'NIEPID', title: 'National Institute for the Empowerment of Persons with Intellectual Disabilities', url: 'https://niepid.nic.in/', logo: `${STAKEHOLDER_BASE}NIEPID_Logo.webp` },
  { name: 'PARIVAAR', title: 'PARIVAAR', url: 'https://parivaarncpo.org/', logo: `${STAKEHOLDER_BASE}parivar.webp` },
  { name: 'SNEH', title: 'SNEH (Special Need Education Home)', url: 'https://www.snehnagda.org/', logo: `${STAKEHOLDER_BASE}Sneh_logo.webp` },
  { name: 'Jaivakeel', title: 'Jai Vakeel Foundation', url: 'https://jaivakeel.org/', logo: `${STAKEHOLDER_BASE}jaivakeel.webp` },
  { name: 'NIMHANS', title: 'National Institute of Mental Health and Neurosciences', url: 'https://nimhans.ac.in/', logo: `${STAKEHOLDER_BASE}NIMHNS.webp` },
  { name: 'National Trust', title: 'The National Trust', url: 'https://nationaltrust.nic.in/', logo: `${STAKEHOLDER_BASE}tnt.webp` },
  { name: 'RCI', title: 'Rehabilitation Council of India', url: 'https://rehabcouncil.nic.in/', logo: `${STAKEHOLDER_BASE}rci.webp` },
  { name: 'ALIMCO', title: 'Artificial Limbs Manufacturing Corporation of India', url: 'https://alimco.in/', logo: `${STAKEHOLDER_BASE}alimco.webp` },
  { name: 'NIEPMD', title: 'National Institute for the Empowerment of Persons with Multiple Disabilities', url: 'https://niepmd.nic.in/', logo: `${STAKEHOLDER_BASE}niepmd-logo.webp` },
]

export const BANNER_IMAGES = [
  'https://d3f1x00603sllf.cloudfront.net/portal-content/banner/Banner13_1.webp',
  'https://d3f1x00603sllf.cloudfront.net/portal-content/banner/Banner14.webp',
  'https://d3f1x00603sllf.cloudfront.net/portal-content/banner/Banner15_1.webp',
  'https://d3f1x00603sllf.cloudfront.net/portal-content/banner/Banner+16_1.webp',
  'https://d3f1x00603sllf.cloudfront.net/portal-content/banner/Banner+17_1.webp',
  'https://d3f1x00603sllf.cloudfront.net/portal-content/banner/Banner+18_1.webp',
]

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
  poster: 'https://d3f1x00603sllf.cloudfront.net/portal-content/about-us/Intro-Image-2.webp', // thumbnail shown before the video starts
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
  background: 'https://divyangsarthi.in/assets/Frame-nE2TBRc_.png',
  image: 'https://divyangsarthi.in/assets/process-9fPfTqb1.svg',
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

export const EXPERTS_TITLE = 'What Experts Say'

export const EXPERT_PER_VIEW = { 0: 1, 768: 3 }

export const EXPERTS = [
  {
    name: 'Shri Ganesh Sheregar',
    location: 'Hyderabad',
    detail: 'HOD, NIEPID',
    thumbnail: `${TESTIMONIAL_BASE}Thumbnails/Sri+Ganesh+Sheregar+Image.webp`,
    video: `${TESTIMONIAL_BASE}Videos/Ganesh%20ji%20Feedback_HLS/Ganesh%20ji%20Feedback.m3u8`,
  },
  {
    name: 'Dr. Pankaj Maru',
    location: 'Madhya Pradesh',
    detail: 'Member of the National Trust',
    thumbnail: `${TESTIMONIAL_BASE}Thumbnails/Dr.+Pankaj+Maru+Image.webp`,
    video: `${TESTIMONIAL_BASE}Videos/Pankaj%20ji%20Feedback%20Final_HLS/Pankaj%20ji%20Feedback%20Final.m3u8`,
  },
  {
    name: 'Tongpang L Jamir',
    location: 'Nagaland',
    detail: 'State Commissioner for PwD',
    thumbnail: `${TESTIMONIAL_BASE}Thumbnails/Topnag+L+Jamir+Image.webp`,
    video: `${TESTIMONIAL_BASE}Videos/Tongpang%20ji%20Feedback_HLS/Tongpang%20ji%20Feedback.m3u8`,
  },
  {
    name: 'Dr. T Vijay Kumar',
    location: 'Hyderabad',
    detail: 'Head, NIRDPR',
    thumbnail: `${TESTIMONIAL_BASE}Thumbnails/Dr.+T+Vijay+Kumar+Image.webp`,
    video: `${TESTIMONIAL_BASE}Videos/Vijay%20Kumar%20ji%20Feedback_HLS/Vijay%20Kumar%20ji%20Feedback.m3u8`,
  },
]

/* ---------- Collaboration statistics ---------- */

export const COLLABORATION_TITLE = 'Collaboration Statistics'

export const STATE_CARD_PER_VIEW = { 0: 1, 768: 2, 1024: 3 }

const STATE_LOGO_BASE = 'https://d3f1x00603sllf.cloudfront.net/portal-content/'

// Keys match the state names returned by /api/analytics/public/state-summary
export const STATE_LOGOS = {
  india: `${STATE_LOGO_BASE}states/india.webp`,
  'uttar pradesh': `${STATE_LOGO_BASE}states/Uttar_Pradesh.webp`,
  'jammu and kashmir': `${STATE_LOGO_BASE}states/j_k-.webp`,
  'tamil nadu': `${STATE_LOGO_BASE}states/TamilNadu.webp`,
  'west bengal': `${STATE_LOGO_BASE}states/Emblem_of_West_Bengal_(2018-present).webp`,
  maharashtra: `${STATE_LOGO_BASE}states/Maharashtra.webp`,
  kerala: `${STATE_LOGO_BASE}states/Kerala.webp`,
  telangana: `${STATE_LOGO_BASE}states/telangana.webp`,
  haryana: `${STATE_LOGO_BASE}profile_image/Haryana.webp`,
  delhi: `${STATE_LOGO_BASE}states/delhi.webp`,
  bihar: `${STATE_LOGO_BASE}profile_image/Bihar.webp`,
  odisha: `${STATE_LOGO_BASE}states/Odisha+Logo.webp`,
  jharkhand: `${STATE_LOGO_BASE}states/Jharkhand.webp`,
  rajasthan: `${STATE_LOGO_BASE}states/Rajasthan.webp`,
  'madhya pradesh': `${STATE_LOGO_BASE}states/Madhya_Pradesh.webp`,
  'andhra pradesh': `${STATE_LOGO_BASE}states/Andhra_Pradesh.webp`,
  'arunachal pradesh': `${STATE_LOGO_BASE}states/ArunachalPradesh.webp`,
  assam: `${STATE_LOGO_BASE}states/Assam.svg.webp`,
  chattisgarh: `${STATE_LOGO_BASE}states/Chhattisgarh.webp`,
  goa: `${STATE_LOGO_BASE}states/Goa.webp`,
  gujarat: `${STATE_LOGO_BASE}states/Gujarat.webp`,
  'himachal pradesh': `${STATE_LOGO_BASE}states/Himachal_Pradesh_seal.webp`,
  karnataka: `${STATE_LOGO_BASE}states/Karnataka.webp`,
  manipur: `${STATE_LOGO_BASE}states/Manipur.webp`,
  mizoram: `${STATE_LOGO_BASE}states/Mizoram-Logo.webp`,
  meghalaya: `${STATE_LOGO_BASE}states/Meghalay.webp`,
  nagaland: `${STATE_LOGO_BASE}states/Nagaland.webp`,
  punjab: `${STATE_LOGO_BASE}states/Punjab.webp`,
  sikkim: `${STATE_LOGO_BASE}states/Sikkim.webp`,
  tripura: `${STATE_LOGO_BASE}profile_image/Tripura.webp`,
  uttarakhand: `${STATE_LOGO_BASE}states/Uttarakhand.webp`,
  chandigarh: `${STATE_LOGO_BASE}states/Chandigarh.webp`,
  'dadra and nagar haveli and daman and diu': `${STATE_LOGO_BASE}states/Dadra_and_Nagar_Haveli_and_Daman_and_Diu_Police_Log.webp`,
  ladakh: `${STATE_LOGO_BASE}states/Ladakh+Logo.webp`,
  puducherry: `${STATE_LOGO_BASE}states/puducherry.webp`,
  lakshadweep: `${STATE_LOGO_BASE}states/Lakshadweep.webp`,
  'andaman and nicobar': `${STATE_LOGO_BASE}states/andaman.webp`,
}

export const STATE_METRICS = [
  { key: 'pwids', label: "PwID's", Icon: Users, tone: 'from-blue-50 to-white border-blue-100 text-blue-600' },
  { key: 'institutions', label: 'Institutions', Icon: House, tone: 'from-emerald-50 to-white border-emerald-100 text-emerald-600' },
  { key: 'professionals', label: 'Professionals', Icon: BriefcaseBusiness, tone: 'from-violet-50 to-white border-violet-100 text-violet-600' },
  { key: 'parents', label: 'Parents', Icon: Heart, tone: 'from-rose-50 to-white border-rose-100 text-rose-500' },
]
