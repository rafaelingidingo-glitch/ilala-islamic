/**
 * ============================================================================
 *  SITE CONTENT — BLESSEDFIELD SECONDARY SCHOOL
 * ============================================================================
 *  All page content lives here (news, events, staff, departments, streams,
 *  admission steps, fees, FAQs, clubs, facilities, testimonials, gallery).
 *  Replace these arrays with the school's own content — the pages render
 *  whatever is here, so no component code needs to change.
 *  Image URLs below are demo photos; point them at Blessedfield's own photos.
 * ============================================================================
 */
import type { LucideIcon } from 'lucide-react'
import {
  BookOpen,
  Briefcase,
  Calculator,
  FlaskConical,
  Globe2,
  Laptop,
  Music2,
  ScrollText,
  Shield,
  Users,
} from 'lucide-react'

// ---------------------------------------------------------------------------
// IMAGES (High-resolution curated online stock photos from Unsplash)
// ---------------------------------------------------------------------------
export const images = {
  hero: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1920&q=80',
  campusWide: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1920&q=80',
  campus: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1200&q=80',
  classroom: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
  classroomAlt: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=80',
  lab: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
  labAlt: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1200&q=80',
  library: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80',
  libraryAlt: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80',
  sports: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80',
  sportsAlt: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
  students: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80',
  studentsAlt: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
  studentsGroup: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80',
  assembly: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
  building: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=1200&q=80',
  computerLab: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
}

// ---------------------------------------------------------------------------
// NEWS
// ---------------------------------------------------------------------------
export interface NewsItem {
  id: string
  title: string
  excerpt: string
  date: string
  category: string
  image: string
  featured?: boolean
}

export const news: NewsItem[] = [
  {
    id: 'n1',
    title: 'Blessedfield Secondary School Announces Form One Admissions 2027',
    excerpt:
      'Blessedfield Secondary School welcomes students joining Form One in 2027. We welcome both boys and girls from all religious backgrounds to join our peaceful boarding-school environment.',
    date: '2026-02-10',
    category: 'Academics',
    image: images.classroom,
    featured: true,
  },
  {
    id: 'n2',
    title: 'Form Four 2026 Candidates Sit National Examinations',
    excerpt:
      '\u201cMay success be upon you class four 2026 on your National Examinations.\u201d We wish all our Form Four candidates the very best as they sit the CSEE examinations.',
    date: '2026-10-04',
    category: 'Academics',
    image: images.classroomAlt,
  },
  {
    id: 'n3',
    title: 'Welcome to Blessedfield Secondary School 2027',
    excerpt:
      '\u201cA strong foundation today, a brighter future tomorrow. Welcome to Blessedfield Secondary School 2027 — where learning meets care, confidence and excellence.\u201d Applications are now open.',
    date: '2026-09-16',
    category: 'Announcement',
    image: images.campus,
  },
  {
    id: 'n4',
    title: 'Boarding Students Excel in Mid-Term Assessments',
    excerpt:
      'Our boarding (bweni) students recorded strong results in the mid-term assessments, with supervised evening prep supporting their success.',
    date: '2026-03-02',
    category: 'Boarding',
    image: images.students,
  },
  {
    id: 'n5',
    title: 'Open Day for Prospective Parents',
    excerpt:
      'Visit the Blessedfield campus, meet the teachers and learn about our day and boarding options, O-Level subjects and A-Level Arts combinations (HGL, HKL, HGE, HGK).',
    date: '2026-04-10',
    category: 'Admissions',
    image: images.building,
  },
]

// ---------------------------------------------------------------------------
// EVENTS
// ---------------------------------------------------------------------------
export interface EventItem {
  id: string
  title: string
  description: string
  location: string
  time: string
  category: string
  published: boolean
  startDate: string
}

