import { assetPath } from '../lib/assetPath';
export type PlanId = 'starter' | 'pro' | 'elite'

export interface MembershipPlan {
  id: PlanId
  name: string
  tagline: string
  monthlyPrice: number
  features: string[]
  featured?: boolean
  badge?: string
  accentNote: string
}

export const PLANS: MembershipPlan[] = [
  {
    id: 'starter',
    name: 'STARTER',
    tagline: 'Enter the vault. Build the foundation.',
    monthlyPrice: 999,
    features: ['Gym access', 'Basic equipment', 'Locker access'],
    accentNote: 'For the self-directed athlete',
  },
  {
    id: 'pro',
    name: 'PRO',
    tagline: 'Train with structure. Measure every rep.',
    monthlyPrice: 1799,
    features: [
      'Full gym access',
      'Personal fitness assessment',
      'Group workout sessions',
      'Locker access',
    ],
    featured: true,
    badge: 'MOST CHOSEN',
    accentNote: 'For consistent progression',
  },
  {
    id: 'elite',
    name: 'ELITE',
    tagline: 'Zero compromise. Full concierge performance.',
    monthlyPrice: 2999,
    features: [
      'All Pro benefits',
      'Personal trainer sessions',
      'Nutrition consultation',
      'Priority class booking',
    ],
    accentNote: 'For the relentless',
  },
]

export interface DurationOption {
  months: number
  label: string
  discount: number
  note: string
}

export const DURATIONS: DurationOption[] = [
  { months: 1, label: '1 MONTH', discount: 0, note: 'Flexible' },
  { months: 3, label: '3 MONTHS', discount: 0.1, note: 'SAVE 10%' },
  { months: 6, label: '6 MONTHS', discount: 0.15, note: 'SAVE 15%' },
  { months: 12, label: '12 MONTHS', discount: 0.2, note: 'SAVE 20%' },
]

export function calculateTotal(monthlyPrice: number, months: number, discount: number) {
  return Math.round(monthlyPrice * months * (1 - discount))
}

export const formatINR = (amount: number) =>
  `â‚¹${amount.toLocaleString('en-IN')}`

export type ClassCategory =
  | 'Strength Training'
  | 'HIIT'
  | 'Yoga'
  | 'CrossFit'
  | 'Boxing'
  | 'Functional Training'

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels'

export interface GymClass {
  id: string
  name: string
  category: ClassCategory
  trainerId: string
  trainer: string
  date: string // YYYY-MM-DD
  time: string
  duration: number // minutes
  seats: number
  totalSeats: number
  difficulty: Difficulty
  room: string
  image: string
  description: string
}

function upcomingDate(offsetDays: number): string {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export const formatClassDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return {
    weekday: date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(),
    day: String(d).padStart(2, '0'),
    month: date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
    long: date.toLocaleDateString('en-US', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }),
  }
}

