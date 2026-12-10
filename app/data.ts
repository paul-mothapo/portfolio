export type CaseStudy = {
  title: string
  description: string
  link: string
  uid: string
  image: string
}

type SocialLink = {
  label: string
  link: string
}

type CurrentWork = {
  company: string
  description: string
  link: string
}

export const CURRENT_WORK: CurrentWork[] = [
  {
    company: 'Mirathi',
    description: ',building scalable software and distributed systems.',
    link: 'https://mirathi.co',
  },
  {
    company: 'Movemates',
    description: ',developing the infrastructure for a logistics platform.',
    link: 'https://movemates.co.za',
  },
]

export const CASE_STUDIES: CaseStudy[] = [
  {
    title: 'Designing Systems for Business Value, Simplicity, and Long-Term Stability',
    description: 'As developers mature, their focus shifts from syntax and configuration to domain context, trade-offs, and long-term reliability. Here is why the best system design prioritizes business value and simple, self-sustaining architectures.',
    link: '/case-studies/p/the-ownership-mindset-designing-for-business-and-stability',
    uid: 'case-study-17',
    image: 'https://images.unsplash.com/photo-1780815891330-0842ee2cb1f1?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title: 'Centralizing Account Management: Moving from Brittle Role Profiles to Unified Identity',
    description: 'How we refactored a brittle, distributed identity schema by centralizing credentials, verification status, and activation states into a single unified account collection, eliminating duplicate logic and database sync headaches.',
    link: '/case-studies/p/centralizing-account-management-for-scalability',
    uid: 'case-study-16',
    image: 'https://images.unsplash.com/photo-1780835725722-37f850f4bd0b?q=80&w=1493&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title: 'From Polling to Streaming: How BullMQ and SSE Solved Our CRM Bottlenecks',
    description: 'How we replaced a resource-intensive database polling scheduler and frequent client-side polling with BullMQ delayed queues and real-time Server-Sent Events (SSE), reducing notification latency from minutes to milliseconds.',
    link: '/case-studies/p/from-polling-to-streaming-how-bullmq-and-sse-solved-our-crm-bottlenecks',
    uid: 'case-study-15',
    image: 'https://images.unsplash.com/photo-1698892289193-eb8b082ecce3?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title: 'How Chunking and Lazy Loading Cut Our Initial Bundle by One Megabyte',
    description: 'How I restructured a Vite build with manual chunk splitting, dynamic imports for heavy vendor libraries, and a CI bundle-size gate, removing 1.1 MB from the initial page load.',
    link: '/case-studies/p/how-chunking-and-lazy-loading-cut-our-initial-bundle-by-one-megabyte',
    uid: 'case-study-14',
    image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title: 'Reducing Build Time by Six Minutes on AWS ECS',
    description: 'How I trimmed legacy drag, added caching, and used ECS build optimization to cut validation time from 16 minutes to 10.',
    link: '/case-studies/p/reducing-build-time-by-six-minutes-on-aws-ecs',
    uid: 'case-study-13',
    image: 'https://images.unsplash.com/photo-1773058373644-74e4120bfc77?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title: 'Why Is It Hard to Scale an Application?',
    description: 'Scaling isn\'t just about throwing more hardware at the problem. It\'s about architecture, infrastructure, deployment strategy, and the deliberate choices you make long before you ever need to handle a million users.',
    link: '/case-studies/p/why-is-it-hard-to-scale-an-application',
    uid: 'case-study-12',
    image: 'https://images.unsplash.com/photo-1703496666015-364ed4de02c1?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title: 'How Systems Develop Intentionality Through Pure Action Sequencing',
    description: 'The question is whether goal-directed behavior can emerge from action alone, without an explicit internal story about beliefs, plans, or reasoning.',
    link: '/case-studies/p/how-systems-develop-intentionality-through-pure-action-sequencing',
    uid: 'case-study-11',
    image: 'https://images.unsplash.com/photo-1771924310799-930349452c76?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title: 'Note Data Format: A Lightweight Structured Data Format',
    description: 'Note Data Format (NDF) is a lightweight structured data format designed for human-readable notes and efficient machine parsing.',
    link: '/case-studies/p/note-data-format-a-lightweight-structured-data-format',
    uid: 'case-study-10',
    image: 'https://images.unsplash.com/photo-1759583545970-0106ff47353f?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title: 'Improving Application Performance: From Database Optimization to ORM Removal',
    description: 'How I took a sluggish recruitment system and made it fly by optimizing SQL, ditching the ORM, and pushing the limits with some serious stress testing.',
    link: '/case-studies/p/optimizing-application-performance-from-db-to-orm',
    uid: 'case-study-9',
    image: 'https://images.unsplash.com/photo-1708559348128-3cde89847e2b?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title: 'Migrating from Webpack to Vite: How We Slashed Build Times by 70%',
    description: 'When your application demands 8GB of memory just to build, something has gone wrong. This is the story of hitting the scalability wall with CRA and Webpack, and how Vite transformed our deployment pipeline.',
    link: '/case-studies/p/migrating-from-webpack-to-vite',
    uid: 'case-study-8',
    image: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title: 'Breaking Free from Tight Coupling: The Power of Dependency Injection',
    description: 'As codebases grow, tight coupling makes testing difficult and refactoring risky. Dependency injection offers a path forward—a way to build flexible, testable systems that can adapt as requirements change.',
    link: '/case-studies/p/dependency-injection',
    uid: 'case-study-7',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title: 'AI Engineering: Integrating Intelligence into Applications',
    description: 'AI Engineering bridges machine learning and production software. Learn how to seamlessly integrate AI capabilities into applications to create genuinely better user experiences.',
    link: '/case-studies/p/ai-engineering-integrating-intelligence-into-applications',
    uid: 'case-study-6',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title: 'Mastering Modular Architecture with Monorepos',
    description: 'Modern software development demands scalable, maintainable architectures. Discover how modular design combined with monorepo patterns creates powerful foundations for enterprise applications.',
    link: '/case-studies/p/mastering-modular-architecture-with-monorepos',
    uid: 'case-study-5',
    image: 'https://images.unsplash.com/photo-1753454116483-417bbc0a975c?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title: 'The Importance of Product-Market Fit',
    description: 'Product-market fit is the foundation of a successful product. It is the ability of a product to meet the needs of its target market.',
    link: '/case-studies/p/the-importance-of-product-market-fit',
    uid: 'case-study-4',
    image: 'https://images.unsplash.com/photo-1697446862453-6b318ec6e497?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title: 'What Limits the Growth of a Product?',
    description: 'Product growth is often limited not by the quality of the product itself, but by various internal and external factors.',
    link: '/case-studies/p/what-limits-the-growth-of-a-product',
    uid: 'case-study-3',
    image: 'https://images.unsplash.com/photo-1659302615162-4bc8bb0e3e84?q=80&w=2021&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title: 'What Makes a Good Product?',
    description: 'Creating a successful product goes beyond just functionality.',
    link: '/case-studies/p/what-makes-a-good-product',
    uid: 'case-study-2',
    image: 'https://images.unsplash.com/photo-1729938660612-87daeb4d3b63?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title: 'Exploring Best Practices of Software Design',
    description: 'Design patterns and principles are the cornerstone of maintainable, scalable software',
    link: '/case-studies/p/exploring-best-practices-of-software-design',
    uid: 'case-study-1',
    image: 'https://lh3.googleusercontent.com/tG6-MqdlvhQ-z7ENzGxR-kpGPPdPHbJ8UZtbTP66Rxi0UftTFU1yAvaBCVuigYuKvESMeEFf4jqNBVENFcZXEUnj8SSqj8zsop8UHAl0eD9A-hUCvQ=w2144-h1206-n-nu-rw'
  },

]

const caseStudyUidToNumber = (uid: string) => {
  const match = uid.match(/\d+/)
  return match ? Number(match[0]) : 0
}

export const CASE_STUDIES_SORTED: CaseStudy[] = [...CASE_STUDIES].sort((a, b) => {
  const diff = caseStudyUidToNumber(b.uid) - caseStudyUidToNumber(a.uid)
  if (diff !== 0) return diff
  return a.title.localeCompare(b.title)
})

export function getCaseStudyBySlug(slug: string): CaseStudy {
  const post = CASE_STUDIES.find((entry) => entry.link.endsWith(`/${slug}`))

  if (!post) {
    throw new Error(`Case study not found for slug: ${slug}`)
  }

  return post
}

export function getCaseStudySeoInput(slug: string) {
  const post = getCaseStudyBySlug(slug)

  return {
    title: post.title,
    description: post.description,
    path: post.link,
    image: post.image,
  }
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Github',
    link: 'https://github.com/paul-mothapo',
  },
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/paulmothapo',
  },
]

export const EMAIL = 'paulmothapo.business@gmail.com'
