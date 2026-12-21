export interface ModuleItem {
  number: string;
  title: string;
  track: 'Engineering & Product' | 'Automation & Agents' | 'Growth & Venture';
  summary: string;
  deliverables: string[];
}

export interface ShowcaseCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  modulesCovered: string[];
  description: string;
  outcomes: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface TimelineStep {
  step: string;
  title: string;
  description: string;
  highlighted?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const VEDANCO_BRAND = {
  name: 'VEDANCO SCHOOL OF STUDIES',
  shortName: 'VEDANCO',
  subName: 'School of Studies',
  tagline: 'Every Dream Deserves a Chance.',
  operatorNote: 'All programs, operations, and services are managed and operated by Vedanco.',
  website: 'https://vedancoschool.com',
  instagram: 'https://www.instagram.com/vedancoschool',
  instagramHandle: '@vedancoschool',
  admissionsEmail: 'admissions@vedancoschool.com',
  infoEmail: 'info@vedancoschool.com',
  whatsappNumber: '919510774987',
  whatsappDisplay: '+91 95107 74987',
  location: 'Gandhinagar · Live Online Programs',
  course: {
    title: 'AI Practical Training',
    statusLabel: 'Single Active Program',
    fee: '₹5,999',
    duration: '2 Months',
    mode: 'Live Online',
    modulesCount: '10 Structured Curriculum Modules',
    projectsCount: '10+ Practical Projects',
    mentorship: '1 Year Mentorship',
    summary:
      'Hands-on, mentor-guided practical training covering modern AI engineering, automation, product building, and independent career skills.',
    disclaimer:
      'Admission to AI Practical Training is processed through our official admission enquiry review. Submitting an enquiry registers your interest and does not constitute a guarantee of admission, placement, or earnings.',
  },
} as const;

export const HERO_META_ITEMS = [
  { label: 'Duration', value: '2 Months' },
  { label: 'Course Fee', value: '₹5,999' },
  { label: 'Training Mode', value: 'Live Online' },
  { label: 'Continued Support', value: '1 Year Mentorship' },
];

export const FIVE_STEP_FRAMEWORK: TimelineStep[] = [
  {
    step: 'Step 1',
    title: 'Selecting High-Demand AI Services Businesses Pay For',
    description:
      'Identify profitable business problems where companies urgently need AI solutions — instead of wasting months on disconnected tutorials.',
  },
  {
    step: 'Step 2',
    title: 'Building AI Web, App & SaaS Products (Modules 01–03)',
    description:
      'Ship responsive AI-powered websites, interactive AI web apps, and multi-feature AI SaaS products step-by-step in Live Online sessions.',
  },
  {
    step: 'Step 3',
    title: 'Engineering AI Call Agents & Automation (Modules 04–05)',
    description:
      'Build automated AI voice call agents and connected workflow automations that handle customer enquiries, bookings, and repetitive tasks.',
  },
  {
    step: 'Step 4',
    title: 'Positioning With AI Marketing & Personal Branding (Modules 06–07)',
    description:
      'Combine AI-assisted marketing campaigns with authentic personal branding so businesses see you as a trusted AI builder.',
  },
  {
    step: 'Step 5',
    title: 'Freelancing, AI Agency & Client Acquisition + 1 Year Mentorship',
    description:
      'Package your 10+ Practical Projects into client offers, master Sales & Client Acquisition (Modules 08–10), and grow with 1 full Year of Mentorship support.',
    highlighted: true,
  },
];

export const INSTITUTIONAL_PILLARS = [
  {
    title: 'Practical Training',
    description:
      'Structured, hands-on instruction focused on building real capabilities rather than passive theory.',
  },
  {
    title: 'Real-World Projects',
    description:
      'Learners work through 10+ applied builds and deliverables that mirror modern industry workflows.',
  },
  {
    title: '1 Year Mentorship',
    description:
      'Continued mentor-guided support to help individuals build clarity, confidence, and independent problem-solving habits.',
  },
  {
    title: 'Career & Venture Support',
    description:
      'Guidance oriented toward career readiness, freelancing, AI agency building, and professional positioning.',
  },
];

export const LEARNING_OUTCOMES = [
  'High-demand AI skills and practical services businesses actively pay for (Web, Apps, SaaS, Call Agents & Automation)',
  'How to build & ship 10+ Practical Projects step-by-step without getting stuck in months of passive theory',
  'How to identify profitable business use-cases and package your AI builds into client-ready freelance services',
  'Where to find businesses and clients ready to hire skilled AI freelancers and boutique AI agencies',
  'How to position yourself with AI Marketing and Personal Branding so clients trust your expertise',
  'Structured Sales & Client Acquisition systems to pitch, close, and retain clients with 1 Year Mentorship support',
];

export const CAPABILITY_SHOWCASES: ShowcaseCard[] = [
  {
    id: 'agents',
    badge: 'Modules 04 – 05 · Automation & Agents',
    title: 'AI Call Agents & Business Automation',
    subtitle: 'Automated voice agents & connected AI workflows.',
    modulesCovered: ['AI Call Agents', 'AI Automation'],
    description:
      'Create AI-powered voice calling agents and automated workflows for customer support, lead qualification, appointment booking, and daily business operations.',
    outcomes: [
      'Conversational AI Call Agent scripting & flow design',
      'Automated lead capture, CRM routing & notifications',
      'End-to-end AI workflow orchestration for clients',
    ],
    imageUrl: '/images/showcase-agents.svg',
    imageAlt: 'AI Call Agents and Business Automation 3D Illustration',
  },
  {
    id: 'engineering',
    badge: 'Modules 01 – 03 · Engineering & Product',
    title: 'AI-Powered Websites, Apps & SaaS',
    subtitle: 'Ship modern digital products businesses pay for.',
    modulesCovered: ['AI Web Development', 'AI App Development', 'AI SaaS Development'],
    description:
      'Design and build high-converting AI websites, custom AI utility applications, and scalable AI SaaS products with hands-on practical builds.',
    outcomes: [
      'Responsive AI-powered websites & landing pages',
      'Custom AI web applications & API integrations',
      'Multi-feature AI SaaS product architecture',
    ],
    imageUrl: '/images/showcase-webapps.svg',
    imageAlt: 'AI Web, App, and SaaS Development 3D Illustration',
  },
  {
    id: 'growth',
    badge: 'Modules 06 – 10 · Growth, Freelancing & Agency',
    title: 'AI Marketing, Branding & Agency Growth',
    subtitle: 'Turn practical AI builds into freelance & agency clients.',
    modulesCovered: [
      'AI Marketing',
      'Personal Branding',
      'Freelancing',
      'AI Agency Building',
      'Sales & Client Acquisition',
    ],
    description:
      'Build AI-powered marketing assets, grow your personal brand, package freelance/agency offers, and apply structured sales & client acquisition systems.',
    outcomes: [
      'AI Marketing campaigns & Personal Branding systems',
      'Freelancing service offers & AI Agency Building setup',
      'Sales & Client Acquisition playbooks + 1 Year Mentorship',
    ],
    imageUrl: '/images/showcase-growth.svg',
    imageAlt: 'AI Marketing, Branding, and Agency Growth 3D Illustration',
  },
];

export const CURRICULUM_MODULES: ModuleItem[] = [
  {
    number: '01',
    title: 'AI Web Development',
    track: 'Engineering & Product',
    summary: 'Build modern, responsive websites accelerated by AI design and code workflows.',
    deliverables: ['Responsive landing page project', 'Interactive UI components & deployment'],
  },
  {
    number: '02',
    title: 'AI App Development',
    track: 'Engineering & Product',
    summary: 'Develop functional AI-powered web applications integrating APIs and user workflows.',
    deliverables: ['Interactive AI utility app', 'Prompt & response handling architecture'],
  },
  {
    number: '03',
    title: 'AI SaaS Development',
    track: 'Engineering & Product',
    summary: 'Architect scalable Software-as-a-Service products with structured AI capabilities.',
    deliverables: ['SaaS product prototype', 'Multi-step user & data workflow'],
  },
  {
    number: '04',
    title: 'AI Call Agents',
    track: 'Automation & Agents',
    summary: 'Design and configure conversational AI voice agents for real business communication.',
    deliverables: ['Inbound/outbound call flow design', 'Prompted voice agent workflow'],
  },
  {
    number: '05',
    title: 'AI Automation',
    track: 'Automation & Agents',
    summary: 'Connect apps, triggers, and AI processing into reliable end-to-end automations.',
    deliverables: ['Automated business pipeline', 'Trigger-action workflow integration'],
  },
  {
    number: '06',
    title: 'AI Marketing',
    track: 'Growth & Venture',
    summary: 'Apply AI workflows to research audiences, draft campaigns, and produce marketing assets.',
    deliverables: ['AI campaign blueprint', 'Conversion-focused copy & creative assets'],
  },
  {
    number: '07',
    title: 'Personal Branding',
    track: 'Growth & Venture',
    summary: 'Establish an authentic digital presence showcasing your projects and expertise.',
    deliverables: ['Personal positioning framework', 'Portfolio & content system'],
  },
  {
    number: '08',
    title: 'Freelancing',
    track: 'Growth & Venture',
    summary: 'Transition from learner to independent practitioner with structured freelance workflows.',
    deliverables: ['Service offer sheet', 'Client proposal & delivery checklist'],
  },
  {
    number: '09',
    title: 'AI Agency Building',
    track: 'Growth & Venture',
    summary: 'Understand how to organize services, systems, and fulfillment as a boutique AI agency.',
    deliverables: ['Agency service stack', 'Standardized client onboarding process'],
  },
  {
    number: '10',
    title: 'Sales & Client Acquisition',
    track: 'Growth & Venture',
    summary: 'Master ethical outreach, discovery calls, value articulation, and client closing.',
    deliverables: ['Outreach playbook & scripts', 'Discovery call & proposal structure'],
  },
];

export const ROADMAP_PHASES = [
  {
    phase: 'Month 1 · Weeks 1–4',
    title: 'Engineering, Product & Automation Foundation',
    focus: 'Modules 01 – 05',
    points: [
      'Master AI Web, AI App & AI SaaS Development through guided live builds',
      'Build functional AI Call Agents and automated business workflows',
      'Complete first wave of hands-on practical projects for your portfolio',
    ],
  },
  {
    phase: 'Month 2 · Weeks 5–8',
    title: 'Growth, Freelancing, Agency & Client Acquisition',
    focus: 'Modules 06 – 10',
    points: [
      'Implement AI Marketing systems and build your Personal Brand identity',
      'Structure freelance offers, AI Agency Building systems & outreach workflows',
      'Practice Sales & Client Acquisition and finalize 10+ Practical Projects',
    ],
  },
  {
    phase: 'Months 3–14 · Post-Training',
    title: '1 Year Continued Mentorship',
    focus: 'Ongoing Guidance',
    points: [
      'Refine live projects, technical troubleshooting, and solution architecture',
      'Guidance on freelancing proposals, client conversations & portfolio positioning',
      'Continuous adaptation to evolving AI tools and practical workflows',
    ],
  },
];

export const COMPARISON_TRADITIONAL = [
  '6–12 months of passive theory before ever building a real client-ready deliverable',
  'Highly saturated, price-competitive skills with long waits to land a first freelance client',
  'Low-paying projects for high manual effort without AI automation leverage',
  'No practical training on AI Call Agents, Personal Branding, or Sales & Client Acquisition',
  'No continued guidance once classes finish — leaving you to figure out freelancing alone',
];

export const COMPARISON_VEDANCO = [
  '2 Months Live Online action-first training focused on building real AI systems clients value',
  'High-demand AI capabilities (Web, App, SaaS, Call Agents & Automation) with strong market demand',
  '10+ Practical Projects you can showcase immediately in freelance proposals & client pitches',
  'Dedicated modules for AI Marketing, Personal Branding, Freelancing, AI Agency & Sales',
  '1 Year Mentorship included at ₹5,999 to support your projects, freelancing & client outreach',
];

export const TRANSFORMATION_BEFORE = [
  'Confused about how to turn AI tools into real freelance or agency income opportunities',
  'Consuming AI tutorials without knowing what services to sell or who will pay for them',
  'Afraid to pitch clients due to lack of completed practical projects or technical clarity',
  'Stuck without a structured roadmap for freelancing, personal branding, or client acquisition',
];

export const TRANSFORMATION_AFTER = [
  'Clear understanding of monetizable AI skills — Web, App, SaaS, Call Agents & Automation',
  '10+ Practical Projects in your portfolio proving real-world execution to Indian & global clients',
  'Confidence to package services, launch freelancing or an AI agency, and run client outreach',
  'Action-based 10-Module framework backed by 1 Year Mentorship from VEDANCO SCHOOL OF STUDIES',
];

export const VEDANCO_VALUES = [
  {
    num: '01',
    title: 'Excellence in Education',
    desc: 'Providing quality, meaningful and industry-relevant learning.',
  },
  {
    num: '02',
    title: 'Equal Opportunities',
    desc: 'Giving every individual a fair chance to learn and grow.',
  },
  {
    num: '03',
    title: 'Practical Learning',
    desc: 'Turning knowledge into real-world skills and experience.',
  },
  {
    num: '04',
    title: 'Integrity & Trust',
    desc: 'Building relationships through honesty, transparency and responsibility.',
  },
  {
    num: '05',
    title: 'Innovation',
    desc: 'Encouraging creativity, new ideas and continuous improvement.',
  },
  {
    num: '06',
    title: 'Student Success',
    desc: "Putting learners' growth, careers and aspirations at the heart of our work.",
  },
  {
    num: '07',
    title: 'Lifelong Learning',
    desc: 'Inspiring people to keep learning, adapting and progressing.',
  },
  {
    num: '08',
    title: 'Empowerment',
    desc: 'Helping individuals become confident, independent professionals and entrepreneurs.',
  },
];

export const LONG_TERM_DISCIPLINES = [
  'Technology',
  'Business',
  'Finance',
  'Healthcare',
  'Nursing',
  'Management',
  'Design',
  'Various Professional Fields',
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '1. What are the fee, duration, and delivery mode for AI Practical Training?',
    answer:
      'AI Practical Training is offered at an official course fee of ₹5,999 for a 2-Month Live Online program. It includes 10 Structured Curriculum Modules, 10+ Practical Projects, and 1 Year Mentorship.',
  },
  {
    id: 'faq-2',
    question: '2. What will I learn and build during the 2-month program?',
    answer:
      'You will work across three core tracks: Engineering & Product (AI Web Development, AI App Development, AI SaaS Development), Automation & Agents (AI Call Agents, AI Automation), and Growth & Venture (AI Marketing, Personal Branding, Freelancing, AI Agency Building, Sales & Client Acquisition), completing 10+ Practical Projects.',
  },
  {
    id: 'faq-3',
    question: '3. Will this help me work with both Indian and international freelance clients?',
    answer:
      'Yes. Alongside building AI websites, apps, SaaS products, call agents, and automations, Modules 06 to 10 train you in AI Marketing, Personal Branding, Freelancing, AI Agency Building, and Sales & Client Acquisition so you can pitch both Indian and international clients — supported by 1 Year Mentorship.',
  },
  {
    id: 'faq-4',
    question: '4. Is this program theory-based or practical implementation?',
    answer:
      'It is designed around hands-on, mentor-guided practical training. Rather than passive theory, learners build 10+ Practical Projects including web applications, SaaS workflows, AI call agents, automated systems, and client-ready service frameworks.',
  },
  {
    id: 'faq-5',
    question: '5. How does the 1 Year Mentorship work?',
    answer:
      'After the 2 Months of Live Online training, you continue receiving 1 Year Mentorship support to help refine your skills, strengthen your practical projects, and navigate freelancing and client outreach with confidence.',
  },
  {
    id: 'faq-6',
    question: '6. How does the admission process work? Does submitting an enquiry confirm admission?',
    answer:
      'Admission to AI Practical Training is processed through our official admission enquiry review. Submitting the enquiry form generates a unique Application ID and registers your interest — it does not automatically confirm admission, complete fee payment, or constitute a guarantee of admission, placement, or earnings. Our team reviews your enquiry and reaches out with batch timings and official enrollment steps.',
  },
  {
    id: 'faq-7',
    question: '7. Are other courses open for admission at VEDANCO SCHOOL OF STUDIES?',
    answer:
      'At this stage, AI Practical Training is the only active course offered at VEDANCO SCHOOL OF STUDIES. Disciplines such as Technology, Business, Finance, Healthcare, Nursing, Management, and Design represent our long-term multidisciplinary vision and are not currently open for admissions.',
  },
];

export interface RegistrationDetails {
  applicationId: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  background: string;
  notes: string;
  savedToDb: boolean;
  emailSent: boolean;
}

export function buildRegistrationWhatsAppMessage(details: {
  applicationId: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  background: string;
  notes?: string;
}): string {
  return [
    `*New Registration — ${VEDANCO_BRAND.name}*`,
    `Application ID: ${details.applicationId}`,
    `Course: ${VEDANCO_BRAND.course.title} (${VEDANCO_BRAND.course.duration} · ${VEDANCO_BRAND.course.mode})`,
    `Full Name: ${details.fullName.trim()}`,
    `Email: ${details.email.trim()}`,
    `Mobile / WhatsApp: ${details.phone.trim()}`,
    `City: ${details.city.trim()}`,
    `Background: ${details.background}`,
    details.notes?.trim() ? `Learning Goal / Notes: ${details.notes.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildWhatsAppEnquiryUrl(customMessage?: string): string {
  const defaultMsg =
    'Hello VEDANCO SCHOOL OF STUDIES, I would like to register for free / enquire about the AI Practical Training program (2 Months · Live Online).';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${VEDANCO_BRAND.whatsappNumber}?text=${text}`;
}
