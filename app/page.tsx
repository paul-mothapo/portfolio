import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import RecentQuestions from '@/components/RecentQuestions'
import { ProjectCard } from '@/components/ProjectCard'
import { AnimatedPage, AnimatedSection, SocialPillLink } from '@/components/PageShell'
import { BLOG_POSTS_SORTED, CURRENT_WORK, EMAIL, SOCIAL_LINKS } from './data'
import { JsonLd, buildWebPageSchema, createMetadata } from '@/lib/seo'

const HOME_DESCRIPTION =
  'Paul Mothapo helps businesses automate repetitive work and make the software they rely on faster and more reliable.'

export const metadata: Metadata = createMetadata({
  title: 'Business Automation & System Optimisation',
  description: HOME_DESCRIPTION,
  keywords: ['business automation', 'system optimisation', 'application performance', 'cloud reliability', 'South Africa'],
})

const CONSULTING_EMAIL = `mailto:${EMAIL}?subject=${encodeURIComponent('Consulting enquiry')}&body=${encodeURIComponent('Hi Paul,\n\nThe workflow or system I want to improve:\n\n')}`

const SERVICES = [
  {
    title: 'Business automation',
    description: 'Spend less time moving information between inboxes, spreadsheets and tools. I build workflows that collect quote details, route enquiries and take care of routine follow-ups.',
  },
  {
    title: 'System optimisation',
    description: 'Fix the bottlenecks in the software you already run: slow websites or apps, sluggish APIs and database queries, or deployments that keep breaking. I measure the problem, make the fix and show you what changed.',
  },
]

