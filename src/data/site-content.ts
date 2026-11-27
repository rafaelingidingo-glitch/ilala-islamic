/**
 * ============================================================================
 *  SITE CONTENT — MZINGA SECONDARY SCHOOL (MZINGA HIGH SCHOOL)
 * ============================================================================
 *  All page content lives here (news, events, staff, departments, streams,
 *  admission steps, fees, FAQs, clubs, facilities, testimonials, gallery).
 *  Replace these arrays with the school's own content — the pages render
 *  whatever is here, so no component code needs to change.
 *  Image URLs below are demo photos; point them at Mzinga's own photos.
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
// IMAGES (demo photos — replace with Mzinga's own)
// ---------------------------------------------------------------------------
export const images = {
  hero: 'https://cdn.jsdelivr.net/gh/rafaelingidingo-glitch/ilala-islamic@main/hero-blessedfield.jpg',  // Online hero image for faster rendering
  campusWide: 'https://cdn.jsdelivr.net/gh/rafaelingidingo-glitch/ilala-islamic@main/campus-wide-blessedfield.jpg',  // Online campus image for faster rendering
  campus: 'https://cdn.jsdelivr.net/gh/rafaelingidingo-glitch/ilala-islamic@main/campus-blessedfield.jpg',  // Online main building image for faster rendering
  classroom: 'https://cdn.jsdelivr.net/gh/rafaelingidingo-glitch/ilala-islamic@main/classroom-blessedfield.jpg',  // Online classroom image for faster rendering
  classroomAlt: 'https://cdn.jsdelivr.net/gh/rafaelingidingo-glitch/ilala-islamic@main/classroom2-blessedfield.jpg',  // Online classroom alt image for faster rendering
  lab: 'https://cdn.jsdelivr.net/gh/rafaelingidingo-glitch/ilala-islamic@main/science-lab-blessedfield.jpg',  // Online science lab image for faster rendering
  labAlt: 'https://cdn.jsdelivr.net/gh/rafaelingidingo-glitch/ilala-islamic@main/lab-alt-blessedfield.jpg',  // Online lab alt image for faster rendering
  library: 'https://cdn.jsdelivr.net/gh/rafaelingidingo-glitch/ilala-islamic@main/library-blessedfield.jpg',  // Online library image for faster rendering
  libraryAlt: 'https://cdn.jsdelivr.net/gh/rafaelingidingo-glitch/ilala-islamic@main/library-alt-blessedfield.jpg',  // Online library alt image for faster rendering
  sports: 'https://cdn.jsdelivr.net/gh/rafaelingidingo-glitch/ilala-islamic@main/sports-blessedfield.jpg',  // Online sports image for faster rendering
  sportsAlt: 'https://cdn.jsdelivr.net/gh/rafaelingidingo-glitch/ilala-islamic@main/sports-alt-blessedfield.jpg',  // Online sports alt image for faster rendering
  students: 'https://cdn.jsdelivr.net/gh/rafaelingidingo-glitch/ilala-islamic@main/students-blessedfield.jpg',  // Online students image for faster rendering
  studentsAlt: 'https://cdn.jsdelivr.net/gh/rafaelingidingo-glitch/ilala-islamic@main/students2-blessedfield.jpg',  // Online students alt image for faster rendering
  studentsGroup: 'https://cdn.jsdelivr.net/gh/rafaelingidingo-glitch/ilala-islamic@main/studentsgroup-blessedfield.jpg',  // Online students group image for faster rendering
  assembly: 'https://cdn.jsdelivr.net/gh/rafaelingidingo-glitch/ilala-islamic@main/assembly-blessedfield.jpg',  // Online assembly image for faster rendering
  building: 'https://cdn.jsdelivr.net/gh/rafaelingidingo-glitch/ilala-islamic@main/main-building-blessedfield.jpg',  // Online main building image for faster rendering
  computerLab: 'https://cdn.jsdelivr.net/gh/rafaelingidingo-glitch/ilala-islamic@main/computer-lab-blessedfield.jpg',  // Online computer lab image for faster rendering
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
    title: 'Mzinga Secondary School Posts Strong 2025 NECTA Results',
    excerpt:
      'Our Form Four candidates posted strong results in the 2025 Certificate of Secondary Education Examination at NECTA Centre S1383 — CSEE 2025 recorded a 100% pass rate, with 56 of 58 candidates passing. This reflects the commitment of our students, teachers and parents.',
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
    title: 'Welcome to Mzinga Schools 2027',
    excerpt:
      '\u201cA strong foundation today, a brighter future tomorrow. Welcome to Mzinga Schools 2027 — where learning meets care, confidence and excellence.\u201d Applications are now open.',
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
      'Visit the Mzinga campus, meet the teachers and learn about our day and boarding options, O-Level subjects and A-Level Arts combinations (HGL, HKL, HGE, HGK).',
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
    location: 'Examination Hall, Mzinga Campus',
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
    location: 'Admissions Office, Mzinga Ward',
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
  { name: 'Mr. Juma Mzinga', role: 'Head of School', department: 'Administration', initials: 'JM' },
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
    name: 'Peaceful Learning Environment',
    description: 'A calm and supportive environment that allows students to concentrate on their studies.',
    image: images.lab,
  },
  {
    id: 'computer',
    name: 'Boarding Facilities',
    description: 'A boarding-school environment designed to support students\' learning and daily development.',
    image: images.computerLab,
  },
  {
    id: 'library',
    name: 'Inclusive Education',
    description: 'We welcome boys and girls from all religious backgrounds.',
    image: images.library,
  },
  {
    id: 'boarding',
    name: 'Boarding Facilities',
    description: 'A boarding-school environment designed to support students\' learning and daily development.',
    image: images.students,
  },
  {
    id: 'sports',
    name: 'Academic Development',
    description: 'Encouraging students to unlock their potential and work towards academic success.',
    image: images.sports,
  },
  {
    id: 'clinic',
    name: 'Discipline and Personal Growth',
    description: 'Supporting students in developing responsibility, confidence, and positive values.',
    image: images.labAlt,
  },
  {
    id: 'classrooms',
    name: 'Supportive School Community',
    description: 'A school environment where students are encouraged to grow and succeed together.',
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
