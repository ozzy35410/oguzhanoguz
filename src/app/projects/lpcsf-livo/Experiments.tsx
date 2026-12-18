'use client'

import Image from 'next/image'
import { useState } from 'react'

// Values in metres, ordered by replay offset. Slides 17, 21 and 24.
const recordings = [
  {
    id: 'exp18',
    label: 'Two flights',
    title: 'The biggest gain was in vertical motion',
    metric: 'Position RMSE',
    off: ['0.174', '0.151', '0.147', '0.201', '0.112'],
    on: ['0.116', '0.100', '0.106', '0.141', '0.101'],
    median: ['0.151', '0.106'],
    summary:
      'Position error fell at every start. On the first flight, median vertical motion error over one second fell from 8.2 to 3.1 cm. On the second it changed from 8.9 to 9.1 cm. Rotation error rose slightly across the recording.',
    reference:
      'I used the dense trajectory from 9 s onward because the reference jumps near 8 s.',
    clip: 'First start, normal speed. Watch the height error on the two flights. The video shows absolute errors, while the flight comparison uses one-second motion.',
  },
  {
    id: 'exp09',
    label: 'Close wall',
    title: 'The camera helped even though it went quiet at the wall',
    metric: 'Survey RMSE',
    off: ['>5', 'Stop', '>5', '>5', '>5'],
    on: ['0.829', '0.826', '0.810', '1.272', '0.696'],
    median: ['>5', '0.826'],
    summary:
      'With the camera off, four runs drifted by more than five metres and one stopped early. All five camera runs finished. Yet from 120 to 130 s, no keypoint received usable depth in any run. The camera contributed no updates during that interval.',
    reference:
      'I checked the device tip at 16 surveyed points. The baseline exceeded the 5 m failure threshold on every completed run.',
    clip: 'First start, 4× speed. Watch the match count at the wall, then compare the height estimates during the narrow descent.',
  },
  {
    id: 'exp16',
    label: 'Drift',
    title: 'A small change in start time reversed the outcome',
    metric: 'Position RMSE',
    off: ['0.853', '2.305', '0.621', '0.768', '0.780'],
    on: ['0.526', '1.120', '2.296', '0.745', '1.678'],
    median: ['0.780', '1.120'],
    summary:
      'The camera helped in three of five pairs, yet its median error was higher. During the same 6.6 seconds without visual updates, two camera runs drifted by 0.13 and 5.44 m. I suspect earlier updates changed the state and map entering the gap. The cause remains open.',
    reference:
      'I measured position error against the dense reference. The drift in the clip covers only the gap from 157.4 to 164.0 s.',
    clip: 'Two runs with the camera enabled, 2× speed. The starts differ by 0.2 s. The yellow band marks 66 consecutive scans without a visual update.',
  },
]

