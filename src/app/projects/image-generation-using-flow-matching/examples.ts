// Scores of the saved test outputs (sigma 0.2, training seed 2445), copied from the evaluation files.
export type Scores = { psnr: number; lpips: number; dists: number }

export const steps = [1, 2, 8, 32] as const
export type Step = (typeof steps)[number]

export const photos: {
  id: string
  label: string
  noisy: Scores
  direct: Scores
  flow: Record<Step, Scores>
}[] = [
  {
    id: 'dog',
    label: 'Dog',
    noisy: {
      psnr: 20.71,
      lpips: 0.343,
      dists: 0.332,
    },
    direct: {
      psnr: 30.68,
      lpips: 0.066,
      dists: 0.131,
    },
    flow: {
      '1': {
        psnr: 30.5,
        lpips: 0.067,
        dists: 0.133,
      },
      '2': {
        psnr: 29.79,
        lpips: 0.073,
        dists: 0.133,
      },
      '8': {
        psnr: 28.3,
        lpips: 0.053,
        dists: 0.132,
      },
      '32': {
        psnr: 27.71,
        lpips: 0.051,
        dists: 0.133,
      },
    },
  },
  {
    id: 'church',
    label: 'Church',
    noisy: {
      psnr: 20.27,
      lpips: 0.24,
      dists: 0.212,
    },
    direct: {
      psnr: 30.44,
      lpips: 0.051,
      dists: 0.121,
    },
    flow: {
      '1': {
        psnr: 30.26,
        lpips: 0.05,
        dists: 0.12,
      },
      '2': {
        psnr: 29.63,
        lpips: 0.051,
        dists: 0.118,
      },
      '8': {
        psnr: 28.23,
        lpips: 0.037,
        dists: 0.092,
      },
      '32': {
        psnr: 27.67,
        lpips: 0.033,
        dists: 0.09,
      },
    },
  },
  {
    id: 'pump',
    label: 'Fuel pump',
    noisy: {
      psnr: 20.38,
      lpips: 0.189,
      dists: 0.29,
    },
    direct: {
      psnr: 30.03,
      lpips: 0.025,
      dists: 0.094,
    },
    flow: {
      '1': {
        psnr: 29.72,
        lpips: 0.03,
        dists: 0.102,
      },
      '2': {
        psnr: 29.13,
        lpips: 0.032,
        dists: 0.111,
      },
      '8': {
        psnr: 27.74,
        lpips: 0.028,
        dists: 0.098,
      },
      '32': {
        psnr: 27.18,
        lpips: 0.029,
        dists: 0.095,
      },
    },
  },
  {
    id: 'ball',
    label: 'Golf ball',
    noisy: {
      psnr: 20.81,
      lpips: 0.214,
      dists: 0.284,
    },
    direct: {
      psnr: 31.81,
      lpips: 0.021,
      dists: 0.112,
    },
    flow: {
      '1': {
        psnr: 31.52,
        lpips: 0.021,
        dists: 0.127,
      },
      '2': {
        psnr: 30.85,
        lpips: 0.025,
        dists: 0.138,
      },
      '8': {
        psnr: 29.43,
        lpips: 0.021,
        dists: 0.125,
      },
      '32': {
        psnr: 28.86,
        lpips: 0.022,
        dists: 0.12,
      },
    },
  },
]
