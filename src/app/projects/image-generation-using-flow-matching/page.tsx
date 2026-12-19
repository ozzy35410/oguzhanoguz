import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { GitHubIcon } from '@/components/SocialIcons'
import { eq2445 } from '@/lib/eq2445'
import { Comparison } from './Comparison'

export const metadata: Metadata = {
  title: eq2445.title,
  description: eq2445.description,
}

const heading =
  'text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100'
const subheading = 'text-lg font-semibold text-zinc-800 dark:text-zinc-100'
const section =
  'mt-14 scroll-mt-24 border-t border-zinc-200 pt-10 dark:border-zinc-800'
const textLink = 'font-medium text-teal-700 hover:underline dark:text-teal-400'

const heroImages = [
  ['dog-original', 'Original', 'A black and white dog with curly ears'],
  ['dog-noisy', 'Noisy input', 'The same photo covered in noise'],
  ['dog-flow-32', 'Flow sample', 'The recovered dog with crisp curls'],
  ['dog-direct', 'Direct U-Net', 'The recovered dog with softer curls'],
]

const methods = [
  {
    name: 'M1 · Flow from noise',
    text: 'Starts from pure Gaussian noise and looks at the noisy photo at every step.',
  },
  {
    name: 'M2 · Flow from the photo',
    text: 'Starts from the noisy photo plus a little extra noise, so the rough structure is there from the beginning.',
  },
  {
    name: 'M3 · Direct U-Net',
    text: 'Predicts the correction in a single call. This is the simple baseline the flows have to beat.',
  },
]

// Test set, noise level 0.2, mean over three training seeds.
const results = [
  ['Noisy input', '–', '20.52', '0.277', '0.290'],
  ['M3, direct U-Net', '1', '30.94', '0.043', '0.116'],
  ['M2, average of 8 samples', '16', '30.75', '0.053', '0.135'],
  ['M1, average of 8 samples', '16', '30.64', '0.047', '0.122'],
  ['M2, one 32-step sample', '32', '28.14', '0.040', '0.121'],
  ['M1, one 32-step sample', '32', '28.36', '0.042', '0.128'],
]

const roundTrip = [
  ['original', 'Original', 'A church photo'],
  ['code', 'Its code', 'The flow code of the photo, which looks like noise'],
  ['steps-4', 'Back with 4 steps', 'A distorted reconstruction of the church'],
  [
    'steps-128',
    'Back with 128 steps',
    'A reconstruction that looks the same as the original',
  ],
]