export default function Personal() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: 'Paul Mothapo',
          description: HOME_DESCRIPTION,
          path: '/',
        })}
      />
      <AnimatedPage>
        <section aria-labelledby="intro-heading" className="border-t border-zinc-200 pb-2 pt-12 sm:pt-16 dark:border-zinc-800">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-400">
            Independent software consulting · Johannesburg
          </p>
          <h1 id="intro-heading" className="max-w-[21ch] text-4xl leading-[1.05] font-semibold tracking-tight text-zinc-950 sm:text-6xl dark:text-white">
            Less manual work. Faster systems.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
            I help businesses automate repetitive work and make the software they rely on faster and more reliable. We start with one bottleneck and measure what changes.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={CONSULTING_EMAIL} className="inline-flex min-h-11 items-center rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200">
              Tell me what you want to improve
            </a>
            <a href="#proof" className="inline-flex min-h-11 items-center text-sm font-medium text-zinc-700 underline underline-offset-4 dark:text-zinc-200">
              See how I work
            </a>
          </div>
        </section>

        <AnimatedSection aria-labelledby="services-heading">
          <h2 id="services-heading" className="mb-5 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">What I can help with</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {SERVICES.map(({ title, description }) => (
              <li key={title} className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
                <h3 className="font-medium text-zinc-900 dark:text-zinc-100">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-xl text-zinc-600 dark:text-zinc-400">
            Start with one workflow or one performance or reliability problem. We agree on the scope, a fixed fee and what to measure before any work begins.
          </p>
        </AnimatedSection>

        <AnimatedSection id="proof" aria-labelledby="proof-heading" className="scroll-mt-8 rounded-xl bg-zinc-100 p-6 sm:p-8 dark:bg-zinc-900">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-600 dark:text-zinc-400">Selected engineering work</p>
          <h2 id="proof-heading" className="text-2xl font-semibold text-zinc-950 dark:text-zinc-100">Performance work I’ve done</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            <article>
              <h3 className="font-medium text-zinc-950 dark:text-zinc-100">Cutting web app build times</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                Replaced a slow Webpack setup with Vite to cut build times and reduce memory use during builds.
              </p>
              <Link href="/blog/p/migrating-from-webpack-to-vite" className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-zinc-900 underline underline-offset-4 dark:text-zinc-100">
                Read the build optimisation write-up
              </Link>
            </article>
            <article>
              <h3 className="font-medium text-zinc-950 dark:text-zinc-100">Speeding up a recruitment app</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                Traced slow screens to how the app fetched data, changed the queries and stress-tested the result.
              </p>
              <Link href="/blog/p/optimizing-application-performance-from-db-to-orm" className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-zinc-900 underline underline-offset-4 dark:text-zinc-100">
                Read the database performance write-up
              </Link>
            </article>
          </div>
        </AnimatedSection>

        <AnimatedSection aria-labelledby="work-heading">
          <h2
            id="work-heading"
            className="mb-5 text-lg font-medium text-zinc-800 dark:text-zinc-200"
          >
            Current Work
          </h2>
          <div>
            <p className="text-zinc-600 dark:text-zinc-400">
              {CURRENT_WORK.map((work, index) => {
                if (index === 1) {
                  return (
                    <span key={work.company} className="mb-2 block">
                      Also part of{' '}
                      <a
                        href={work.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline dark:text-zinc-300"
                        aria-label={`${work.company} (opens in new tab)`}
                      >
                        {work.company}
                      </a>{' '}
                      {work.description}
                    </span>
                  )
                }

                return (
                  <span key={work.company} className="mb-2 block">
                    At{' '}
                    <a
                      href={work.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline dark:text-zinc-300"
                      aria-label={`${work.company} (opens in new tab)`}
                    >
                      {work.company}
                    </a>{' '}
                    {work.description}
                  </span>
                )
              })}
              I also share ideas through writing, experiments, and podcasting.
            </p>
          </div>
          <div className="mt-6 space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-zinc-700 dark:text-zinc-300">
              More from me
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/thoughts"
                className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                aria-label="Read my thoughts"
              >
                Thoughts
              </Link>
              <a
                rel="noopener noreferrer"
                href="https://creators.spotify.com/pod/profile/theidealisticworld"
                target="_blank"
                className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-5 py-2 text-sm font-medium text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-500"
                aria-label="The Idealistic World podcast on Spotify (opens in new tab)"
              >
                Podcast
              </a>
              <Link
                href="/blog"
                className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                aria-label="Read my blog posts"
              >
                Blog
              </Link>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection aria-labelledby="featured-blog-heading">
          <h2
            id="featured-blog-heading"
            className="mb-5 text-lg font-medium text-zinc-800 dark:text-zinc-200"
          >
            Featured Blog Post
          </h2>
          <Link
            href={BLOG_POSTS_SORTED[0].link}
            className="group block"
            aria-label={`Read blog post: ${BLOG_POSTS_SORTED[0].title}`}
          >
            <article className="relative h-56 w-full overflow-hidden rounded-lg">
              <Image
                src={BLOG_POSTS_SORTED[0].image}
                alt={`Cover image for ${BLOG_POSTS_SORTED[0].title}`}
                fill
                priority
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(min-width: 768px) 768px, 100vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30"
                aria-hidden="true"
              />
              <div className="relative z-10 flex h-full flex-col justify-end p-6">
                <span className="mb-2 text-xs font-medium uppercase tracking-wider text-zinc-300">
                  Latest Post
                </span>
                <h3 className="text-xl font-medium text-white">
                  {BLOG_POSTS_SORTED[0].title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-zinc-300">
                  {BLOG_POSTS_SORTED[0].description}
                </p>
              </div>
            </article>
          </Link>
        </AnimatedSection>

        <AnimatedSection aria-labelledby="projects-heading">
          <h2
            id="projects-heading"
            className="mb-5 text-lg font-medium text-zinc-800 dark:text-zinc-200"
          >
            Projects and Research
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <ProjectCard
              href="/more/dysporium-sdk"
              title="Dysporium SDK"
              description="Simple SDK that allows developers to ship with AI quickly"
              ariaLabel="Dysporium SDK: Simple SDK that allows developers to ship with AI quickly"
            />
            <ProjectCard
              href="/more/simulation-hypo"
              title="Simulation Hypothesis"
              description="A Rust-based simulation modeling network latency and physical limits"
              ariaLabel="A Rust-based simulation modeling network latency and physical limits."
            />
            <ProjectCard
              href="/more/Estate-Optimization-Engine"
              title="Estate Optimization Engine"
              description="A jurisdiction-aware planning platform for evaluating wealth-transfer strategies."
              ariaLabel="A jurisdiction-aware planning platform for evaluating wealth-transfer strategies."
            />
            <ProjectCard
              href="/more/Concilium"
              title="Concilium"
              description="A research-oriented Rust prototype for the controlled generation of an artificial language."
              ariaLabel="A research-oriented Rust prototype for the controlled generation of an artificial language designed to model an unfamiliar, non-human linguistic system."
            />
            <ProjectCard
              href="https://github.com/paul-mothapo/zoryth"
              title="Zoryth"
              description="A double-entry ledger engine built for programmatic consumption."
              ariaLabel="Zoryth: A double-entry ledger engine built for programmatic consumption."
            />
          </div>
        </AnimatedSection>

        <AnimatedSection aria-label="Recent Chat Questions">
          <RecentQuestions />
        </AnimatedSection>

        <AnimatedSection aria-labelledby="connect-heading">
          <h2
            id="connect-heading"
            className="mb-5 text-lg font-medium text-zinc-800 dark:text-zinc-200"
          >
            Connect
          </h2>
          <p className="mb-5 text-zinc-600 dark:text-zinc-300">
            Tell me which workflow or system you want to improve. You can reach me at{' '}
            <a
              className="underline dark:text-zinc-300"
              href={`mailto:${EMAIL}`}
              aria-label={`Send email to ${EMAIL}`}
            >
              {EMAIL}
            </a>
          </p>
          <nav
            className="flex items-center justify-start space-x-3"
            aria-label="Social media links"
          >
            {SOCIAL_LINKS.map((link) => (
              <SocialPillLink
                key={link.label}
                link={link.link}
                ariaLabel={`${link.label} (opens in new tab)`}
              >
                {link.label}
              </SocialPillLink>
            ))}
          </nav>
        </AnimatedSection>
      </AnimatedPage>
    </>
  )
}
