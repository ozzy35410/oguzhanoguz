import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { SimpleLayout } from '@/components/SimpleLayout'
import { dd2414 } from '@/lib/dd2414'
import { eq2445 } from '@/lib/eq2445'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Projects in image, video, speech and sensor processing from KTH, METU and internships.',
}

const featured: {
  title: string
  href: string
  label: string
  image: string
  alt: string
  description: string
  github?: string
}[] = [
  {
    title: dd2414.title,
    href: dd2414.href,
    label: `KTH DD2414 · ${dd2414.period}`,
    image: '/covers/lidar.jpg',
    alt: 'Fisheye view of a staircase with tracked visual features marked',
    description:
      'Added learned visual features to a LiDAR–inertial odometry system and tested when the camera reduces drift.',
    github: dd2414.github,
  },
  {
    title: eq2445.title,
    href: eq2445.href,
    label: `KTH EQ2445 · ${eq2445.period}`,
    image: '/covers/flow.jpg',
    alt: 'A noisy photo of a dog next to the photo recovered by a flow model',
    description:
      'Trained flow-matching models and a direct U-Net to recover noisy photographs, and compared how close each gets.',
    github: eq2445.github,
  },
  {
    title: 'Inside-Out Tracking Sensor Suite',
    href: '/projects/inside-out-tracking-sensor-suite',
    label: 'METU graduation project · 2024 – 2025',
    image: '/covers/tracking.jpg',
    alt: '3D model of the headset with its camera and sensor housings',
    description:
      'Built a VR headset prototype that tracks six-degree-of-freedom head motion with only its own camera and IMU.',
  },
]

type Project = {
  name: string
  slug: string
  description: string
  github?: string
}

