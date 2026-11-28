/**
 * ============================================================================
 *  SCHOOL WEBSITE TEMPLATE — CENTRAL CONFIGURATION
 * ============================================================================
 *  This is the ONLY file a school needs to edit to rebrand the website.
 *  Everything below (name, motto, colors, contact details, stats) is applied
 *  site-wide automatically — no need to touch any component code.
 *
 *  HOW TO CUSTOMIZE FOR A NEW SCHOOL:
 *    1. Update `identity`  -> school name, motto, description
 *    2. Update `theme`     -> brand colors (applied site-wide via CSS vars)
 *    3. Update `contact`   -> address, phone, email, social links
 *    4. Update `stats`     -> headline numbers shown on the home page
 *    5. Replace sample content in `src/data/site-content.ts`
 *    6. Swap image URLs    -> point them at the school's own photos
 *    7. VERIFY BEFORE DEPLOY: founding year, application fee, admin password
 * ============================================================================
 */

/** Pages available in the site navigation (single-page app routing). */
export type PageId =
  | 'home'
  | 'about'
  | 'academics'
  | 'admissions'
  | 'news'
  | 'student-life'
  | 'contact'
  | 'admin'

export interface NavItem {
  id: PageId
  label: string
}

export interface StatItem {
  value: string
  label: string
}

export const schoolConfig = {
  // ---------------------------------------------------------------------------
  // 1. SCHOOL IDENTITY
  // ---------------------------------------------------------------------------
  identity: {
    name: 'Blessedfield Secondary School',
    shortName: 'Blessedfield',
    initials: 'BFS',
    motto: 'Education For Success — Unlocking Potential, Together.',
    tagline:
      'Welcome to Blessedfield Secondary School — a co-educational boarding school dedicated to nurturing students\' academic excellence, discipline, confidence, and personal development.',
    established: 2010,
    type:
      'Co-Educational Boarding Secondary School — Forms 1–6, welcoming students from all religious backgrounds.',
    description:
      'Blessedfield Secondary School is a co-educational boarding school located in Mataya Village, Kiromo Ward, Bagamoyo District, Pwani Region, Tanzania. We welcome both boys and girls from all religious backgrounds. Our mission is to provide a peaceful, supportive, and disciplined learning environment where every student can discover their potential and prepare for a successful future.',
  },

  // ---------------------------------------------------------------------------
  // 2. THEME — colours taken from the school logo (public/logo.jpg): gold,
  //  charcoal and silver. Change these hex values and the entire site re-colors.
  // ---------------------------------------------------------------------------
  theme: {
    primary: '#1455A0', // main brand blue (buttons, links, highlights)
    primaryDark: '#0B2345', // darker blue (hover states, heading accents)
    navy: '#0B2345', // deep navy (top bar, footer, hero overlay)
    tint: '#EAF3FC', // very light blue (section backgrounds)
    tintStrong: '#F0F8FF', // lighter blue (badges, chips, borders)
    ring: '#3478C7', // focus ring blue
    accent: '#3478C7', // accent blue (gradient details)
  },

  // ---------------------------------------------------------------------------
  // 3. CONTACT INFORMATION
  // ---------------------------------------------------------------------------
  contact: {
    address: 'Mataya Village',
    city: 'Kiromo Ward',
    postal: 'Bagamoyo District',
    phone: '+255 670 889 962',
    phoneAlt: '',
    whatsapp: '255670889962',
    email: 'admissions@blessedfield-secondary.co.tz',
    admissionsEmail: 'admissions@blessedfield-secondary.co.tz',
    officeHours: 'Monday – Friday: 8:00 AM – 4:30 PM, Sat: 8:00 AM – 1:00 PM',
    officeHoursWeekend: 'Sunday: Closed',
    mapUrl:
      'https://maps.google.com/?q=Mataya+Village+Kiromo+Ward+Bagamoyo+District+Pwani+Region+Tanzania',
    social: {
      instagram: 'https://www.instagram.com/blessedfield_secondary_school/',
    } as Record<string, string>,
  },

  // ---------------------------------------------------------------------------
  // 4. HEADLINE STATS (home page stat band)
  // ---------------------------------------------------------------------------
  stats: [
    { value: 'Forms 1–6', label: 'Secondary Forms' },
    { value: 'Co-Educational', label: 'Boys & Girls Welcome' },
    { value: 'Boarding', label: 'Boarding Available' },
    
    
  ] as StatItem[],

  // ---------------------------------------------------------------------------
  // 5. NAVIGATION (order shown in header & footer)
  // ---------------------------------------------------------------------------
  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'academics', label: 'Academics' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'news', label: 'News & Events' },
    { id: 'student-life', label: 'Student Life' },
    { id: 'contact', label: 'Contact' },
  ] as NavItem[],

  // ---------------------------------------------------------------------------
  // 6. ONLINE ADMISSIONS
  //    Controls the online application form on the Admissions page and the
  //    applicant status tracker. Turn `onlineApplicationsOpen` off to close
  //    intake (the form shows a "closed" notice) without touching code.
  // ---------------------------------------------------------------------------
  admissions: {
    /** Master switch for the online application form. */
    onlineApplicationsOpen: true,
    /** Academic year applicants are applying to join. */
    intakeYear: 2026,
    /** Application window (shown to parents as guidance). */
    opensOn: '2026-01-05',
    closesOn: '2026-09-30',
    /** Non-refundable application processing fee, shown before submission. */
    applicationFee: 'TZS 10,000', // TODO: confirm actual application fee
    /** Classes open for online application (Select options in the form). */
    classesOffered: ['Form 1', 'Form 2', 'Form 3', 'Form 4', 'Form 5', 'Form 6'],
    /** Reference-number prefix, e.g. `MHS-2026-0001`. */
    referencePrefix: 'BFS',
  },

  // ---------------------------------------------------------------------------
  // 7. ADMIN PANEL (Phase 2)
  //    Staff manage news, events, staff directory and contact messages at the
  //    `/admin` view (or via the "Staff Login" link in the footer).
  //    CHANGE the password and secret before deploying for a real school!
  // ---------------------------------------------------------------------------
  admin: {
    /** Login password for the admin panel. */
    password: 'blessedfield123', // TODO: change before deploying for a real school
    /** Secret used to sign session cookies — set a long random string. */
    secret: 'blessedfield-secondary-template-change-me-in-production',
    /** Display name shown in the admin top bar. */
    label: 'Blessedfield Secondary School Administrator',
  },
}

export type SchoolConfig = typeof schoolConfig

/** Convenience: get a page label from its id. */
export function pageLabel(id: PageId): string {
  return schoolConfig.navigation.find((n) => n.id === id)?.label ?? 'Home'
}
