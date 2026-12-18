import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const systems = ['K3', 'U6', 'TRS', 'FAST-LIVO2'] as const
type System = (typeof systems)[number]
type Run = {
  recording: string
  metric: string
  system: System
  start: number
  score: number | null
}

// The published CSV has fixed, unquoted fields and one row per replay.
// Build the overview and the three video tables from the same measurements.
function loadRuns(): Run[] {
  const csv = readFileSync(
    join(process.cwd(), 'public/dd2414/runs.csv'),
    'utf8',
  )
  return csv
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => {
      const [recording, metric, system, start, , status, value] =
        line.split(',')
      if (
        !systems.includes(system as System) ||
        !['completed', 'stopped'].includes(status) ||
        (status === 'completed' && (!value || !Number.isFinite(Number(value))))
      ) {
        throw new Error(`Invalid HILTI result: ${line}`)
      }
      return {
        recording,
        metric,
        system: system as System,
        start: Number(start),
        score: status === 'stopped' ? null : Number(value),
      }
    })
}

function summarize(runs: Run[], system: System, digits: number) {
  const ordered = runs
    .filter((r) => r.system === system)
    .sort((a, b) => a.start - b.start)
  if (!ordered.length)
    throw new Error(`No ${system} runs for ${runs[0].recording}`)
  // Stopped attempts rank last. They never contribute a partial trajectory error.
  const ranked = ordered.map((r) => r.score ?? Infinity).sort((a, b) => a - b)
  const middle = Math.floor(ranked.length / 2)
  const median =
    ranked.length % 2
      ? ranked[middle]
      : (ranked[middle - 1] + ranked[middle]) / 2
  function display(score: number) {
    if (!Number.isFinite(score)) return 'Stop'
    if (system === 'K3' && runs[0].recording === 'exp09' && score > 5)
      return '>5'
    return score.toFixed(digits)
  }
  return {
    median: display(median),
    values: ordered.map((r) => (r.score === null ? 'Stop' : display(r.score))),
  }
}

export function getResults() {
  const runs = loadRuns()
  return Array.from(new Set(runs.map((r) => r.recording)), (id) => {
    const group = runs.filter((r) => r.recording === id)
    const starts = new Set(group.map((r) => r.start)).size
    const digits = starts === 1 ? 4 : 3
    return {
      id,
      metric: group[0].metric,
      starts,
      k3: summarize(group, 'K3', digits),
      u6: summarize(group, 'U6', digits),
      trs: summarize(group, 'TRS', digits),
      fastLivo: summarize(group, 'FAST-LIVO2', digits),
    }
  })
}

export type Result = ReturnType<typeof getResults>[number]
