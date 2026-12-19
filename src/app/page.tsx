import Image, { type ImageProps } from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Container } from '@/components/Container'
import { dd2414 } from '@/lib/dd2414'
import { eq2445 } from '@/lib/eq2445'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from '@/components/SocialIcons'
import logoAirbnb from '@/images/logos/airbnb.svg'
import logoFacebook from '@/images/logos/facebook.svg'
import logoPlanetaria from '@/images/logos/planetaria.svg'
import logoStarbucks from '@/images/logos/starbucks.svg'
import logoMetu from '@/images/logos/metu.jpg'
import logoKth from '@/images/logos/kth.png'
import logoDeico from '@/images/logos/deico.jpeg'
import logoUmram from '@/images/logos/umram.jpg'

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 7.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="m4 6 6.024 5.479a2.915 2.915 0 0 0 3.952 0L20 6"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function BriefcaseIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 9.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="M3 14.25h6.249c.484 0 .952-.002 1.316.319l.777.682a.996.996 0 0 0 1.316 0l.777-.682c.364-.32.832-.319 1.316-.319H21M8.75 6.5V4.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V6.5"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function ArrowDownIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.75 8.75 8 12.25m0 0 3.25-3.5M8 12.25v-8.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function AwardIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M8 3h8v4a4 4 0 0 1-8 0V3ZM8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4M12 11v5m-4 4h8m-7-4h6v4" className="stroke-zinc-400 dark:stroke-zinc-500" />
    </svg>
  )
}

function SocialLink({
  icon: Icon,
  ...props
}: React.ComponentPropsWithoutRef<typeof Link> & {
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <Link className="group -m-1 p-1" {...props}>
      <Icon className="h-6 w-6 fill-zinc-500 transition group-hover:fill-zinc-600 dark:fill-zinc-400 dark:group-hover:fill-zinc-300" />
    </Link>
  )
}

interface Role {
  company: string
  title: string
  description?: string
  logo?: ImageProps['src']
  start: string | { label: string; dateTime: string }
  end: string | { label: string; dateTime: string }
}

function Role({ role }: { role: Role }) {
  let startLabel =
    typeof role.start === 'string' ? role.start : role.start.label
  let startDate =
    typeof role.start === 'string' ? role.start : role.start.dateTime

  let endLabel = typeof role.end === 'string' ? role.end : role.end.label
  let endDate = typeof role.end === 'string' ? role.end : role.end.dateTime

  return (
    <li className="flex gap-4">
      <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-white dark:ring-0 overflow-hidden">
        {role.logo ? (
          <Image src={role.logo} alt="" className="h-8 w-8 object-contain rounded-full" unoptimized />
        ) : (
          <span aria-hidden="true" className="text-xs font-bold tracking-tight text-zinc-700 dark:text-zinc-700">ETH</span>
        )}
      </div>
      <dl className="flex flex-auto flex-wrap gap-x-2">
        <dt className="sr-only">Company</dt>
        <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {role.company}
        </dd>
        <dt className="sr-only">Role</dt>
        <dd className="text-xs text-zinc-500 dark:text-zinc-400">
          {role.title}
        </dd>
        <dt className="sr-only">Date</dt>
        <dd
          className="ml-auto text-xs text-zinc-400 dark:text-zinc-500"
          aria-label={`${startLabel} until ${endLabel}`}
        >
          <time dateTime={startDate}>{startLabel}</time>{' '}
          <span aria-hidden="true">—</span>{' '}
          <time dateTime={endDate}>{endLabel}</time>
        </dd>
        {role.description && (
          <dd className="mt-1 w-full text-xs leading-5 text-zinc-500 dark:text-zinc-400">
            {role.description}
          </dd>
        )}
      </dl>
    </li>
  )
}