export function ReplayComparison() {
  const [selected, setSelected] = useState(recordings[0])
  return (
    <div className="mt-7">
      <div
        role="group"
        aria-label="Select a HILTI recording"
        className="grid grid-cols-3 gap-1 rounded-xl bg-zinc-100 p-1 dark:bg-zinc-800"
      >
        {recordings.map((recording) => (
          <button
            key={recording.id}
            type="button"
            aria-pressed={selected.id === recording.id}
            onClick={() => setSelected(recording)}
            className="flex flex-col items-center justify-center rounded-lg px-1 py-2 text-sm font-medium hover:text-zinc-900 aria-pressed:bg-white aria-pressed:text-teal-700 aria-pressed:shadow-sm sm:flex-row sm:gap-3 dark:hover:text-zinc-100 dark:aria-pressed:bg-zinc-700 dark:aria-pressed:text-teal-300"
          >
            <span className="font-mono text-xs">{recording.id}</span>
            {recording.label}
          </button>
        ))}
      </div>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-9">
        <figure className="min-w-0">
          <video
            key={selected.id}
            controls
            playsInline
            muted
            preload="none"
            aria-label={`Silent replay of ${selected.id}, ${selected.label}`}
            aria-describedby="clip-description"
            className="aspect-video w-full rounded-lg bg-zinc-950 ring-1 ring-zinc-200 dark:ring-zinc-700"
            poster={`/dd2414/${selected.id}.jpg`}
            src={`/dd2414/${selected.id}.mp4`}
          />
          <figcaption className="mt-3 text-sm leading-6">
            <span id="clip-description">{selected.clip}</span>{' '}
            <a
              href={`/dd2414/${selected.id}.mp4`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-teal-700 hover:underline dark:text-teal-400"
            >
              Open video ↗
            </a>
          </figcaption>
        </figure>
        <div aria-live="polite" aria-atomic="true">
          <h3 className="text-xl font-semibold tracking-tight text-zinc-800 dark:text-zinc-100">
            {selected.title}
          </h3>
          <p className="mt-2 text-sm leading-6">{selected.summary}</p>
          <table className="mt-5 w-full text-right text-sm tabular-nums">
            <caption className="mb-1 text-left text-xs font-medium">
              {selected.metric} in metres · Lower is better
            </caption>
            <thead className="text-zinc-800 dark:text-zinc-200">
              <tr className="border-b border-zinc-200 dark:border-zinc-700">
                <th scope="col" className="py-1 text-left">
                  Start
                </th>
                <th scope="col">Camera off</th>
                <th scope="col">Camera on</th>
              </tr>
            </thead>
            <tbody>
              {selected.off.map((off, i) => (
                <tr key={i}>
                  <th scope="row" className="py-0.5 text-left font-normal">
                    +{(i / 10).toFixed(1)} s
                  </th>
                  <td>{off}</td>
                  <td>{selected.on[i]}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t border-zinc-200 font-semibold text-zinc-800 dark:border-zinc-700 dark:text-zinc-100">
              <tr>
                <th scope="row" className="py-1 text-left">
                  Median
                </th>
                <td>{selected.median[0]}</td>
                <td>{selected.median[1]}</td>
              </tr>
            </tfoot>
          </table>
          <p className="mt-2 text-xs leading-5">{selected.reference}</p>
        </div>
      </div>
    </div>
  )
}

const documents = [
  {
    title: 'Final presentation',
    file: 'final-presentation',
    pages: 41,
    width: 1440,
    height: 811,
    details: 'PRO2 · 41 slides · 11 MB',
  },
  {
    title: 'Comparing four feature extractors',
    file: 'feature-extractors',
    pages: 12,
    width: 1296,
    height: 1833,
    details: 'PRO1 · 12 pages · 3.2 MB',
  },
]

// Load only the requested page. The original, searchable PDFs are linked above it.
function DocumentPreview({
  title,
  file,
  pages,
  width,
  height,
}: (typeof documents)[number]) {
  const [page, setPage] = useState(1)
  const label = `Page ${page} of ${pages}`
  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700">
      <div className="flex items-center justify-center gap-4 bg-zinc-50 py-2 text-sm dark:bg-zinc-800">
        <button
          type="button"
          className="py-1 hover:underline disabled:opacity-40"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>
        <select
          className="rounded border border-zinc-300 bg-white px-1 py-1 text-zinc-800 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100"
          aria-label={`Choose a page of ${title}`}
          value={page}
          onChange={(event) => setPage(Number(event.target.value))}
        >
          {Array.from({ length: pages }, (_, i) => (
            <option key={i} value={i + 1}>
              Page {i + 1} of {pages}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="py-1 hover:underline disabled:opacity-40"
          disabled={page === pages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
      <a
        href={`/dd2414/${file}.pdf#page=${page}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Image
          unoptimized
          src={`/dd2414/preview/${file}-${String(page).padStart(2, '0')}.jpg`}
          alt={`${title}, ${label}. Open this page in the PDF.`}
          width={width}
          height={height}
          className="w-full"
        />
      </a>
    </div>
  )
}

export function ProjectDocuments() {
  const [preview, setPreview] = useState<string | null>(null)
  return (
    <div className="mt-4 divide-y divide-zinc-200 dark:divide-zinc-800">
      {documents.map((document) => {
        const { title, file, details } = document
        const src = `/dd2414/${file}.pdf`
        const open = preview === file
        return (
          <div className="py-4" key={file}>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <div>
                <h3 className="font-semibold text-zinc-800 dark:text-zinc-100">
                  {title}
                </h3>
                <p className="text-sm">{details}</p>
              </div>
              <div className="flex flex-wrap gap-5 text-sm font-medium text-teal-700 dark:text-teal-400">
                <button
                  type="button"
                  className="hover:underline"
                  aria-expanded={open}
                  aria-controls={file}
                  onClick={() => setPreview(open ? null : file)}
                >
                  {open ? 'Close preview' : 'Preview'}
                </button>
                <a
                  className="hover:underline"
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open PDF ↗
                </a>
                <a className="hover:underline" href={src} download>
                  Download
                </a>
              </div>
            </div>
            <div id={file} hidden={!open} className="mt-4">
              {open && <DocumentPreview {...document} />}
            </div>
          </div>
        )
      })}
    </div>
  )
}