export const events: EventItem[] = [
  {
    id: 'e1',
    title: 'CSEE Mock Examinations (Form 4)',
    description:
      'Form 4 candidates sit mock examinations in preparation for the NECTA Certificate of Secondary Education Examination.',
    location: 'Examination Hall, Blessedfield Campus',
    time: '8:00 AM – 4:00 PM',
    category: 'Examinations',
    published: true,
    startDate: '2026-07-01',
  },
  {
    id: 'e2',
    title: 'Inter-House Sports Day',
    description:
      'Football, volleyball and athletics competitions between the school houses.',
    location: 'School Sports Ground',
    time: '8:00 AM – 4:00 PM',
    category: 'Sports',
    published: true,
    startDate: '2026-02-28',
  },
  {
    id: 'e3',
    title: 'Form Six Graduation Ceremony',
    description:
      'Celebration of the Form Six graduating class with awards and speeches.',
    location: 'Main Hall & Gardens',
    time: '10:00 AM – 2:00 PM',
    category: 'Ceremony',
    published: true,
    startDate: '2026-03-20',
  },
  {
    id: 'e4',
    title: 'Open Day for Prospective Parents',
    description:
      'Visit the campus, meet the teachers and learn about day and boarding options.',
    location: 'Admissions Office, Blessedfield Ward',
    time: '9:00 AM – 3:00 PM',
    category: 'Admissions',
    published: true,
    startDate: '2026-04-10',
  },
  {
    id: 'e5',
    title: 'A-Level Arts Combination Orientation',
    description:
      'Guidance for Form 4 leavers on the Arts combinations HGL, HKL, HGE and HGK for Form 5.',
    location: 'Multipurpose Hall',
    time: '9:00 AM – 12:00 PM',
    category: 'Academics',
    published: true,
    startDate: '2026-01-15',
  },
]
// ---------------------------------------------------------------------------
// STAFF
// ---------------------------------------------------------------------------
export interface StaffMember {
  name: string
  role: string
  department: string
  initials: string
}

export const staff: StaffMember[] = [
  { name: 'Mwalimu Mkuu', role: 'Head of School', department: 'Administration', initials: 'MM' },
  { name: 'Ms. Rehema Omari', role: 'Deputy Head Academics', department: 'Administration', initials: 'RO' },
  { name: 'Mr. Salim Nassor', role: 'Head of Languages', department: 'Languages', initials: 'SN' },
  { name: 'Ms. Zainab Ali', role: 'Head of Humanities', department: 'Humanities', initials: 'ZA' },
  { name: 'Mr. Daudi Thomas', role: 'Head of Sciences', department: 'Sciences', initials: 'DT' },
  { name: 'Mrs. Amina Salim', role: 'Head of Commerce & ICT', department: 'Commerce & Business', initials: 'AS' },
  { name: 'Mr. Kelvin Peter', role: 'Admissions & Boarding Officer', department: 'Administration', initials: 'KP' },
]

// ---------------------------------------------------------------------------
// DEPARTMENTS & SUBJECTS
// ---------------------------------------------------------------------------
export interface Department {
  id: string
  name: string
  icon: LucideIcon
  description: string
  subjects: string[]
}

export const departments: Department[] = [
  {
    id: 'languages',
    name: 'Languages',
    icon: Globe2,
    description:
      'Fluency in English and Kiswahili — the medium of instruction and the national language.',
    subjects: ['English Language', 'Kiswahili'],
  },
  {
    id: 'humanities',
    name: 'Humanities',
    icon: ScrollText,
    description:
      'Civics, History and Geography — building informed and responsible citizens.',
    subjects: ['Civics', 'History', 'Geography'],
  },
  {
    id: 'sciences',
    name: 'Sciences',
    icon: FlaskConical,
    description:
      'Practical, laboratory-based science: Physics, Chemistry, Biology and Basic Mathematics.',
    subjects: ['Physics', 'Chemistry', 'Biology', 'Basic Mathematics'],
  },
  {
    id: 'commerce',
    name: 'Commerce & Business',
    icon: Briefcase,
    description:
      'Practical trade, book-keeping and business skills for future entrepreneurs.',
    subjects: ['Commerce', 'Book-Keeping'],
  },
  {
    id: 'ict',
    name: 'ICT & Computer Studies',
    icon: Laptop,
    description:
      'Digital literacy and computing skills for the modern world.',
    subjects: ['Computer Studies'],
  },
  {
    id: 'a-level-arts',
    name: 'Advanced Level (Arts)',
    icon: BookOpen,
    description:
      'Form 5–6 Arts combinations — HGL, HKL, HGE and HGK — preparing students for university.',
    subjects: ['History', 'Geography', 'Kiswahili', 'English Language'],
  },
]

// ---------------------------------------------------------------------------
// STREAMS / PROGRAMMES
// ---------------------------------------------------------------------------
export interface Stream {
  id: string
  name: string
  forms: string
  summary: string
  combinations: string[]
  image: string
}