function Education() {
  let education: Array<Role> = [
    {
      company: 'KTH Royal Institute of Technology',
      title: 'Master of Science in Information and Network Engineering (Multimedia Processing and Analysis track)',
      description: 'GPA: 4.94/5.00',
      logo: logoKth,
      start: { label: 'Aug 2025', dateTime: '2025-08' },
      end: { label: 'Jul 2027', dateTime: '2027-07' },
    },
    {
      company: 'Middle East Technical University',
      title: 'Bachelor of Science in Electrical–Electronics Engineering',
      description: 'GPA: 3.57/4.00 | Class Rank: 28/396',
      logo: logoMetu,
      start: { label: 'Sep 2020', dateTime: '2020-09' },
      end: { label: 'Jun 2025', dateTime: '2025-06' },
    },
  ]

  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Education</span>
      </h2>
      <ol className="mt-6 space-y-4">
        {education.map((role, roleIndex) => (
          <Role key={roleIndex} role={role} />
        ))}
      </ol>
    </div>
  )
}

function Work() {
  let work: Array<Role> = [
    {
      company: 'ETH Zurich',
      title: "Incoming Master's Thesis Researcher · Biomedical Image Computing Group",
      description: "Master's thesis research on Gaussian Splatting-based 3D ultrasound reconstruction under the supervision of Dr. Ertunç Erdil.",
      start: { label: 'Feb 2027', dateTime: '2027-02' },
      end: { label: 'Jul 2027 (Expected)', dateTime: '2027-07' },
    },
    {
      company: 'DEICO Engineering Inc.',
      title: 'Test Engineering Internship - Developed C# control and test interfaces for communication-protocol devices',
      logo: logoDeico,
      start: '01/2025',
      end: '02/2025',
    },
    {
      company: 'National Magnetic Resonance Research Center',
      title: 'Undergraduate Research Internship - Studies were conducted with Prof. Ergin Atalar to examine jitter effects with MATLAB-based studies and mathematical modeling',
      logo: logoUmram,
      start: '07/2024',
      end: '08/2024',
    },
  ]

  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Research &amp; Professional Experience</span>
      </h2>
      <ol className="mt-6 space-y-4">
        {work.map((role, roleIndex) => (
          <Role key={roleIndex} role={role} />
        ))}
      </ol>
      <Button href="/CV.pdf" variant="secondary" className="group mt-6 w-full" target="_blank" rel="noopener noreferrer">
        Download CV
        <ArrowDownIcon className="h-4 w-4 stroke-zinc-400 transition group-active:stroke-zinc-600 dark:group-hover:stroke-zinc-50 dark:group-active:stroke-zinc-50" />
      </Button>
    </div>
  )
}