const CLASS_TEMPLATES: Array<{
  name: string
  category: ClassCategory
  trainerId: string
  trainer: string
  dayOffset: number
  time: string
  duration: number
  totalSeats: number
  seats: number
  difficulty: Difficulty
  room: string
  image: string
  description: string
}> = [
  {
    name: 'IRON FOUNDATION',
    category: 'Strength Training',
    trainerId: 'vikram',
    trainer: 'Vikram Rathore',
    dayOffset: 1,
    time: '06:30',
    duration: 60,
    totalSeats: 18,
    seats: 6,
    difficulty: 'All Levels',
    room: 'THE PIT / A',
    image: assetPath('/images/program-strength.jpg'),
    description: 'Progressive barbell work built around compound lifts, strict form, and measurable load increases.',
  },
  {
    name: 'AFTERBURN HIIT',
    category: 'HIIT',
    trainerId: 'meera',
    trainer: 'Meera Kapoor',
    dayOffset: 1,
    time: '18:30',
    duration: 45,
    totalSeats: 20,
    seats: 4,
    difficulty: 'Intermediate',
    room: 'ENGINE ROOM',
    image: assetPath('/images/program-hiit.jpg'),
    description: 'Interval blocks of sled pushes, assault bike sprints and bodyweight conditioning for maximum output.',
  },
  {
    name: 'BREATH & BALANCE',
    category: 'Yoga',
    trainerId: 'ananya',
    trainer: 'Ananya Iyer',
    dayOffset: 2,
    time: '07:30',
    duration: 60,
    totalSeats: 16,
    seats: 9,
    difficulty: 'Beginner',
    room: 'STUDIO 02',
    image: assetPath('/images/program-yoga.jpg'),
    description: 'Controlled mobility flow and breathwork to restore range of motion and sharpen recovery.',
  },
  {
    name: 'FORGE WOD',
    category: 'CrossFit',
    trainerId: 'dev',
    trainer: 'Dev Malhotra',
    dayOffset: 2,
    time: '19:00',
    duration: 60,
    totalSeats: 14,
    seats: 3,
    difficulty: 'Advanced',
    room: 'THE PIT / B',
    image: assetPath('/images/class-crossfit.jpg'),
    description: 'High-intensity functional workouts scaled to your level, coached with precision under the clock.',
  },
  {
    name: 'RINGSIDE BOXING',
    category: 'Boxing',
    trainerId: 'kabir',
    trainer: 'Kabir Sethi',
    dayOffset: 3,
    time: '18:00',
    duration: 50,
    totalSeats: 16,
    seats: 7,
    difficulty: 'All Levels',
    room: 'RINGSIDE',
    image: assetPath('/images/program-boxing.jpg'),
    description: 'Footwork, combinations and heavy bag rounds. Technique first, intensity second.',
  },
  {
    name: 'ATHLETE ENGINE',
    category: 'Functional Training',
    trainerId: 'riya',
    trainer: 'Riya Nair',
    dayOffset: 3,
    time: '07:00',
    duration: 50,
    totalSeats: 15,
    seats: 8,
    difficulty: 'Intermediate',
    room: 'FUNCTIONAL BAY',
    image: assetPath('/images/class-functional.jpg'),
    description: 'Kettlebells, cables and unilateral movement patterns built for real-world strength and stability.',
  },
  {
    name: 'DEADLIFT LAB',
    category: 'Strength Training',
    trainerId: 'vikram',
    trainer: 'Vikram Rathore',
    dayOffset: 4,
    time: '17:30',
    duration: 60,
    totalSeats: 12,
    seats: 5,
    difficulty: 'Intermediate',
    room: 'THE PIT / A',
    image: assetPath('/images/program-strength.jpg'),
    description: 'A focused technical session on hinge mechanics, bracing and pulling strength.',
  },
  {
    name: 'METCON SPRINT',
    category: 'HIIT',
    trainerId: 'meera',
    trainer: 'Meera Kapoor',
    dayOffset: 4,
    time: '19:30',
    duration: 40,
    totalSeats: 20,
    seats: 11,
    difficulty: 'Advanced',
    room: 'ENGINE ROOM',
    image: assetPath('/images/class-hiit.jpg'),
    description: 'Short, brutal 40-minute conditioning block. Leave everything on the floor.',
  },
  {
    name: 'POWER YOGA',
    category: 'Yoga',
    trainerId: 'ananya',
    trainer: 'Ananya Iyer',
    dayOffset: 5,
    time: '08:00',
    duration: 60,
    totalSeats: 16,
    seats: 10,
    difficulty: 'Intermediate',
    room: 'STUDIO 02',
    image: assetPath('/images/program-yoga.jpg'),
    description: 'Strength-building vinyasa sequences with an emphasis on control and joint integrity.',
  },
  {
    name: 'GRIT & GRIND',
    category: 'CrossFit',
    trainerId: 'dev',
    trainer: 'Dev Malhotra',
    dayOffset: 5,
    time: '18:30',
    duration: 60,
    totalSeats: 14,
    seats: 6,
    difficulty: 'All Levels',
    room: 'THE PIT / B',
    image: assetPath('/images/class-crossfit.jpg'),
    description: 'Partner-based functional conditioning with a competitive edge and zero ego.',
  },
  {
    name: 'SPARRING CIRCUIT',
    category: 'Boxing',
    trainerId: 'kabir',
    trainer: 'Kabir Sethi',
    dayOffset: 6,
    time: '19:00',
    duration: 50,
    totalSeats: 12,
    seats: 4,
    difficulty: 'Intermediate',
    room: 'RINGSIDE',
    image: assetPath('/images/program-boxing.jpg'),
    description: 'Controlled partner drills, defensive footwork and conditional bag circuits.',
  },
  {
    name: 'MOVEMENT LAB',
    category: 'Functional Training',
    trainerId: 'riya',
    trainer: 'Riya Nair',
    dayOffset: 6,
    time: '09:00',
    duration: 45,
    totalSeats: 15,
    seats: 12,
    difficulty: 'Beginner',
    room: 'FUNCTIONAL BAY',
    image: assetPath('/images/class-functional.jpg'),
    description: 'Learn the fundamental patterns â€” squat, hinge, push, pull, carry â€” with expert coaching.',
  },
]

export const CLASSES: GymClass[] = CLASS_TEMPLATES.map((c, index) => ({
  ...c,
  id: `cls-${index + 1}`,
  date: upcomingDate(c.dayOffset),
}))

export const CLASS_CATEGORIES: ClassCategory[] = [
  'Strength Training',
  'HIIT',
  'Yoga',
  'CrossFit',
  'Boxing',
  'Functional Training',
]

