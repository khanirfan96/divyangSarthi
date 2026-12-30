// Optimized copies of remote images, generated into public/img by `npm run images`
// (scripts/optimize-images.mjs). Each entry is resized to every listed width; list the
// display width and its 2x so sharp screens stay crisp. Entries with `raw: true` are copied
// unchanged (SVGs, or files that are already small). Keep this file free of JSX/React
// imports: the Node script imports it directly.

const CDN = 'https://d3f1x00603sllf.cloudfront.net/portal-content'
const TESTIMONIALS = `${CDN}/Testimonials/Thumbnails`

// Keys match the state names returned by /api/analytics/public/state-summary
const STATE_LOGO_URLS = {
  india: `${CDN}/states/india.webp`,
  'uttar pradesh': `${CDN}/states/Uttar_Pradesh.webp`,
  'jammu and kashmir': `${CDN}/states/j_k-.webp`,
  'tamil nadu': `${CDN}/states/TamilNadu.webp`,
  'west bengal': `${CDN}/states/Emblem_of_West_Bengal_(2018-present).webp`,
  maharashtra: `${CDN}/states/Maharashtra.webp`,
  kerala: `${CDN}/states/Kerala.webp`,
  telangana: `${CDN}/states/telangana.webp`,
  haryana: `${CDN}/profile_image/Haryana.webp`,
  delhi: `${CDN}/states/delhi.webp`,
  bihar: `${CDN}/profile_image/Bihar.webp`,
  odisha: `${CDN}/states/Odisha+Logo.webp`,
  jharkhand: `${CDN}/states/Jharkhand.webp`,
  rajasthan: `${CDN}/states/Rajasthan.webp`,
  'madhya pradesh': `${CDN}/states/Madhya_Pradesh.webp`,
  'andhra pradesh': `${CDN}/states/Andhra_Pradesh.webp`,
  'arunachal pradesh': `${CDN}/states/ArunachalPradesh.webp`,
  assam: `${CDN}/states/Assam.svg.webp`,
  chattisgarh: `${CDN}/states/Chhattisgarh.webp`,
  goa: `${CDN}/states/Goa.webp`,
  gujarat: `${CDN}/states/Gujarat.webp`,
  'himachal pradesh': `${CDN}/states/Himachal_Pradesh_seal.webp`,
  karnataka: `${CDN}/states/Karnataka.webp`,
  manipur: `${CDN}/states/Manipur.webp`,
  mizoram: `${CDN}/states/Mizoram-Logo.webp`,
  meghalaya: `${CDN}/states/Meghalay.webp`,
  nagaland: `${CDN}/states/Nagaland.webp`,
  punjab: `${CDN}/states/Punjab.webp`,
  sikkim: `${CDN}/states/Sikkim.webp`,
  tripura: `${CDN}/profile_image/Tripura.webp`,
  uttarakhand: `${CDN}/states/Uttarakhand.webp`,
  chandigarh: `${CDN}/states/Chandigarh.webp`,
  'dadra and nagar haveli and daman and diu': `${CDN}/states/Dadra_and_Nagar_Haveli_and_Daman_and_Diu_Police_Log.webp`,
  ladakh: `${CDN}/states/Ladakh+Logo.webp`,
  puducherry: `${CDN}/states/puducherry.webp`,
  lakshadweep: `${CDN}/states/Lakshadweep.webp`,
  'andaman and nicobar': `${CDN}/states/andaman.webp`,
}
export const STATE_LOGO_WIDTH = 96 // shown in a ~40px tile
export const STATE_LOGO_KEYS = Object.keys(STATE_LOGO_URLS)
export const stateLogoName = (key) => `state-${key.replace(/\s+/g, '-')}`