// Newest first, within each section and across sections.
const sections: {
  title: string
  subtitle: string
  groups: {
    code: string
    name: string
    period: string
    projects: Project[]
  }[]
}[] = [
  {
    title: 'KTH coursework',
    subtitle: 'M.Sc. in Information and Network Engineering',
    groups: [
      {
        code: 'EQ2445',
        name: 'Project in Multimedia Processing and Analysis',
        period: eq2445.period,
        projects: [
          {
            name: eq2445.title,
            slug: 'image-generation-using-flow-matching',
            description:
              'Compared two flow-matching models with a direct U-Net on noisy photographs. The U-Net was closest pixel by pixel, while a single flow sample brought back more fine texture.',
            github: eq2445.github,
          },
        ],
      },
      {
        code: 'DD2414',
        name: 'Engineering Project in Robotics, Perception and Learning',
        period: dd2414.period,
        projects: [
          {
            name: dd2414.title,
            slug: 'lpcsf-livo',
            description:
              'Added visual features to FAST-LIO2 and tested the filter on eight HILTI recordings. The camera clearly reduced vertical error on one flight of a staircase and made little difference on the next.',
            github: dd2414.github,
          },
        ],
      },
      {
        code: 'EQ2341',
        name: 'Pattern Recognition and Machine Learning',
        period: 'Spring 2026',
        projects: [
          {
            name: 'Activity Recognition Using a Baum-Welch-Trained Hidden Markov Model',
            slug: 'activity-recognition-using-a-baum-welch-trained-hidden-markov-model',
            description:
              'Trained a three-state Gaussian HMM to recognize standing, walking, and running from phone accelerometer data. Viterbi decoding reached about 85% accuracy on the mixed test recording.',
          },
        ],
      },
      {
        code: 'EQ2401',
        name: 'Adaptive Signal Processing',
        period: 'Spring 2026',
        projects: [
          {
            name: 'Wiener Filtering for Speech Enhancement',
            slug: 'wiener-filtering-for-speech-enhancement',
            description:
              'Compared non-causal, FIR, and causal Wiener filters for speech enhancement using AR-based spectral estimates from one noisy recording. Stronger suppression also introduced more speech distortion.',
          },
          {
            name: 'Adaptive Line Enhancer for Tonal Disturbance Reduction',
            slug: 'adaptive-line-enhancer-for-tonal-disturbance-reduction',
            description:
              'Used an adaptive line enhancer to remove a periodic tone from speech and compared LMS, NLMS, and RLS filters. LMS and RLS gave the strongest tone reduction in this setup.',
          },
        ],
      },
      {
        code: 'EQ2321',
        name: 'Speech and Audio Processing',
        period: 'Spring 2026',
        projects: [
          {
            name: 'Speech Production and Models',
            slug: 'speech-production-and-models',
            description:
              'Analyzed speech bandwidth, voicing, pitch, LPC spectra, phonemes, and spectrograms, then used those results to build and refine an LPC vocoder.',
          },
          {
            name: 'Quantization and Speech Coding',
            slug: 'quantization-and-speech-coding',
            description:
              'Studied speech coding through scalar and parametric quantization, LSF vector quantization, PCM rate tests, and adaptive open-loop DPCM.',
          },
        ],
      },
      {
        code: 'EQ2330',
        name: 'Image and Video Processing',
        period: 'Fall 2025',
        projects: [
          {
            name: 'Image Enhancement and Restoration (Spatial and Frequency Domain)',
            slug: 'image-enhancement-and-restoration-spatial-and-frequency-domain',
            description:
              'Applied histogram equalization, mean and median filtering, and Wiener deblurring to degraded images, then compared the practical trade-offs of each method.',
          },
          {
            name: 'Image Compression: DCT vs FWT (5/3 Wavelets) and Rate-Distortion',
            slug: 'image-compression-dct-vs-fwt-5-3-wavelets-and-rate-distortion',
            description:
              'Compared 8x8 DCT and 5/3 wavelet coders over several quantization settings, using bitrate and PSNR to study their rate-distortion behavior.',
          },
          {
            name: 'Video Coding: Intra, Conditional Replenishment, Motion Compensation',
            slug: 'video-coding-intra-conditional-replenishment-motion-compensation',
            description:
              'Compared intra-only, conditional-replenishment, and motion-compensated video coders on QCIF sequences. Motion compensation gave the best rate-distortion performance.',
          },
        ],
      },
      {
        code: 'EQ2310',
        name: 'Digital Communications',
        period: 'Fall 2025',
        projects: [
          {
            name: 'Analysis and Simulation of a QPSK System',
            slug: 'analysis-and-simulation-of-a-qpsk-system',
            description:
              'Simulated a Gray-coded QPSK link with pulse shaping, matched filtering, training-based synchronization, and phase estimation, then compared BER results with theory.',
          },
        ],
      },
      {
        code: 'EQ1220',
        name: 'Signal Theory',
        period: 'Fall 2025',
        projects: [
          {
            name: 'Gaussian Models and Simple Systems in Gaussian Noise',
            slug: 'gaussian-models-and-simple-systems-in-gaussian-noise',
            description:
              'Worked through Gaussian estimation, bivariate distributions, periodograms, and noisy linear systems, checking the theoretical results against simulations.',
          },
          {
            name: 'Recovering a Permutation Key with a Linear FIR Equalizer and Decoding a Scrambled Color Image',
            slug: 'recovering-a-permutation-key-with-a-linear-fir-equalizer-and-decoding-a-scrambled-color-image',
            description:
              'Recovered an image-encryption permutation key from a noisy sequence using linear equalization, then successfully decoded a scrambled RGB image.',
          },
        ],
      },
    ],
  },
  {
    title: 'Internships',
    subtitle: 'Industry and research',
    groups: [
      {
        code: 'DEICO',
        name: 'Test Engineering Internship',
        period: 'Winter 2025',
        projects: [
          {
            name: 'Oscilloscope and Waveform Generator Control Interface and Test Application with C#',
            slug: 'oscilloscope-and-waveform-generator-control-interface-and-test-application-with-c',
            description:
              'Created a C# desktop application to control a Keysight MSOX3104T oscilloscope and 33500B waveform generator, including automated measurements and test routines.',
            github:
              'https://github.com/ozzy35410/Oscilloscope-and-Waveform-Generator-Control-Interface-and-Test-Application-with-Csharp',
          },
          {
            name: 'RS-232 Communication and Test Application with UPort1250',
            slug: 'rs-232-communication-and-test-application-with-uport1250',
            description:
              'Built a C# application for RS-232 communication through a UPort 1250 device, with connection checks and automated test procedures.',
            github:
              'https://github.com/ozzy35410/RSR-232-communication-and-test-application-with-UPort1250',
          },
        ],
      },
      {
        code: 'UMRAM',
        name: 'Undergraduate Research Internship',
        period: 'Summer 2024',
        projects: [
          {
            name: 'Jitter Analysis Framework for Sinusoidal Signals',
            slug: 'jitter-analysis-framework-for-sinusoidal-signals',
            description:
              'Created a MATLAB framework to estimate and compare jitter measures in sinusoidal signals, including zero-crossing timing analysis and simulation-based validation.',
          },
        ],
      },
    ],
  },
  {
    title: 'METU coursework',
    subtitle: 'B.Sc. in Electrical–Electronics Engineering',
    groups: [
      {
        code: 'Graduation project',
        name: '',
        period: 'Oct 2024 – May 2025',
        projects: [
          {
            name: 'Inside-Out Tracking Sensor Suite',
            slug: 'inside-out-tracking-sensor-suite',
            description:
              'Developed an inside-out tracking system for VR that uses onboard sensors to estimate six-degree-of-freedom head motion without external tracking hardware.',
          },
        ],
      },
      {
        code: 'EE435',
        name: 'Communications I',
        period: 'Fall 2024',
        projects: [
          {
            name: 'Signal Classification with Deep Learning',
            slug: 'signal-classification-with-deep-learning',
            description:
              'Trained a ResNet to classify five analog modulation types from simulated I/Q signals, then examined how SNR and carrier-frequency offset affect the results.',
          },
        ],
      },
      {
        code: 'EE430',
        name: 'Digital Signal Processing',
        period: 'Fall 2024',
        projects: [
          {
            name: 'Frequency-Hopping Spread Spectrum (FHSS) Transmitter and Receiver',
            slug: 'frequency-hopping-spread-spectrum-fhss-transmitter-and-receiver',
            description:
              'Built an FHSS transmitter and receiver that converts text to M-FSK signals, hops across predefined frequencies, and recovers the message through time-frequency analysis.',
          },
        ],
      },
      {
        code: 'EE314',
        name: 'Digital Electronics',
        period: 'Spring 2024',
        projects: [
          {
            name: 'FPGA Implementation of Isometric Shooter Game',
            slug: 'fpga-implementation-of-isometric-shooter-game',
            description:
              'Built an FPGA-based isometric shooter in Verilog, with VGA graphics, rotating player control, enemy movement, projectiles, scoring, and game-over logic.',
          },
        ],
      },
      {
        code: 'EE313',
        name: 'Analog Electronics Laboratory',
        period: 'Fall 2023',
        projects: [
          {
            name: 'Integrated Analog Micro-Air Conditioner',
            slug: 'integrated-analog-micro-air-conditioner',
            description:
              'Designed and tested an analog temperature-control circuit with an LM35 sensor, adjustable setpoint, heating and cooling control, and RGB status indication.',
          },
        ],
      },
    ],
  },
]

