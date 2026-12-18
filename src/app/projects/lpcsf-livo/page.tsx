import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { GitHubIcon } from '@/components/SocialIcons'
import { dd2414 } from '@/lib/dd2414'
import { ProjectDocuments, ReplayComparison } from './Experiments'
import { getResults } from './results'
import { ResultsTable } from './ResultsTable'

export const metadata: Metadata = {
  title: dd2414.title,
  description: dd2414.description,
}

const heading =
  'text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100'
const caption = 'text-sm leading-6 text-zinc-600 dark:text-zinc-400'

export default function VisualOdometryProject() {
  const results = getResults()
  return (
    <Container className="mt-12 sm:mt-20">
      <article className="text-zinc-600 dark:text-zinc-400">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium hover:text-teal-700 dark:hover:text-teal-400"
        >
          <span aria-hidden="true">←</span> Back to Projects
        </Link>
        <header className="mt-7 grid items-center gap-9 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium">
              <span className="text-teal-700 dark:text-teal-400">
                KTH DD2414
              </span>
              <span>{dd2414.period}</span>
              <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-800 dark:bg-green-900 dark:text-green-200">
                Completed
              </span>
            </p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-balance text-zinc-800 sm:text-5xl dark:text-zinc-100">
              When does a camera help LiDAR–inertial odometry?
            </h1>
            <p className="mt-5 leading-7">
              In a long corridor, a laser scanner can measure the distance to
              both walls and still struggle to tell how far you walked along
              them. I built{' '}
              <strong className="font-semibold text-zinc-800 dark:text-zinc-200">
                LPCSF-LIVO
              </strong>{' '}
              to test whether tracking details in camera images could recover
              that motion.
            </p>
            <dl className="mt-5 flex flex-wrap gap-x-9 gap-y-2 text-sm">
              <div>
                <dt>Supervisor</dt>
                <dd className="font-semibold text-zinc-800 dark:text-zinc-100">
                  {dd2414.supervisor}
                </dd>
              </div>
              <div>
                <dt>Examiner</dt>
                <dd className="font-semibold text-zinc-800 dark:text-zinc-100">
                  {dd2414.examiner}
                </dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#replays">
                <svg
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                  className="h-4 w-4 fill-current"
                >
                  <path d="M4 2v12l10-6z" />
                </svg>
                Watch experiments
              </Button>
              <Button
                variant="secondary"
                href="https://github.com/ozzy35410/lpcsf-livo"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon className="h-4 w-4 fill-current" /> GitHub (private)
              </Button>
              <a
                className="self-center text-sm font-medium text-teal-700 hover:underline dark:text-teal-400"
                href="#documents"
              >
                Slides &amp; report ↓
              </a>
            </div>
          </div>
          <figure>
            <Image
              src="/dd2414/matches.jpg"
              width={1125}
              height={844}
              priority
              unoptimized
              className="w-full rounded-xl"
              alt="Fisheye view of a staircase. Yellow rings mark accepted matches along the handrail and window frame."
            />
            <figcaption className={caption}>
              <span className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 rounded-full border border-amber-600 dark:border-amber-400" />
                  No depth
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-sky-500" />
                  With depth
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-3 rounded-full border-2 border-yellow-500" />
                  Accepted match
                </span>
              </span>
              <span className="mt-2 block">
                At 29.1 s in exp18, ALIKED found 568 keypoints. The LiDAR
                supplied depth for 107 of them. Only 37 matches contributed to
                this update.
              </span>
            </figcaption>
          </figure>
        </header>

        <section
          id="replays"
          className="mt-14 scroll-mt-24 border-t border-zinc-200 pt-10 dark:border-zinc-800"
        >
          <h2 className={heading}>What changed with the camera on?</h2>
          <p className="mt-3 max-w-3xl leading-7">
            I tested the filter on eight HILTI 2022 recordings. For the three
            examples below, I replayed each recording from five starting times,
            0.1 seconds apart. I kept the LiDAR and IMU settings fixed and
            compared my tuned FAST-LIO2 baseline (K3) with the final camera
            version (TRS).{' '}
            <a
              className="font-medium text-teal-700 hover:underline dark:text-teal-400"
              href="#results"
            >
              See all eight results ↓
            </a>
          </p>
          <ReplayComparison results={results} />
        </section>

        <section className="mt-14 border-t border-zinc-200 pt-10 dark:border-zinc-800">
          <h2 className={heading}>How I added vision to FAST-LIO2</h2>
          <p className="mt-3 max-w-3xl leading-7">
            I extended the C++ filter in ROS. The IMU predicts the motion, and
            the LiDAR checks how well the scan fits nearby surfaces. The camera
            adds a second check. If the estimated pose is right, a stored 3D
            landmark should appear at the pixel where the camera sees it now.
          </p>
          <figure className="mt-6">
            <a
              href="/dd2414/filter.png?v=2"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-zinc-200 bg-white p-2 sm:p-6 dark:border-zinc-700"
            >
              <Image
                src="/dd2414/filter.png?v=2"
                width={3612}
                height={1382}
                unoptimized
                className="w-full"
                alt="System diagram. The new camera branch matches ALIKED keypoints to 3D landmarks. Pixel errors and LiDAR plane distances feed the same iterated Kalman update. Open full size."
              />
            </a>
            <figcaption className={`mt-2 ${caption}`}>
              The LiDAR map supplies point-to-plane distances (z<sub>L</sub>)
              and the landmark map supplies pixel errors (z<sub>C</sub>). The
              Jacobians (H) describe how these errors change as the filter
              adjusts its state. Both maps feed one update.
            </figcaption>
          </figure>
          <div className="mt-8 grid gap-7 leading-7 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">
                Choosing the feature extractor
              </h3>
              <p>
                I compared ORB, SuperPoint, ALIKED and RDD on image pairs from
                seven recordings. ORB found many matches, but often counted the
                same location more than once. SuperPoint kept more correct
                matches when the image moved a long way.
              </p>
              <p>
                Between consecutive LiDAR scans the image usually moved only a
                little. ALIKED gave me precise locations and the most correct
                matches in that regime before score filtering. I computed its
                features offline and loaded them by timestamp during replay.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">
                From a keypoint to a measurement
              </h3>
              <p>
                For each scan, I took the image closest to the scan end. A LiDAR
                return within three pixels of a keypoint supplied its depth. I
                searched a separate ikd-Tree for nearby visual landmarks and
                checked their descriptors and 3D positions.
              </p>
              <p>
                I projected each candidate into the image at the camera
                timestamp. Each accepted match added two pixel errors to the
                update. For landmarks stored under weak LiDAR geometry, I
                allowed more uncertainty, which reduced their weight and could
                widen the acceptance threshold.
              </p>
            </div>
          </div>
        </section>

        <ResultsTable results={results} />

        <section className="mt-12 max-w-3xl">
          <h2 className={heading}>What I would test next</h2>
          <p className="mt-3 leading-7">
            On the second flight of stairs, removing my uncertainty rule reduced
            the median one-second vertical error from 9.1 to 5.4 cm. The rule
            changes both which matches enter the filter and how strongly they
            influence it. I would vary those two decisions independently to find
            out which one matters more.
          </p>
        </section>

        <section
          id="documents"
          className="mt-14 scroll-mt-24 border-t border-zinc-200 pt-10 dark:border-zinc-800"
        >
          <h2 className={heading}>Final presentation and report</h2>
          <ProjectDocuments />
          <p className={`mt-6 ${caption}`}>
            Images and recordings from the{' '}
            <a
              href="https://hilti-challenge.com/dataset-2022.html"
              className="underline underline-offset-4 hover:text-teal-600"
            >
              Hilti–Oxford dataset
            </a>{' '}
            (Zhang et al., 2023). I generated the trajectories, plots and
            replays from local runs.
          </p>
        </section>
      </article>
    </Container>
  )
}