export const IMAGE_SOURCES = {
  'banner-13': { url: `${CDN}/banner/Banner13_1.webp`, widths: [640, 960, 1320] },
  'banner-14': { url: `${CDN}/banner/Banner14.webp`, widths: [640, 960, 1320] },
  'banner-15': { url: `${CDN}/banner/Banner15_1.webp`, widths: [640, 960, 1320] },
  'banner-16': { url: `${CDN}/banner/Banner+16_1.webp`, widths: [640, 960, 1320] },
  'banner-17': { url: `${CDN}/banner/Banner+17_1.webp`, widths: [640, 960, 1320] },
  'banner-18': { url: `${CDN}/banner/Banner+18_1.webp`, widths: [640, 960, 1320] },
  'pm-image': { url: `${CDN}/banner/PM-Image.webp`, widths: [420, 840] },
  'intro-poster': { url: `${CDN}/about-us/Intro-Image-2.webp`, widths: [640, 792] },
  'logo-ashoka': { url: 'https://divyangsarthi.in/assets/ashoka-chakra-D3JyIrez.webp', widths: [60, 100] },
  'logo-divyang-sarthi': { url: `${CDN}/logos/Divyang-Sarthi-Blue-Logo.webp`, widths: [200, 400] },
  'logo-manuu': { url: `${CDN}/logos/manuu_logo.webp`, widths: [200, 400] },
  'logo-white': { url: `${CDN}/logos/White-Logo.webp`, widths: [160, 320] },
  'stakeholder-meity': { url: `${CDN}/Stakeholders/ministry.webp`, widths: [192] },
  'stakeholder-depwd': { url: `${CDN}/Stakeholders/depwd.webp`, widths: [192] },
  'stakeholder-niepid': { url: `${CDN}/Stakeholders/NIEPID_Logo.webp`, widths: [192] },
  'stakeholder-parivaar': { url: `${CDN}/Stakeholders/parivar.webp`, widths: [192] },
  'stakeholder-sneh': { url: `${CDN}/Stakeholders/Sneh_logo.webp`, widths: [192] },
  'stakeholder-jaivakeel': { url: `${CDN}/Stakeholders/jaivakeel.webp`, widths: [192] },
  'stakeholder-nimhans': { url: `${CDN}/Stakeholders/NIMHNS.webp`, widths: [192] },
  'stakeholder-tnt': { url: `${CDN}/Stakeholders/tnt.webp`, widths: [192] },
  'stakeholder-rci': { url: `${CDN}/Stakeholders/rci.webp`, widths: [192] },
  'stakeholder-alimco': { url: `${CDN}/Stakeholders/alimco.webp`, widths: [192] },
  'stakeholder-niepmd': { url: `${CDN}/Stakeholders/niepmd-logo.webp`, widths: [192] },
  'logo-udid': { url: `${CDN}/logos/UDID-Logo.webp`, widths: [192] },
  // 1080x1920 originals, shown ~280px wide inside the expert cards
  'expert-ganesh': { url: `${TESTIMONIALS}/Sri+Ganesh+Sheregar+Image.webp`, widths: [320, 640] },
  'expert-pankaj': { url: `${TESTIMONIALS}/Dr.+Pankaj+Maru+Image.webp`, widths: [320, 640] },
  'expert-tongpang': { url: `${TESTIMONIALS}/Topnag+L+Jamir+Image.webp`, widths: [320, 640] },
  'expert-vijay': { url: `${TESTIMONIALS}/Dr.+T+Vijay+Kumar+Image.webp`, widths: [320, 640] },
  // Hashed file names on divyangsarthi.in change on every redeploy, so keep local copies
  'how-it-works-bg': { url: 'https://divyangsarthi.in/assets/Frame-nE2TBRc_.png', raw: true },
  'how-it-works-process': { url: 'https://divyangsarthi.in/assets/process-9fPfTqb1.svg', raw: true },
  // About Divyang-SARTHI: the features diagram (a 437 KiB SVG with embedded pictures; WebP is far smaller)
  // and the stack-of-books picture in the page banner
  'about-features': { url: 'https://divyangsarthi.in/assets/features-CZzdAATn.svg', widths: [640, 1245] },
  'page-banner-books': { url: 'https://divyangsarthi.in/assets/herobanner1-BUmt1c3D.png', raw: true },
  // Contact Us: person-at-a-desk picture beside the intro (500x384)
  'contact-art': { url: 'https://divyangsarthi.in/assets/banner-image1-3uU8hQvO.png', widths: [180, 360] },
  // About Divyang-SARTHI carousel: 1200x600 collages of 2-3 photos each (see ABOUT_PHOTO_SLIDES)
  ...Object.fromEntries(Array.from({ length: 9 }, (_, i) => [`about-photo-${i + 1}`, { url: `${CDN}/about-us/About_${i + 1}_2.webp`, widths: [640, 1200] }])),
  // About MANUU carousel (1349x500 each)
  'manuu-campus': { url: `${CDN}/manuu/manuu.webp`, widths: [640, 1349] },
  'manuu-department': { url: `${CDN}/manuu/department.webp`, widths: [640, 1349] },
  ...Object.fromEntries(STATE_LOGO_KEYS.map((key) => [stateLogoName(key), { url: STATE_LOGO_URLS[key], widths: [STATE_LOGO_WIDTH] }])),
}

export const imagePath = (name, width) => `/img/${name}-${width}.webp`
export const rawImagePath = (name) => `/img/${name}.${IMAGE_SOURCES[name].url.split('.').pop()}`

// { src, srcSet } for an <img>; pair it with a `sizes` attribute that matches the layout.
export function responsiveImage(name) {
  const { widths } = IMAGE_SOURCES[name]
  return {
    src: imagePath(name, widths[widths.length - 1]),
    srcSet: widths.map((w) => `${imagePath(name, w)} ${w}w`).join(', '),
  }
}