function GitHubLink({ href, project }: { href: string; project: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project} on GitHub`}
      className="relative z-10 text-sm font-medium text-zinc-500 hover:text-teal-600 dark:text-zinc-400 dark:hover:text-teal-400"
    >
      GitHub ↗
    </a>
  )
}

// The link covers its nearest positioned parent, so the whole card is clickable.
function CoverLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group-hover:text-teal-600 dark:group-hover:text-teal-400"
    >
      <span className="absolute inset-0" />
      {children}
    </Link>
  )
}

export default function Projects() {
  return (
    <SimpleLayout
      title="Projects"
      intro="What I have built and tested at KTH, at METU and during my internships, from images and speech to radio and sensor data. Newest first."
    >
      <section aria-labelledby="selected">
        <h2
          id="selected"
          className="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100"
        >
          Selected projects
        </h2>
        <ul role="list" className="mt-6 grid gap-x-8 gap-y-12 lg:grid-cols-3">
          {featured.map((project) => (
            <li key={project.href} className="group relative flex flex-col">
              <Image
                src={project.image}
                width={1000}
                height={625}
                alt={project.alt}
                priority
                sizes="(min-width: 1024px) 320px, 100vw"
                className="aspect-[8/5] w-full rounded-xl object-cover ring-1 ring-zinc-900/10 transition group-hover:opacity-90 dark:ring-white/10"
              />
              <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
                {project.label}
              </p>
              <h3 className="mt-1 text-lg font-semibold tracking-tight text-zinc-800 dark:text-zinc-100">
                <CoverLink href={project.href}>{project.title}</CoverLink>
              </h3>
              <p className="mt-2 mb-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {project.description}
              </p>
              {project.github && (
                <p className="mt-auto">
                  <GitHubLink href={project.github} project={project.title} />
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      {sections.map((section) => (
        <section key={section.title} className="mt-20">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
            {section.title}
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {section.subtitle}
          </p>
          <div className="mt-6 divide-y divide-zinc-200 border-t border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {section.groups.map((group) => (
              <div
                key={group.code}
                className="grid gap-x-8 gap-y-4 py-7 lg:grid-cols-[16rem_1fr]"
              >
                <div className="text-sm leading-6">
                  <h3 className="font-semibold text-zinc-800 dark:text-zinc-100">
                    <span className="text-teal-700 dark:text-teal-400">
                      {group.code}
                    </span>{' '}
                    {group.name}
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400">
                    {group.period}
                  </p>
                </div>
                <ul role="list" className="space-y-6">
                  {group.projects.map((project) => (
                    <li key={project.slug} className="group relative">
                      <h4 className="text-base font-semibold tracking-tight text-zinc-800 dark:text-zinc-100">
                        <CoverLink href={`/projects/${project.slug}`}>
                          {project.name}
                        </CoverLink>
                      </h4>
                      <p className="mt-1 max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                        {project.description}
                      </p>
                      {project.github && (
                        <p className="mt-1">
                          <GitHubLink
                            href={project.github}
                            project={project.name}
                          />
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
    </SimpleLayout>
  )
}