export const streams: Stream[] = [
  {
    id: 'o-level',
    name: 'Ordinary Level (Form 1 – 4)',
    forms: 'Form 1 – 4',
    summary:
      'Students follow the Tanzanian national curriculum. Subjects include Civics, History, English, Kiswahili, Geography, Physics, Chemistry, Biology, Basic Mathematics, Bookkeeping, Commerce and Computer Studies, leading to the Certificate of Secondary Education Examination (CSEE) at NECTA Centre S1383.',
    combinations: [
      'Core: Civics, History, English, Kiswahili, Geography, Physics, Chemistry, Biology, Basic Mathematics, Bookkeeping, Commerce, Computer Studies',
      'National examination: CSEE — NECTA Centre S1383',
    ],
    image: images.classroom,
  },
  {
    id: 'a-level',
    name: 'Advanced Level (Form 5 – 6)',
    forms: 'Form 5 – 6',
    summary:
      'Two years of focused Arts study in a chosen combination, preparing students for university and their chosen careers.',
    combinations: [
      'Arts combinations: HGL (History, Geography, Kiswahili Language), HKL (History, Kiswahili, English Language), HGE (History, Geography, Economics), HGK (History, Geography, Kiswahili)',
      'National examination: ACSEE — NECTA Centre S1383',
    ],
    image: images.lab,
  },
]

// ---------------------------------------------------------------------------
// ADMISSIONS
// ---------------------------------------------------------------------------
export interface AdmissionStep {
  step: number
  title: string
  description: string
}

export const admissionSteps: AdmissionStep[] = [
  {
    step: 1,
    title: 'Submit Application',
    description:
      'Apply online in about ten minutes or collect a paper form at the school office. You will instantly receive a reference number to track your application.',
  },
  {
    step: 2,
    title: 'Entrance Assessment',
    description:
      'Applicants sit a written assessment in English and Mathematics. Form 5 applicants are also assessed on their O-Level subject results.',
  },
  {
    step: 3,
    title: 'Family Interview',
    description:
      'A short interview with the student and parents/guardians to discuss attitude, interests and how the school can support the student.',
  },
  {
    step: 4,
    title: 'Offer & Enrolment',
    description:
      'Successful applicants receive an admission letter within two weeks. Enrolment is confirmed by paying the first-term fees and collecting the joining pack.',
  },
]

export const requirementsForm1: string[] = [
  'Completed application form',
  'Copy of birth certificate',
  'Standard Seven (PSLE) results slip',
  'Two recent passport-size photographs',
  'Transfer letter (for students joining mid-year or from another school)',
  'Application fee payment receipt',
]

export const requirementsForm5: string[] = [
  'Completed application form',
  'Copy of birth certificate',
  'CSEE certificate / results slip',
  'School leaving certificate from previous school',
  'Two recent passport-size photographs',
  'Personal statement (half a page)',
  'Application fee payment receipt',
]
// ---------------------------------------------------------------------------
// FEES (indicative — confirm exact amounts with the accounts office)
// ---------------------------------------------------------------------------
export interface FeeRow {
  level: string
  tuition: string
  boarding: string
  other: string
}

export const feeStructure: FeeRow[] = [
  { level: 'Form 1 – 4', tuition: 'TSh 3,000,000', boarding: 'TSh 0', other: 'Uniforms included in fees' },
  { level: 'Form 5 – 6', tuition: 'TSh 3,500,000', boarding: 'TSh 0', other: 'Uniforms included in fees' },
]

// ---------------------------------------------------------------------------
// FAQS
// ---------------------------------------------------------------------------
export interface Faq {
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    question: 'Is Blessedfield Secondary School a boarding school?',
    answer: 'Yes, Blessedfield Secondary School is a co-educational boarding school.',
  },
  {
    question: 'Are boys and girls welcome at the school?',
    answer: 'Yes, Blessedfield Secondary School welcomes both boys and girls from all religious backgrounds.',
  },
  {
    question: 'What curriculum does the school teach?',
    answer: 'The Tanzanian national curriculum for Ordinary Level (Form 1–4) and Advanced Level (Form 5–6).',
  },
  {
    question: 'Is Blessedfield Secondary School registered with NECTA?',
    answer: 'Yes, Blessedfield Secondary School is fully registered with NECTA.',
  },
  {
    question: 'What A-Level combinations are offered?',
    answer: 'Arts combinations: HGL, HKL, HGE and HGK.',
  },
  {
    question: 'What O-Level subjects are offered?',
    answer: 'Civics, History, English, Kiswahili, Geography, Physics, Chemistry, Biology, Basic Mathematics, Bookkeeping, Commerce and Computer Studies.',
  },
  {
    question: 'Where is Blessedfield Secondary School located?',
    answer: 'Blessedfield Secondary School is located in Mataya Village, Kiromo Ward, Bagamoyo District, Pwani Region, Tanzania.',
  },
  {
    question: 'How can I apply for admission?',
    answer: 'Apply online through the Admissions page or visit the school office with the required documents.',
  },
]

// ---------------------------------------------------------------------------
// CLUBS & SOCIETIES
// ---------------------------------------------------------------------------
export interface Club {
  id: string
  name: string
  icon: LucideIcon
  description: string
}

