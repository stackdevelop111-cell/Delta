export const CONTACT = {
  phoneDisplay: "097458 52745",
  phoneHref: "tel:+919745852745",
  whatsapp: "https://wa.me/919745852745",
  address:
    "AIWC Building, Broadway Line, Kaduval Canal Rd, Perumbavoor, Kerala 683542",
  shortAddress: "AIWC Building, Broadway Line, Perumbavoor",
  plusCode: "4FCF+MW Perumbavoor, Keralam",
  maps: "https://www.google.com/maps/place/Delta+Academy+The+Prime+Choice/@10.1217251,76.4722296,711m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3b07e25ff99189cd:0xeff347931f48874b!8m2!3d10.1217198!4d76.4748045!16s%2Fg%2F11bw619t61",
  rating: "4.8",
  reviewCount: 267,
};

export type Stage = {
  id: string;
  short: string;
  label: string;
  title: string;
  blurb: string;
  subjects: string[];
  points: string[];
  mode: string;
  image: string;
  imageAlt: string;
};

export const STAGES: Stage[] = [
  {
    id: "primary",
    short: "1–5",
    label: "Classes 1–5",
    title: "A confident beginning",
    blurb:
      "Early years decide how a child feels about learning. We build strong reading, writing and number skills patiently — with plenty of encouragement.",
    subjects: ["Mathematics", "English", "Malayalam", "Hindi", "EVS"],
    points: [
      "Reading fluency and handwriting support",
      "Basic maths built step by step",
      "Homework and exam preparation",
    ],
    mode: "One-to-one & small group",
    image: "/images/interior.jpg",
    imageAlt: "Delta Academy's quiet individual study desks in Perumbavoor",
  },
  {
    id: "middle",
    short: "6–8",
    label: "Classes 6–8",
    title: "Foundations that hold",
    blurb:
      "The middle years add new subjects and new pressure. Our tutors make concepts clear now, so high school never feels like catching up.",
    subjects: [
      "Mathematics",
      "Science",
      "English",
      "Social Science",
      "Malayalam",
      "Hindi",
    ],
    points: [
      "Concept-first teaching, not memorising",
      "Weekly practice and doubt clearing",
      "Study habits that carry forward",
    ],
    mode: "One-to-one & small group",
    image: "/images/hero-learning.jpg",
    imageAlt: "A student working through maths with a tutor in a calm study room",
  },
  {
    id: "sslc",
    short: "9–10",
    label: "Classes 9–10",
    title: "SSLC, without the panic",
    blurb:
      "Focused preparation for Kerala State, CBSE and ICSE boards. Every student gets a clear plan, regular testing and honest feedback.",
    subjects: [
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology",
      "English",
      "Social Science",
      "Malayalam",
      "Hindi",
    ],
    points: [
      "Board pattern question practice",
      "Chapter-wise tests and revision",
      "One-to-one weak-area correction",
    ],
    mode: "One-to-one & exam coaching",
    image: "/images/hero-learning.jpg",
    imageAlt: "A teacher and student working through a maths problem together",
  },
  {
    id: "plus-two",
    short: "11–12",
    label: "Classes 11–12",
    title: "Serious study, personal attention",
    blurb:
      "Higher secondary needs depth. Whether you need Physics, Chemistry, Maths, Biology or Commerce, our specialist sessions keep you moving.",
    subjects: [
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology",
      "Computer Science",
      "Accountancy",
      "English",
    ],
    points: [
      "Specialist subject tutors",
      "Entrance exam foundation support",
      "Flexible early-morning and evening slots",
    ],
    mode: "One-to-one, online & offline",
    image: "/images/senior-study.jpg",
    imageAlt: "A tutor explaining a difficult maths problem one-to-one to a higher secondary student",
  },
];

export const FOCUS_AREAS = [
  "Mathematics",
  "Science",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "Social Science",
  "Malayalam",
  "Hindi",
  "Computer Science",
  "Accountancy",
];

export const FEATURES = [
  {
    icon: "user" as const,
    title: "Truly one-to-one",
    body: "Not a crowded batch with a personal touch on the side. A dedicated teacher, a private desk, and attention that follows your pace.",
  },
  {
    icon: "layers" as const,
    title: "Every subject, one roof",
    body: "Maths, science, languages, social science and commerce. No running between different tuition centres for every subject.",
  },
  {
    icon: "gauge" as const,
    title: "Taught at your pace",
    body: "A student who needs three revisions gets three. A fast learner can move ahead. The plan is built around the student, not the syllabus clock.",
  },
  {
    icon: "clipboard" as const,
    title: "Progress you can see",
    body: "Regular assessments, corrected answers and candid feedback — to students and to parents — so improvement is never a guessing game.",
  },
  {
    icon: "clock" as const,
    title: "Timings that fit",
    body: "Early morning before school, after school, or evening. Weekday and weekend slots are arranged around the student's schedule.",
  },
  {
    icon: "heart" as const,
    title: "A calm, kind room",
    body: "A quiet environment where questions are safe, mistakes are normal, and every student is genuinely welcome.",
  },
];