export interface Trainer {
  id: string
  name: string
  role: string
  specialty: string
  experience: string
  certifications: string[]
  quote: string
  image: string
  index: string
}

export const TRAINERS: Trainer[] = [
  {
    id: 'vikram',
    name: 'VIKRAM RATHORE',
    role: 'HEAD OF STRENGTH',
    specialty: 'Powerlifting & Hypertrophy',
    experience: '11 YRS',
    certifications: ['NSCA-CSCS', 'IPF COACH'],
    quote: 'Strength is not a hobby. It is a skill you earn one honest rep at a time.',
    image: assetPath('/images/trainer-1.jpg'),
    index: '01',
  },
  {
    id: 'meera',
    name: 'MEERA KAPOOR',
    role: 'CONDITIONING LEAD',
    specialty: 'HIIT & Metabolic Performance',
    experience: '8 YRS',
    certifications: ['ACE-CPT', 'PRE/POSTNATAL'],
    quote: 'Comfort is the enemy of adaptation. We train for the life outside these walls.',
    image: assetPath('/images/trainer-2.jpg'),
    index: '02',
  },
  {
    id: 'dev',
    name: 'DEV MALHOTRA',
    role: 'CROSSFIT COACH',
    specialty: 'Functional & Olympic Lifting',
    experience: '9 YRS',
    certifications: ['CF-L3', 'USAW-L2'],
    quote: 'The clock never lies. Neither does the barbell.',
    image: assetPath('/images/trainer-3.jpg'),
    index: '03',
  },
  {
    id: 'ananya',
    name: 'ANANYA IYER',
    role: 'MOVEMENT & RECOVERY',
    specialty: 'Yoga, Mobility & Breathwork',
    experience: '7 YRS',
    certifications: ['RYT-500', 'FRCms'],
    quote: 'Mobility is what lets you keep training for decades, not just seasons.',
    image: assetPath('/images/trainer-4.jpg'),
    index: '04',
  },
  {
    id: 'kabir',
    name: 'KABIR SETHI',
    role: 'COMBAT SPECIALIST',
    specialty: 'Boxing & Striking Conditioning',
    experience: '10 YRS',
    certifications: ['AIBA COACH', 'NASM-PES'],
    quote: 'Footwork first. Everything else is decoration until your base is solid.',
    image: assetPath('/images/trainer-5.jpg'),
    index: '05',
  },
  {
    id: 'riya',
    name: 'RIYA NAIR',
    role: 'PERFORMANCE COACH',
    specialty: 'Functional Strength & Athlete Prep',
    experience: '6 YRS',
    certifications: ['NASM-CES', 'FMS-L2'],
    quote: 'Train the movement, not just the muscle. Your body is one system.',
    image: assetPath('/images/trainer-6.jpg'),
    index: '06',
  },
]

export interface Program {
  id: string
  number: string
  title: string
  subtitle: string
  description: string
  image: string
  category: ClassCategory
  tags: string[]
}

export const PROGRAMS: Program[] = [
  {
    id: 'strength',
    number: '01',
    title: 'STRENGTH & HYPERTROPHY',
    subtitle: 'Build real, transferable strength',
    description:
      'Periodized barbell programming, precise load tracking and a platform built for heavy work.',
    image: assetPath('/images/program-strength.jpg'),
    category: 'Strength Training',
    tags: ['BARBELL', 'PROGRESSIVE OVERLOAD'],
  },
  {
    id: 'hiit',
    number: '02',
    title: 'HIGH OUTPUT CONDITIONING',
    subtitle: 'Engineered to push your ceiling',
    description:
      'Sleds, bikes, rowers and intervals calibrated to improve work capacity without burning you out.',
    image: assetPath('/images/program-hiit.jpg'),
    category: 'HIIT',
    tags: ['METCON', 'ENDURANCE'],
  },
  {
    id: 'yoga',
    number: '03',
    title: 'MOBILITY & RESTORATION',
    subtitle: 'Move better. Train longer.',
    description:
      'Structured mobility protocols and guided breathwork to keep your joints resilient under load.',
    image: assetPath('/images/program-yoga.jpg'),
    category: 'Yoga',
    tags: ['RECOVERY', 'CONTROL'],
  },
  {
    id: 'boxing',
    number: '04',
    title: 'COMBAT CONDITIONING',
    subtitle: 'Technique under pressure',
    description:
      'Boxing mechanics, footwork and bag work that sharpen reflexes and build relentless cardio.',
    image: assetPath('/images/program-boxing.jpg'),
    category: 'Boxing',
    tags: ['BOXING', 'AGILITY'],
  },
]

export interface GalleryItem {
  id: string
  title: string
  category: string
  image: string
  span?: string
}