export default function FlowMatchingProject() {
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
                KTH EQ2445
              </span>
              <span>{eq2445.period}</span>
              <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-800 dark:bg-green-900 dark:text-green-200">
                Completed
              </span>
            </p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-balance text-zinc-800 sm:text-5xl dark:text-zinc-100">
              How closely can flow matching recover a photograph?
            </h1>
            <p className="mt-5 leading-7">
              Under heavy noise you can still see the dog, but not the curls in
              its fur. A model can average every plausible answer and blur them,
              or pick one answer and risk putting them in the wrong place. We
              trained both kinds of model and measured how close each one gets
              to the original photo.
            </p>
            <dl className="mt-5 flex flex-wrap gap-x-9 gap-y-2 text-sm">
              <div>
                <dt>Project partner</dt>
                <dd className="font-semibold text-zinc-800 dark:text-zinc-100">
                  {eq2445.partner}
                </dd>
              </div>
              <div>
                <dt>Supervisor</dt>
                <dd className="font-semibold text-zinc-800 dark:text-zinc-100">
                  {eq2445.supervisor}
                </dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#compare">Compare the outputs</Button>
              <Button
                variant="secondary"
                href={eq2445.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon className="h-4 w-4 fill-current" /> Source code
              </Button>
              <a
                className={`self-center text-sm ${textLink}`}
                href="#documents"
              >
                Final report ↓
              </a>
            </div>
          </div>
          <figure>
            <div className="grid grid-cols-2 gap-3">
              {heroImages.map(([file, label, alt]) => (
                <div key={file}>
                  <Image
                    src={`/eq2445/examples/${file}.png`}
                    width={128}
                    height={128}
                    priority
                    unoptimized
                    alt={alt}
                    className="aspect-square w-full rounded-xl"
                  />
                  <p className="mt-1.5 text-sm font-medium">{label}</p>
                </div>
              ))}
            </div>
            <figcaption className="mt-3 text-sm leading-6">
              One photo from our test set. The flow sample has sharper curls,
              but the U-Net is closer to the original pixel by pixel: 30.68
              against 27.71 dB.
            </figcaption>
          </figure>
        </header>

        <section id="compare" className={section}>
          <h2 className={heading}>
            What changes when the flow takes more steps?
          </h2>
          <p className="mt-3 max-w-3xl leading-7">
            A flow model builds the image gradually by following a learned
            velocity field. We can choose how many steps it takes without
            training it again. Pick a photo, then move from 1 step to 32.
          </p>
          <Comparison />
        </section>

        <section className={section}>
          <h2 className={heading}>Three ways to undo the noise</h2>
          <p className="mt-3 max-w-3xl leading-7">
            All three models use the same U-Net with 7.5 million parameters, the
            same 12,994 training photos from Imagenette and the same 30,000
            updates. Only the starting point and the training target differ. We
            trained each one three times on an H100 at KTH.
          </p>
          <dl className="mt-7 grid gap-7 leading-7 lg:grid-cols-3 lg:gap-10">
            {methods.map(({ name, text }) => (
              <div key={name}>
                <dt className={subheading}>{name}</dt>
                <dd className="mt-2">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="results" className={section}>
          <h2 className={heading}>The simplest model had the highest PSNR</h2>
          <p className="mt-3 max-w-3xl leading-7">
            We fixed the settings on validation photos and then scored 200 test
            photos once. The direct U-Net won on PSNR at every noise level, with
            one network call. The best flow result, an average of eight M2
            samples, came within 0.2 dB but needed sixteen calls. The perceptual
            metrics did not agree with each other: LPIPS preferred a single
            32-step sample, DISTS preferred the U-Net.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-right text-xs leading-5 tabular-nums sm:text-sm">
              <caption className="mb-2 text-left text-sm">
                200 test photos at noise level σ = 0.2, mean of three trainings
              </caption>
              <thead className="border-y border-zinc-200 bg-zinc-50 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100">
                <tr>
                  <th scope="col" className="px-1 py-3 text-left sm:px-4">
                    Output
                  </th>
                  <th scope="col" className="px-1 sm:px-4">
                    Network calls
                  </th>
                  <th scope="col" className="px-1 sm:px-4">
                    PSNR (dB) ↑
                  </th>
                  <th scope="col" className="px-1 sm:px-4">
                    LPIPS ↓
                  </th>
                  <th scope="col" className="px-1 sm:px-4">
                    DISTS ↓
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 border-b border-zinc-200 dark:divide-zinc-800 dark:border-zinc-700">
                {results.map(([name, calls, psnr, lpips, dists]) => (
                  <tr key={name}>
                    <th
                      scope="row"
                      className="px-1 py-2.5 text-left font-semibold text-zinc-800 sm:px-4 dark:text-zinc-200"
                    >
                      {name}
                    </th>
                    <td className="px-1 sm:px-4">{calls}</td>
                    {[
                      [psnr, '30.94'],
                      [lpips, '0.040'],
                      [dists, '0.116'],
                    ].map(([value, best], i) => (
                      <td
                        key={i}
                        className={
                          value === best
                            ? 'bg-teal-50 px-1 font-semibold text-teal-900 sm:px-4 dark:bg-teal-950 dark:text-teal-200'
                            : 'px-1 sm:px-4'
                        }
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 grid gap-7 leading-7 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-3">
              <h3 className={subheading}>Why more steps lowered PSNR</h3>
              <p>
                We split the error into two parts: how far the average of many
                samples is from the photo, and how much the samples differ from
                each other. With more steps the first part hardly moved. The
                second part grew, because every sample chose its own details.
              </p>
              <p>
                For a perfect sampler, theory predicts twice the squared error
                of the best average. With an accurate solver we measured 2.04
                and 2.01 times the U-Net’s error for the two flows.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className={subheading}>Does a lower training loss help?</h3>
              <p>
                Yes, within one method. Across 21 versions of M1, a lower
                velocity loss almost always came with a higher PSNR (rank
                correlation −0.99). They came from five trainings with different
                data sizes, widths and seeds, so this is a strong pattern rather
                than proof of cause.
              </p>
            </div>
          </div>
        </section>

        <section className={section}>
          <h2 className={heading}>Can a photo survive a round trip?</h2>
          <p className="mt-3 max-w-3xl leading-7">
            A flow can also run backwards. With a separate model that sees no
            noisy photo, we turned each original into a code that looks like
            noise, then ran the flow forwards to get the photo back. Here more
            steps do help. With 128 midpoint steps each way, 72 of 100 photos
            came back identical at 8 bits per channel.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {roundTrip.map(([file, label, alt]) => (
              <figure key={file}>
                <Image
                  src={`/eq2445/round-trip/${file}.png`}
                  width={128}
                  height={128}
                  unoptimized
                  alt={alt}
                  className="aspect-square w-full rounded-lg"
                />
                <figcaption className="mt-2 text-sm font-medium">
                  {label}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-6">
            The same number of steps was used in both directions. This test
            measures the solver, not the quality of the model: an untrained
            network also passed it with a low error.
          </p>
          <p className="mt-6 max-w-3xl leading-7">
            We also rounded the codes to 4, 6 and 8 bits per value. When the
            decoder could see the noisy photo, a 6-bit code gave a better
            reconstruction than a 6-bit difference image at every noise level we
            tried. We did not measure compressed file sizes, so this is not yet
            a compression result.
          </p>
        </section>

        <section className={section}>
          <h2 className={heading}>Run it yourself</h2>
          <p className="mt-3 max-w-3xl leading-7">
            The{' '}
            <a
              className={textLink}
              href={eq2445.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub repository
            </a>{' '}
            has the code, the exact data split and every per-image measurement.
            One script downloads the photos, trains a model, scores it and puts
            your numbers next to ours.
          </p>
        </section>

        <section id="documents" className={section}>
          <h2 className={heading}>Final report</h2>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-zinc-200 py-4 dark:border-zinc-800">
            <div>
              <h3 className="font-semibold text-zinc-800 dark:text-zinc-100">
                Image Generation Using Flow Matching and Original Images
              </h3>
              <p className="text-sm">With Naicheng Jiang · 12 pages · 1.6 MB</p>
            </div>
            <div className="flex flex-wrap gap-5 text-sm">
              <a
                className={textLink}
                href="/eq2445/final-report.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open PDF ↗
              </a>
              <a className={textLink} href="/eq2445/final-report.pdf" download>
                Download
              </a>
            </div>
          </div>
          <p className="mt-6 text-sm leading-6">
            Photos from{' '}
            <a
              href="https://github.com/fastai/imagenette"
              className="underline underline-offset-4 hover:text-teal-600"
            >
              Imagenette
            </a>
            , a ten-class subset of ImageNet. All reconstructions come from our
            own models.
          </p>
        </section>
      </article>
    </Container>
  )
}