export const STEPS = [
  {
    number: "01",
    title: "Meet & assess",
    body: "A short, friendly conversation with the student and parent, plus a subject assessment to understand exactly where help is needed.",
  },
  {
    number: "02",
    title: "Build the plan",
    body: "We suggest subjects, sessions per week, a realistic pace and a start date. Fees and timings are shared clearly beforehand.",
  },
  {
    number: "03",
    title: "Learn & progress",
    body: "One-to-one teaching begins. Regular tests, marked work and parent updates show what is improving and what needs more time.",
  },
];

export const REVIEW_TOPICS = [
  "tuition centre",
  "maths tuition",
  "coaching center",
  "physics tuition",
  "one-to-one",
  "science tuition",
];

export const REVIEWS = [
  {
    name: "Meenu P. S.",
    initials: "MP",
    meta: "2 reviews · a month ago",
    rating: 5,
    body: "Excellent one-to-one tuition centre and tuition for all subjects under one roof. Unlike crowded batches, the teacher focuses on each student's weak areas and teaches at their pace.",
    reply:
      "Thank you so much, Meenu, for your kind words and 5-star review! We are thrilled that our one-on-one approach is helping students build confidence.",
  },
  {
    name: "Dhanya V. S.",
    initials: "DV",
    meta: "1 review · 3 months ago",
    rating: 5,
    body: "Initially my son attended online tuition classes but was unable to understand the concepts clearly. After joining Delta Academy for individual classes, he is able to understand classes clearly and is interested to attend. As a parent I am very satisfied with the progress.",
    reply: "Thank you",
  },
  {
    name: "Geethu Sasikumar",
    initials: "GS",
    meta: "3 reviews · a month ago",
    rating: 5,
    body: "Best one-to-one tuition experience. Calm environment for learning and well experienced teachers.",
    reply: "",
  },
];

export const REVIEW_QUOTES = [
  "Calm environment for learning and well experienced teachers.",
  "Best facilities, good coaching.",
  "Delta is great for best maths tuition and best science tuition.",
];

export type StudyPlan = {
  studentClass: string;
  subjects: string[];
  mode: string;
  time: string;
  notes: string;
};

export const LEARNING_MODES = [
  {
    id: "one-to-one",
    label: "One-to-one",
    short: "1:1",
    tagline: "A dedicated teacher, a private desk, your pace.",
    bestFor: "Weak-area correction, board exam prep, confidence building",
    attention: "Full",
    flexibility: "High",
    travel: "In centre",
    peer: false,
  },
  {
    id: "online",
    label: "Online",
    short: "Live",
    tagline: "The same tutor and plan, from home.",
    bestFor: "Revision, travel constraints, flexible evenings",
    attention: "Full",
    flexibility: "Very high",
    travel: "None",
    peer: false,
  },
  {
    id: "small-group",
    label: "Small group",
    short: "2–4",
    tagline: "A tiny, intentional group with shared momentum.",
    bestFor: "Practice, discussion, steady weekly rhythm",
    attention: "Shared",
    flexibility: "Medium",
    travel: "In centre",
    peer: true,
  },
] as const;

export const GOALS = [
  "Exam preparation",
  "Concept clarity",
  "Homework support",
  "Confidence building",
  "Entrance foundation",
  "Language fluency",
] as const;

export const FAQS = [
  {
    q: "Which classes and subjects do you teach?",
    a: "We teach students from Class 1 through Class 12 across all major subjects — Mathematics, Science (Physics, Chemistry, Biology), English, Social Science, Malayalam, Hindi, Computer Science and Accountancy. State, CBSE and ICSE syllabi are all supported.",
  },
  {
    q: "Is every class really one-to-one?",
    a: "Yes. Our primary offering is one-to-one tuition, with a dedicated tutor and a plan built around your child. We also run a few intentionally small group sessions and online individual classes for families who prefer them. We never pack 30 students into a room and call it personal attention.",
  },
  {
    q: "Can classes be taken online?",
    a: "Yes. Online individual tuition is available on request, with the same tutor and the same plan as an in-centre session. Many families use online sessions for revision or when travel is difficult.",
  },
  {
    q: "How do I know if this is right for my child?",
    a: "Start with a free assessment. We meet the student, look at current work and talk about what is difficult. We then suggest a subject-and-session plan. There is no pressure to join on the day.",
  },
  {
    q: "When are you open, and where are you located?",
    a: "We are open Monday to Saturday from 6:30 AM to 8:30 PM, with a limited number of Sunday assessment slots by appointment. The centre is in the AIWC Building on Broadway Line, Kaduval Canal Road, Perumbavoor — close to Kaduval Canal Road and the Perumbavoor town centre.",
  },
  {
    q: "How are fees decided?",
    a: "Fees depend on the class, subject, number of sessions per week and whether the student attends in-centre or online. We share a clear monthly figure before classes begin — no hidden charges and no long lock-in.",
  },
  {
    q: "How do parents get updates on progress?",
    a: "Parents receive regular feedback after assessments and can speak with the tutor at arranged times. If a student is struggling with a specific chapter or skill, we tell you early rather than waiting for the term exam.",
  },
];
