import type { Result } from './results'

export function ResultsTable({ results }: { results: Result[] }) {
  return (
    <section
      id="results"
      className="mt-14 scroll-mt-24 border-t border-zinc-200 pt-10 dark:border-zinc-800"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
          Results across all eight recordings
        </h2>
        <a
          href="/dd2414/runs.csv"
          download="hilti-2022-runs.csv"
          className="text-sm font-medium text-teal-700 hover:underline dark:text-teal-400"
        >
          Download per-run results (CSV) ↓
        </a>
      </div>
      <p className="mt-3 max-w-3xl leading-7">
        The camera made the clearest difference on exp09. All five TRS runs
        finished below 1.3 m. With the camera off, four exceeded 5 m and one
        stopped early. On exp01 and exp07, the change was under 2 mm.
      </p>
      <div className="mt-6 overflow-x-auto">
        <table
          className="w-full text-right text-xs leading-5 tabular-nums sm:text-sm"
          aria-describedby="system-notes evaluation-notes"
        >
          <caption className="mb-2 text-left text-sm">
            Median RMSE in metres · Lower is better · Compare systems within
            each row
          </caption>
          <thead className="border-y border-zinc-200 bg-zinc-50 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100">
            <tr>
              <th scope="col" className="px-1 py-3 text-left sm:px-2 md:px-4">
                HILTI
              </th>
              <th scope="col" className="hidden text-left sm:table-cell">
                Metric
              </th>
              <th scope="col" className="hidden pr-2 sm:table-cell md:pr-4">
                Starts
              </th>
              <th scope="col" className="px-1 sm:px-2 md:px-4">
                K3
              </th>
              <th scope="col" className="px-1 sm:px-2 md:px-4">
                U6
              </th>
              <th
                scope="col"
                className="bg-teal-50 px-1 text-teal-900 sm:px-2 md:px-4 dark:bg-teal-950 dark:text-teal-200"
              >
                TRS
              </th>
              <th scope="col" className="px-1 sm:px-2 md:px-4">
                FAST-
                <wbr />
                LIVO2
                <span className="block text-xs font-normal text-zinc-600 dark:text-zinc-400">
                  Local run
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 border-b border-zinc-200 dark:divide-zinc-800 dark:border-zinc-700">
            {results.map(({ id, metric, starts, k3, u6, trs, fastLivo }) => (
              <tr
                key={id}
                className="hover:bg-zinc-50 dark:hover:bg-zinc-800/60"
              >
                <th
                  scope="row"
                  className="px-1 py-2.5 text-left font-semibold text-zinc-800 sm:px-2 md:px-4 dark:text-zinc-200"
                >
                  {id}
                  <span className="block text-[0.7rem] font-normal text-zinc-600 sm:hidden dark:text-zinc-400">
                    {metric} · {starts}
                  </span>
                </th>
                <td className="hidden text-left sm:table-cell">{metric}</td>
                <td className="hidden pr-2 sm:table-cell md:pr-4">{starts}</td>
                <td className="px-1 sm:px-2 md:px-4">
                  {k3.median}
                  {(id === 'exp03' || id === 'exp11') && <sup>*</sup>}
                </td>
                <td className="px-1 sm:px-2 md:px-4">{u6.median}</td>
                <td className="bg-teal-50 px-1 font-semibold text-teal-900 sm:px-2 md:px-4 dark:bg-teal-950 dark:text-teal-200">
                  {trs.median}
                </td>
                <td className="px-1 sm:px-2 md:px-4">
                  {fastLivo.median}
                  {id === 'exp16' && <sup>†</sup>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <dl
        id="system-notes"
        className="mt-5 grid gap-x-5 gap-y-3 border-b border-zinc-200 pb-5 text-sm leading-6 sm:grid-cols-[auto_1fr] dark:border-zinc-800"
      >
        <dt className="font-semibold text-zinc-800 dark:text-zinc-100">K3</dt>
        <dd className="-mt-3 sm:mt-0">
          My tuned FAST-LIO2 baseline uses LiDAR and IMU only.
        </dd>
        <dt className="font-semibold text-zinc-800 dark:text-zinc-100">U6</dt>
        <dd className="-mt-3 sm:mt-0">
          My earlier camera version adds visual features to K3. It compares
          each matched keypoint’s 3D position with its stored landmark at the
          LiDAR scan end time.
        </dd>
        <dt className="font-semibold text-teal-800 dark:text-teal-300">TRS</dt>
        <dd className="-mt-3 sm:mt-0">
          My final version projects each landmark into the image at the camera
          timestamp and measures the error in pixels. Landmarks stored when
          LiDAR geometry was weak receive less weight.
        </dd>
        <dt className="font-semibold text-zinc-800 dark:text-zinc-100">
          FAST-LIVO2
        </dt>
        <dd className="-mt-3 sm:mt-0">
          I ran the full system locally with its own HILTI settings and
          evaluated its trajectories using the same metrics as the other
          systems.
        </dd>
      </dl>
      <div
        id="evaluation-notes"
        className="mt-4 max-w-3xl space-y-2 text-sm leading-6"
      >
        <p>
          <strong>Survey</strong> measures error at surveyed control points
          using the device tip. <strong>APE</strong> measures absolute position
          error along the dense reference trajectory after rigid alignment. For
          exp18 I evaluated from 9 s onward. For exp01, exp07 and exp14, each
          value comes from a single run.
        </p>
        <p>
          <span className="sm:hidden">
            The number beside each metric gives the replay start count.{' '}
          </span>
          * K3 used repeats of the same start on exp03 (two runs) and exp11
          (five runs). The other systems used five different starts on both
          recordings.
        </p>
        <p>
          † Two FAST-LIVO2 runs stopped early on exp16. Ranking them last gives
          0.672 m across five attempts. The three completed runs alone had a
          median of 0.472 m.
        </p>
      </div>
    </section>
  )
}
