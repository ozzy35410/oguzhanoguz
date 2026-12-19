'use client'

import Image from 'next/image'
import { useState } from 'react'

import { photos, steps, type Scores, type Step } from './examples'

const notes: Record<Step, string> = {
  1: 'One step lands close to the average of all plausible photos. It has the best flow PSNR, but fine texture looks smoothed.',
  2: 'After two steps the samples start to differ from one another, and PSNR already drops.',
  8: 'Texture comes back. Each new random start would place the details a little differently.',
  32: 'The most detail and the lowest PSNR. The curls, window bars and dimples look plausible, but they are not exactly where the camera saw them.',
}

const group = 'grid gap-1 rounded-xl bg-zinc-100 p-1 dark:bg-zinc-800'
const option =
  'rounded-lg px-2 py-2 text-sm font-medium hover:text-zinc-900 aria-pressed:bg-white aria-pressed:text-teal-700 aria-pressed:shadow-sm dark:hover:text-zinc-100 dark:aria-pressed:bg-zinc-700 dark:aria-pressed:text-teal-300'

function Tile({
  src,
  title,
  alt,
  scores,
}: {
  src: string
  title: string
  alt: string
  scores?: Scores
}) {
  return (
    <figure>
      <Image
        src={`/eq2445/examples/${src}.png`}
        width={128}
        height={128}
        unoptimized
        alt={alt}
        className="aspect-square w-full rounded-lg"
      />
      <figcaption className="mt-2 text-sm leading-5">
        <span className="font-semibold text-zinc-800 dark:text-zinc-100">
          {title}
        </span>
        {scores ? (
          <span className="block tabular-nums">
            {scores.psnr.toFixed(2)} dB
            <span className="block text-xs">
              LPIPS {scores.lpips.toFixed(3)} · DISTS {scores.dists.toFixed(3)}
            </span>
          </span>
        ) : (
          <span className="block">What we want back</span>
        )}
      </figcaption>
    </figure>
  )
}

export function Comparison() {
  const [photo, setPhoto] = useState(photos[0])
  const [step, setStep] = useState<Step>(32)
  const name = photo.label.toLowerCase()
  return (
    <div className="mt-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-sm font-medium" id="photo-label">
            Photo
          </p>
          <div
            role="group"
            aria-labelledby="photo-label"
            className={`${group} grid-cols-4`}
          >
            {photos.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === photo.id}
                onClick={() => setPhoto(item)}
                className={option}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium" id="step-label">
            Euler steps in the flow
          </p>
          <div
            role="group"
            aria-labelledby="step-label"
            className={`${group} grid-cols-4`}
          >
            {steps.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={item === step}
                onClick={() => setStep(item)}
                className={`${option} tabular-nums`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4">
        <Tile
          src={`${photo.id}-original`}
          title="Original"
          alt={`Original ${name} photo`}
        />
        <Tile
          src={`${photo.id}-noisy`}
          title="Noisy input"
          alt={`The ${name} photo with strong Gaussian noise`}
          scores={photo.noisy}
        />
        <Tile
          src={`${photo.id}-flow-${step}`}
          title={`Flow sample, ${step} ${step === 1 ? 'step' : 'steps'}`}
          alt={`The ${name} photo recovered by the flow model in ${step} Euler steps`}
          scores={photo.flow[step]}
        />
        <Tile
          src={`${photo.id}-direct`}
          title="Direct U-Net"
          alt={`The ${name} photo recovered by the direct U-Net in one call`}
          scores={photo.direct}
        />
      </div>
      <p aria-live="polite" className="mt-5 max-w-3xl leading-7">
        {notes[step]}
      </p>
      <p className="mt-2 text-sm leading-6">
        Saved outputs from the test set at noise level σ = 0.2, 128 × 128
        pixels. The flow starts near the noisy image. Higher PSNR is better;
        lower LPIPS and DISTS are better.
      </p>
    </div>
  )
}