export const clubs: Club[] = [
  {
    id: 'debate',
    name: 'Debate Club',
    icon: ScrollText,
    description: 'Debates and public speaking in English and Kiswahili.',
  },
  {
    id: 'science',
    name: 'Science Club',
    icon: FlaskConical,
    description: 'Weekly experiments, projects and preparation for science fairs.',
  },
  {
    id: 'ict',
    name: 'ICT Club',
    icon: Laptop,
    description: 'Coding, digital skills and preparation for the annual hackathon.',
  },
  {
    id: 'environment',
    name: 'Environment Club',
    icon: Globe2,
    description: 'Tree planting, campus recycling and community clean-up drives.',
  },
  {
    id: 'sports',
    name: 'Sports & Games Club',
    icon: Users,
    description: 'Football, volleyball, athletics and inter-house competitions.',
  },
  {
    id: 'writers',
    name: 'Writers & Journalism Club',
    icon: BookOpen,
    description: 'School magazine, newsletters and creative writing.',
  },
]

export const sportsList: string[] = ['Football', 'Volleyball', 'Athletics', 'Netball', 'Table Tennis']

// ---------------------------------------------------------------------------
// TESTIMONIALS
// ---------------------------------------------------------------------------
export interface Testimonial {
  name: string
  role: string
  quote: string
  initials: string
}

export const testimonials: Testimonial[] = [
  {
    name: 'Form One Parent',
    role: 'Form Six, Arts (HGL)',
    quote: 'The HGL combination opened my eyes to history and geography, and the teachers prepared us well for the ACSEE. I am confident about university.',
    initials: 'BJ',
  },
  {
    name: 'Parent',
    role: 'Parent, Form 2 & Form 4 sons',
    quote: 'Blessedfield Secondary School has been wonderful for our family. The boarding facilities are excellent and the teachers truly care about each student\'s success.',
    initials: 'AS',
  },
  {
    name: 'Teacher',
    role: 'Teacher, Languages Department',
    quote: 'It is rewarding to see students grow in confidence and discover their potential in a supportive, disciplined environment.',
    initials: 'NK',
  },
]

// ---------------------------------------------------------------------------
// FACILITIES
// ---------------------------------------------------------------------------
export interface Facility {
  id: string
  name: string
  description: string
  image: string
}

export const facilities: Facility[] = [
  {
    id: 'labs',
    name: 'Modern Science Laboratories',
    description: 'Fully equipped Physics, Chemistry and Biology laboratories supporting hands-on practical experiments and research.',
    image: images.lab,
  },
  {
    id: 'computer',
    name: 'ICT & Computer Laboratory',
    description: 'High-speed internet workstations with modern software for digital literacy, programming, and online research.',
    image: images.computerLab,
  },
  {
    id: 'library',
    name: 'Academic Resource Library',
    description: 'Over 10,000 reference books, journals, quiet reading halls, and individual study stations.',
    image: images.library,
  },
  {
    id: 'boarding',
    name: 'Modern Boarding Facilities',
    description: 'Secure, comfortable dormitories with resident house parents, study desks, and full healthcare support.',
    image: images.studentsAlt,
  },
  {
    id: 'sports',
    name: 'Sports Ground & Athletics Field',
    description: 'Full-size football pitch, volleyball courts, and running track promoting athletic development and teamwork.',
    image: images.sports,
  },
  {
    id: 'clinic',
    name: 'Health & Wellness Bay',
    description: 'Dedicated first-aid and sick bay staffed by a qualified nurse for prompt medical attention and health checks.',
    image: images.labAlt,
  },
  {
    id: 'classrooms',
    name: 'Spacious Classrooms',
    description: 'Well-ventilated classrooms with ergonomic desks, teaching aids, and optimal student-to-teacher ratios.',
    image: images.classroom,
  },
]

// ---------------------------------------------------------------------------
// PHOTO GALLERY
// ---------------------------------------------------------------------------
export const gallery = [
  { src: images.campus, alt: 'Blessedfield Secondary School campus' },
  { src: images.students, alt: 'Students on campus at Blessedfield Secondary School' },
  { src: images.assembly, alt: 'School assembly at Blessedfield Secondary School' },
  { src: images.labAlt, alt: 'Science practical lesson at Blessedfield Secondary School' },
  { src: images.libraryAlt, alt: 'Library reading hall at Blessedfield Secondary School' },
  { src: images.sportsAlt, alt: 'Sports day at Blessedfield Secondary School' },
  { src: images.classroom, alt: 'Classroom lesson at Blessedfield Secondary School' },
  { src: images.studentsGroup, alt: 'Graduation day at Blessedfield Secondary School' },
]