function HonorsAndAwards() {
  const awards = [
    {
      title: "Master's Thesis Grant",
      institution: 'Zeno Karl Schindler Foundation',
      date: 'December 2026',
      dateTime: '2026-12',
      amount: 'CHF 12200',
      awardType: 'Research Grant',
      description: "Awarded to support master's thesis research at ETH Zurich, Switzerland.",
    },
    {
      title: 'KTH One-Year Scholarship',
      institution: 'KTH Royal Institute of Technology',
      date: 'May 2026',
      dateTime: '2026-05',
      amount: 'SEK 180000',
      awardType: 'Tuition Fee Waiver',
      description: "Awarded for outstanding academic performance during the master's programme.",
    },
  ]

  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <AwardIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Honors &amp; Awards</span>
      </h2>
      <ol className="mt-6 space-y-6">
        {awards.map((award) => (
          <li key={award.title}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-2">
              <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{award.title}</h3>
              <time dateTime={award.dateTime} className="text-xs text-zinc-400 dark:text-zinc-500">{award.date}</time>
            </div>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{award.institution}</p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-300"><strong>{award.amount}</strong> · {award.awardType}</p>
            <p className="mt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-400">{award.description}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

const highlightedProjects: Array<{
  title: string
  eyebrow: string
  note: string
  description: string
  href?: string
  status?: string
  credits?: string
  github?: string
}> = [
  {
    title: 'Gaussian Splatting-Based 3D Reconstruction from 2D Ultrasound Images',
    eyebrow: "Master's Thesis · KTH / ETH Zurich",
    note: 'Ultrasound · 3D reconstruction · Gaussian splatting',
    description:
      'Investigating how Gaussian splatting can reconstruct 3D ultrasound volumes from 2D images, with a focus on accuracy and robustness under sparse or uncertain scan conditions.',
    status: 'Planned · February – July 2027',
  },
  {
    title: dd2414.title,
    eyebrow: `KTH DD2414 · ${dd2414.period} · Completed`,
    note: 'LPCSF-LIVO · FAST-LIO2 · ALIKED',
    description:
      'Compared four visual feature extractors and integrated ALIKED into FAST-LIO2. Evaluated the system on eight HILTI recordings to assess whether learned visual features reduce drift when LiDAR geometry provides limited motion constraints.',
    href: dd2414.href,
    github: dd2414.github,
    credits: `Supervisor: ${dd2414.supervisor} · Examiner: ${dd2414.examiner}`,
  },
  {
    title: eq2445.title,
    eyebrow: `KTH EQ2445 · ${eq2445.period} · Completed`,
    note: 'Flow matching · U-Net · PyTorch',
    description:
      'Trained two flow-matching models and a direct U-Net to recover noisy photographs, and tested when a generated image is closer to the original. The U-Net had the highest PSNR, while single flow samples brought back more fine texture.',
    href: eq2445.href,
    github: eq2445.github,
    credits: `With ${eq2445.partner} · Supervisor: ${eq2445.supervisor}`,
  },
  {
    title: 'Inside-Out Tracking Sensor Suite',
    eyebrow: 'B.Sc. Graduation Project',
    note: 'Camera + IMU · pose tracking',
    description:
      'An onboard-sensor VR tracking system that estimates six-degree-of-freedom head motion without external tracking hardware.',
    href: '/projects/inside-out-tracking-sensor-suite',
  },
]

function HighlightedProjects() {
  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Highlighted Projects</span>
      </h2>
      <div className="mt-6 space-y-8">
        {highlightedProjects.map((project) => (
          <Card key={project.title} as="article">
            <Card.Eyebrow decorate>{project.eyebrow}</Card.Eyebrow>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
              <Card.Title href={project.href}>{project.title}</Card.Title>
              <p className="relative z-10 font-mono text-[0.65rem] uppercase tracking-[0.09em] text-zinc-400 dark:text-zinc-500">
                {project.note}
              </p>
            </div>
            <Card.Description>{project.description}</Card.Description>
            {project.credits && (
              <p className="relative z-10 mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                {project.credits}
              </p>
            )}
            {project.href ? (
              <div className="flex items-baseline gap-x-5">
                <Card.Cta>View project</Card.Cta>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-30 text-sm font-medium text-zinc-500 hover:text-teal-500 dark:text-zinc-400"
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
            ) : (
              <p className="mt-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">{project.status}</p>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <Container className="mt-9">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            Oguzhan Oguz - Electrical Engineer &amp; M.Sc. Student
          </h1>
          <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
            I&apos;m Oguzhan Oguz. I am studying in the Information and Network Engineering master&apos;s program at KTH Royal. You can explore my work on this website.
          </p>
          <div className="mt-6 flex gap-6">
            <SocialLink href="https://github.com/ozzy35410" aria-label="Follow on GitHub" icon={GitHubIcon} />
            <SocialLink
              href="https://www.linkedin.com/in/oguzhan-oguz-"
              aria-label="Follow on LinkedIn"
              icon={LinkedInIcon}
            />
            <SocialLink
              href="https://www.instagram.com/ogzhn.ogzz/"
              aria-label="Follow on Instagram"
              icon={InstagramIcon}
            />
          </div>
        </div>
      </Container>
      <Container className="mt-24 md:mt-28">
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
          <div className="space-y-10">
            <Education />
            <HighlightedProjects />
          </div>
          <div className="space-y-10 lg:pl-16 xl:pl-24">
            <Work />
            <HonorsAndAwards />
          </div>
        </div>
      </Container>
    </>
  )
}