export const GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    title: 'THE MAIN FLOOR',
    category: 'TRAINING FLOOR',
    image: assetPath('/images/facility-1.jpg'),
  },
  {
    id: 'g2',
    title: 'FREE WEIGHTS ARENA',
    category: 'STRENGTH',
    image: assetPath('/images/facility-2.jpg'),
  },
  {
    id: 'g3',
    title: 'THE RACK ROOM',
    category: 'STRENGTH',
    image: assetPath('/images/facility-3.jpg'),
  },
  {
    id: 'g4',
    title: 'CONDITIONING BAY',
    category: 'CARDIO',
    image: assetPath('/images/facility-4.jpg'),
  },
  {
    id: 'g5',
    title: 'PRIVATE STUDIO',
    category: 'STUDIO',
    image: assetPath('/images/facility-5.jpg'),
  },
  {
    id: 'g6',
    title: 'OLYMPIC PLATFORM',
    category: 'TRAINING FLOOR',
    image: assetPath('/images/facility-6.jpg'),
  },
]

export const GALLERY_CATEGORIES = ['ALL', 'TRAINING FLOOR', 'STRENGTH', 'CARDIO', 'STUDIO']

export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
  memberSince: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'I have trained at five clubs in this city. Ironvault is the only one where the equipment is never waiting, the coaches actually watch your form, and nobody is posing for a photo.',
    name: 'ARJUN MEHTA',
    role: 'PRO MEMBER',
    memberSince: '2023',
  },
  {
    id: 't2',
    quote:
      'Twelve weeks with Vikram and my deadlift went from 90 to 135 kg. The programming is serious, the atmosphere is focused, and the place is spotless.',
    name: 'NEHA SHARMA',
    role: 'ELITE MEMBER',
    memberSince: '2024',
  },
  {
    id: 't3',
    quote:
      'The 6:30 AM HIIT class is the best hour of my day. Small groups, real coaching, zero fluff. I have never been this consistent in my life.',
    name: 'ROHAN DAS',
    role: 'PRO MEMBER',
    memberSince: '2024',
  },
  {
    id: 't4',
    quote:
      'It feels less like a gym and more like a private performance facility. From the recovery zone to the class booking, every detail is considered.',
    name: 'SANA KHAN',
    role: 'ELITE MEMBER',
    memberSince: '2022',
  },
]

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const FAQS: FaqItem[] = [
  {
    id: 'f1',
    question: 'Can I try the club before committing to a membership?',
    answer:
      'Yes. Book a single trial session through our Book Now flow and experience the floor, a coach-led warm-up and a full tour. No pressure, no hard sell.',
  },
  {
    id: 'f2',
    question: 'Are the membership bookings here real payments?',
    answer:
      'No. This website runs a demo booking experience for portfolio purposes. Your selections are saved locally in your browser so you can revisit them, but no payment is taken and no account is charged.',
  },
  {
    id: 'f3',
    question: 'Do I need prior experience to join group classes?',
    answer:
      'Not at all. Every class lists its difficulty level, and our coaches scale movements to your ability. Beginners are welcome in Strength, Yoga and Functional Training sessions.',
  },
  {
    id: 'f4',
    question: 'What is included in a personal fitness assessment?',
    answer:
      'Pro and Elite members receive a one-on-one movement screen, body composition baseline, strength benchmarks and a written training roadmap reviewed every 8 weeks.',
  },
  {
    id: 'f5',
    question: 'Can I freeze or change my membership duration?',
    answer:
      'Memberships can be paused for up to 30 days per year with advance notice. You can also choose 1, 3, 6 or 12-month durations at signup, with savings built into longer terms.',
  },
  {
    id: 'f6',
    question: 'How does priority class booking work for Elite members?',
    answer:
      'Elite members get a 48-hour early booking window before general release, plus guaranteed waitlist placement on sold-out sessions.',
  },
  {
    id: 'f7',
    question: 'What are the club operating hours?',
    answer:
      'Monday to Friday: 5:30 AM â€“ 11:00 PM. Saturday: 7:00 AM â€“ 9:00 PM. Sunday: 8:00 AM â€“ 6:00 PM. Elite members have 24/7 keycard access.',
  },
  {
    id: 'f8',
    question: 'Is parking available on site?',
    answer:
      'Yes â€” complimentary valet and covered basement parking are available for all members, plus secure bicycle storage near the main entrance.',
  },
]

export const STATS = [
  { value: 2400, suffix: '+', label: 'ACTIVE MEMBERS', detail: 'And counting' },
  { value: 28, suffix: '', label: 'CERTIFIED COACHES', detail: 'Full-time staff' },
  { value: 140, suffix: '+', label: 'EQUIPMENT STATIONS', detail: 'Commercial grade' },
  { value: 12, suffix: '', label: 'YEARS OF EXCELLENCE', detail: 'Est. 2014' },
]

