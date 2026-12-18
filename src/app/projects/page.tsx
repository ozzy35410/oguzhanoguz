'use client'

import { useState } from 'react'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import { dd2414 } from '@/lib/dd2414'

// Chevron icon for collapsible sections
function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  )
}

const graduationProject = {
  name: 'Inside-Out Tracking Sensor Suite',
  period: 'Oct 2024 - May 2025',
  description: 'Developed an inside-out tracking system for VR that uses onboard sensors to estimate six-degree-of-freedom head motion without external tracking hardware.',
  course: 'Graduation Project',
  status: 'Completed'
}

const termProjects = [
  {
    name: 'Signal Classification with Deep Learning',
    period: 'Fall 2024',
    description: 'Trained a ResNet to classify five analog modulation types from simulated I/Q signals, then examined how SNR and carrier-frequency offset affect the results.',
    course: 'EE435 Communications I',
    status: 'Completed'
  },
  {
    name: 'Frequency-Hopping Spread Spectrum (FHSS) Transmitter and Receiver',
    period: 'Fall 2024',
    description: 'Built an FHSS transmitter and receiver that converts text to M-FSK signals, hops across predefined frequencies, and recovers the message through time-frequency analysis.',
    course: 'EE430 Digital Signal Processing',
    status: 'Completed'
  },
  {
    name: 'FPGA Implementation of Isometric Shooter Game',
    period: 'Spring 2024',
    description: 'Built an FPGA-based isometric shooter in Verilog, with VGA graphics, rotating player control, enemy movement, projectiles, scoring, and game-over logic.',
    course: 'EE314 Digital Electronics',
    status: 'Completed'
  },
  {
    name: 'Integrated Analog Micro-Air Conditioner',
    period: 'Fall 2023',
    description: 'Designed and tested an analog temperature-control circuit with an LM35 sensor, adjustable setpoint, heating and cooling control, and RGB status indication.',
    course: 'EE313 Analog Electronics Laboratory',
    status: 'Completed'
  }
]

const deicoProjects = [
  {
    name: 'Oscilloscope and Waveform Generator Control Interface and Test Application with C#',
    period: 'Winter 2025',
    description: 'Created a C# desktop application to control a Keysight MSOX3104T oscilloscope and 33500B waveform generator, including automated measurements and test routines.',
    company: 'Deico - Test Engineering Internship',
    status: 'Completed',
    github: 'https://github.com/ozzy35410/Oscilloscope-and-Waveform-Generator-Control-Interface-and-Test-Application-with-Csharp'
  },
  {
    name: 'RS-232 Communication and Test Application with UPort1250',
    period: 'Winter 2025',
    description: 'Built a C# application for RS-232 communication through a UPort 1250 device, with connection checks and automated test procedures.',
    company: 'Deico - Test Engineering Internship',
    status: 'Completed',
    github: 'https://github.com/ozzy35410/RSR-232-communication-and-test-application-with-UPort1250'
  }
]

const umramProjects = [
  {
    name: 'Jitter Analysis Framework for Sinusoidal Signals',
    period: 'Summer 2024',
    description: 'Created a MATLAB framework to estimate and compare jitter measures in sinusoidal signals, including zero-crossing timing analysis and simulation-based validation.',
    company: 'UMRAM - National Magnetic Resonance Research Center',
    status: 'Completed'
  }
]

const personalProjects = [
  {
    name: 'Oscilloscope & Waveform Generator Control Interface and Test Application',
    period: 'Jan 2025',
    description: 'Built a C# interface for instrument control, data acquisition, and automated tests with an oscilloscope and waveform generator.',
    course: 'Personal Project',
    status: 'Completed'
  }
]

const kthSignalTheoryProjects = [
  {
    name: 'Gaussian Models and Simple Systems in Gaussian Noise',
    period: 'Fall 2025',
    description: 'Worked through Gaussian estimation, bivariate distributions, periodograms, and noisy linear systems, checking the theoretical results against simulations.',
    course: 'EQ1220 Signal Theory',
    status: 'Completed'
  },
  {
    name: 'Recovering a Permutation Key with a Linear FIR Equalizer and Decoding a Scrambled Color Image',
    period: 'Fall 2025',
    description: 'Recovered an image-encryption permutation key from a noisy sequence using linear equalization, then successfully decoded a scrambled RGB image.',
    course: 'EQ1220 Signal Theory',
    status: 'Completed'
  }
]

const kthAdaptiveSignalProjects = [
  {
    name: 'Wiener Filtering for Speech Enhancement',
    period: 'Spring 2026',
    description: 'Compared non-causal, FIR, and causal Wiener filters for speech enhancement using AR-based spectral estimates from one noisy recording. Stronger suppression also introduced more speech distortion.',
    course: 'EQ2401 Adaptive Signal Processing',
    status: 'Completed'
  },
  {
    name: 'Adaptive Line Enhancer for Tonal Disturbance Reduction',
    period: 'Spring 2026',
    description: 'Used an adaptive line enhancer to remove a periodic tone from speech and compared LMS, NLMS, and RLS filters. LMS and RLS gave the strongest tone reduction in this setup.',
    course: 'EQ2401 Adaptive Signal Processing',
    status: 'Completed'
  }
]

const kthPatternRecognitionProjects = [
  {
    name: 'Activity Recognition Using a Baum-Welch-Trained Hidden Markov Model',
    period: 'Spring 2026',
    description: 'Trained a three-state Gaussian HMM to recognize standing, walking, and running from phone accelerometer data. Viterbi decoding reached about 85% accuracy on the mixed test recording.',
    course: 'EQ2341 Pattern Recognition and Machine Learning',
    status: 'Completed'
  }
]
const kthSpeechAudioProjects = [
  {
    name: 'Speech Production and Models',
    period: 'Spring 2026',
    description: 'Analyzed speech bandwidth, voicing, pitch, LPC spectra, phonemes, and spectrograms, then used those results to build and refine an LPC vocoder.',
    course: 'EQ2321 Speech and Audio Processing',
    status: 'Completed'
  },
  {
    name: 'Quantization and Speech Coding',
    period: 'Spring 2026',
    description: 'Studied speech coding through scalar and parametric quantization, LSF vector quantization, PCM rate tests, and adaptive open-loop DPCM.',
    course: 'EQ2321 Speech and Audio Processing',
    status: 'Completed'
  }
]

const kthDigitalCommunicationsProjects = [
  {
    name: 'Analysis and Simulation of a QPSK System',
    period: 'Fall 2025',
    description: 'Simulated a Gray-coded QPSK link with pulse shaping, matched filtering, training-based synchronization, and phase estimation, then compared BER results with theory.',
    course: 'EQ2310 Digital Communications',
    status: 'Completed'
  }
]
const kthImageVideoProjects = [
  {
    name: 'Image Enhancement and Restoration (Spatial and Frequency Domain)',
    period: 'Fall 2025',
    description: 'Applied histogram equalization, mean and median filtering, and Wiener deblurring to degraded images, then compared the practical trade-offs of each method.',
    course: 'EQ2330 Image and Video Processing',
    status: 'Completed'
  },
  {
    name: 'Image Compression: DCT vs FWT (5/3 Wavelets) and Rate-Distortion',
    period: 'Fall 2025',
    description: 'Compared 8x8 DCT and 5/3 wavelet coders over several quantization settings, using bitrate and PSNR to study their rate-distortion behavior.',
    course: 'EQ2330 Image and Video Processing',
    status: 'Completed'
  },
  {
    name: 'Video Coding: Intra, Conditional Replenishment, Motion Compensation',
    period: 'Fall 2025',
    description: 'Compared intra-only, conditional-replenishment, and motion-compensated video coders on QCIF sequences. Motion compensation gave the best rate-distortion performance.',
    course: 'EQ2330 Image and Video Processing',
    status: 'Completed'
  }
]

export default function Projects() {
  const [kthExpanded, setKthExpanded] = useState(false)
  const [kthImageGenerationExpanded, setKthImageGenerationExpanded] = useState(false)
  const [kthPatternRecognitionExpanded, setKthPatternRecognitionExpanded] = useState(false)
  const [kthAdaptiveExpanded, setKthAdaptiveExpanded] = useState(false)
  const [kthSpeechAudioExpanded, setKthSpeechAudioExpanded] = useState(false)
  const [kthSignalTheoryExpanded, setKthSignalTheoryExpanded] = useState(false)
  const [kthImageVideoExpanded, setKthImageVideoExpanded] = useState(false)
  const [kthDigitalCommunicationsExpanded, setKthDigitalCommunicationsExpanded] = useState(false)
  const [metuExpanded, setMetuExpanded] = useState(false)
  const [graduationExpanded, setGraduationExpanded] = useState(false)
  const [termExpanded, setTermExpanded] = useState(false)
  const [internshipExpanded, setInternshipExpanded] = useState(false)
  const [deicoExpanded, setDeicoExpanded] = useState(false)
  const [umramExpanded, setUmramExpanded] = useState(false)

  return (
    <SimpleLayout
      title="My Projects"
      intro="You can take a look at the projects I have done throughout my education and working life."
    >
      <div className="space-y-8">
        {/* Internship Projects Section */}
        <section>
          <button
            onClick={() => setInternshipExpanded(!internshipExpanded)}
            className="w-full flex items-center justify-between p-4 bg-white dark:bg-zinc-800 rounded-lg shadow-sm ring-1 ring-zinc-900/5 dark:ring-white/10 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors"
          >
            <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">
              Internship Projects
            </h2>
            <ChevronDownIcon 
              className={`h-6 w-6 text-zinc-500 transition-transform ${
                internshipExpanded ? 'rotate-180' : ''
              }`} 
            />
          </button>

          {internshipExpanded && (
            <div className="mt-6 space-y-6">
              {/* Deico Internship Button */}
              <div>
                <button
                  onClick={() => setDeicoExpanded(!deicoExpanded)}
                  className="w-full flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-700/50 transition-colors"
                >
                  <h3 className="text-xl font-semibold text-zinc-700 dark:text-zinc-200">
                    Deico - Test Engineering Internship
                  </h3>
                  <ChevronDownIcon 
                    className={`h-5 w-5 text-zinc-500 transition-transform ${
                      deicoExpanded ? 'rotate-180' : ''
                    }`} 
                  />
                </button>

                {deicoExpanded && (
                  <div className="mt-4">
                    <ul role="list" className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                      {deicoProjects.map((project) => (
                        <Card as="li" key={project.name}>
                          <div className="flex items-center gap-2 mb-2">
                            <Card.Link href={`/projects/${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '')}`}>
                              <h4 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
                                {project.name}
                              </h4>
                            </Card.Link>
                          </div>
                          <div className="mt-2">
                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                              {project.company} • {project.period}
                            </p>
                            <span className="inline-block px-2 py-1 text-xs rounded-full mt-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                              {project.status}
                            </span>
                          </div>
                          <div className="mt-4">
                            <Card.Description>{project.description}</Card.Description>
                          </div>
                          <div className="mt-4">
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                            >
                              <svg className="mr-1 h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                              </svg>
                              GitHub Repository
                            </a>
                          </div>
                        </Card>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* UMRAM Internship Button */}
              <div>
                <button
                  onClick={() => setUmramExpanded(!umramExpanded)}
                  className="w-full flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-700/50 transition-colors"
                >
                  <h3 className="text-xl font-semibold text-zinc-700 dark:text-zinc-200">
                    National Magnetic Resonance Research Center (UMRAM) - Undergraduate Research Internship
                  </h3>
                  <ChevronDownIcon 
                    className={`h-5 w-5 text-zinc-500 transition-transform ${
                      umramExpanded ? 'rotate-180' : ''
                    }`} 
                  />
                </button>

                {umramExpanded && (
                  <div className="mt-4">
                    <ul role="list" className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                      {umramProjects.map((project) => (
                        <Card as="li" key={project.name}>
                          <div className="flex items-center gap-2 mb-2">
                            <Card.Link href={`/projects/${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '')}`}>
                              <h4 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
                                {project.name}
                              </h4>
                            </Card.Link>
                          </div>
                          <div className="mt-2">
                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                              {project.company} • {project.period}
                            </p>
                            <span className="inline-block px-2 py-1 text-xs rounded-full mt-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                              {project.status}
                            </span>
                          </div>
                          <div className="mt-4">
                            <Card.Description>{project.description}</Card.Description>
                          </div>
                        </Card>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* KTH Projects Section */}
        <section>
          <button
            onClick={() => setKthExpanded(!kthExpanded)}
            className="w-full flex items-center justify-between p-4 bg-white dark:bg-zinc-800 rounded-lg shadow-sm ring-1 ring-zinc-900/5 dark:ring-white/10 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors"
          >
            <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">
              KTH Projects (M.Sc.)
            </h2>
            <ChevronDownIcon 
              className={`h-6 w-6 text-zinc-500 transition-transform ${
                kthExpanded ? 'rotate-180' : ''
              }`} 
            />
          </button>

          {kthExpanded && (
            <div className="mt-6 space-y-6">
              <details className="group/course">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-md bg-zinc-50 p-3 text-xl font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:bg-zinc-800/50 dark:text-zinc-200 dark:hover:bg-zinc-700/50 [&::-webkit-details-marker]:hidden">
                  DD2414 · Robot Perception and State Estimation
                  <ChevronDownIcon className="h-5 w-5 flex-none text-zinc-500 transition-transform group-open/course:rotate-180" />
                </summary>
                <Card as="article" className="mx-3 my-6 max-w-2xl">
                  <Card.Title as="h4" href={dd2414.href}>{dd2414.title}</Card.Title>
                  <div className="relative z-10 mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {dd2414.period}
                    <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800 dark:bg-green-900 dark:text-green-200">Completed</span>
                  </div>
                  <Card.Description>{dd2414.description}</Card.Description>
                  <Card.Cta>View project</Card.Cta>
                </Card>
              </details>
              <div>
                <button
                  type="button"
                  onClick={() => setKthImageGenerationExpanded(!kthImageGenerationExpanded)}
                  aria-expanded={kthImageGenerationExpanded}
                  className="w-full flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-700/50 transition-colors"
                >
                  <h3 className="text-left text-xl font-semibold text-zinc-700 dark:text-zinc-200">
                    EQ2445 Project in Multimedia Processing and Analysis
                  </h3>
                  <ChevronDownIcon className={`h-5 w-5 flex-none text-zinc-500 transition-transform ${kthImageGenerationExpanded ? 'rotate-180' : ''}`} />
                </button>
                {kthImageGenerationExpanded && (
                  <div className="mt-4">
                    <ul role="list" className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                      <Card as="li">
                        <div className="mb-2 flex items-center gap-2">
                          <Card.Link href="/projects/image-generation-using-flow-matching">
                            <h4 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">Image Generation Using Flow Matching</h4>
                          </Card.Link>
                        </div>
                        <div className="mt-2">
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">EQ2445 Project in Multimedia Processing and Analysis • November 2026 - Present</p>
                          <span className="mt-2 inline-block rounded-full bg-amber-100 px-2 py-1 text-xs text-amber-800 dark:bg-amber-900 dark:text-amber-200">In progress</span>
                        </div>
                        <div className="mt-4">
                          <Card.Description>Exploring flow matching for image-to-image generation and reconstruction, with image quality evaluated using PSNR, DISTS, and LPIPS.</Card.Description>
                        </div>
                      </Card>
                    </ul>
                  </div>
                )}
              </div>
              {/* EQ2341 Pattern Recognition and Machine Learning Course Button */}
              <div>
                <button
                  onClick={() => setKthPatternRecognitionExpanded(!kthPatternRecognitionExpanded)}
                  className="w-full flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-700/50 transition-colors"
                >
                  <h3 className="text-xl font-semibold text-zinc-700 dark:text-zinc-200">
                    EQ2341 Pattern Recognition and Machine Learning
                  </h3>
                  <ChevronDownIcon
                    className={`h-5 w-5 text-zinc-500 transition-transform ${
                      kthPatternRecognitionExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {kthPatternRecognitionExpanded && (
                  <div className="mt-4">
                    <ul role="list" className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                      {kthPatternRecognitionProjects.map((project) => (
                        <Card as="li" key={project.name}>
                          <div className="flex items-center gap-2 mb-2">
                            <Card.Link href={`/projects/${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '')}`}>
                              <h4 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
                                {project.name}
                              </h4>
                            </Card.Link>
                          </div>
                          <div className="mt-2">
                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                              {project.course} • {project.period}
                            </p>
                            <span className="inline-block px-2 py-1 text-xs rounded-full mt-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                              {project.status}
                            </span>
                          </div>
                          <div className="mt-4">
                            <Card.Description>{project.description}</Card.Description>
                          </div>
                        </Card>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              {/* EQ2401 Adaptive Signal Processing Course Button */}
              <div>
                <button
                  onClick={() => setKthAdaptiveExpanded(!kthAdaptiveExpanded)}
                  className="w-full flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-700/50 transition-colors"
                >
                  <h3 className="text-xl font-semibold text-zinc-700 dark:text-zinc-200">
                    EQ2401 Adaptive Signal Processing
                  </h3>
                  <ChevronDownIcon
                    className={`h-5 w-5 text-zinc-500 transition-transform ${
                      kthAdaptiveExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {kthAdaptiveExpanded && (
                  <div className="mt-4">
                    <ul role="list" className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                      {kthAdaptiveSignalProjects.map((project) => (
                        <Card as="li" key={project.name}>
                          <div className="flex items-center gap-2 mb-2">
                            <Card.Link href={`/projects/${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '')}`}>
                              <h4 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
                                {project.name}
                              </h4>
                            </Card.Link>
                          </div>
                          <div className="mt-2">
                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                              {project.course} • {project.period}
                            </p>
                            <span className="inline-block px-2 py-1 text-xs rounded-full mt-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                              {project.status}
                            </span>
                          </div>
                          {project.description && (
                            <div className="mt-4">
                              <Card.Description>{project.description}</Card.Description>
                            </div>
                          )}
                        </Card>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* EQ2321 Speech and Audio Processing Course Button */}
              <div>
                <button
                  onClick={() => setKthSpeechAudioExpanded(!kthSpeechAudioExpanded)}
                  className="w-full flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-700/50 transition-colors"
                >
                  <h3 className="text-xl font-semibold text-zinc-700 dark:text-zinc-200">
                    EQ2321 Speech and Audio Processing
                  </h3>
                  <ChevronDownIcon
                    className={`h-5 w-5 text-zinc-500 transition-transform ${
                      kthSpeechAudioExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {kthSpeechAudioExpanded && (
                  <div className="mt-4">
                    <ul role="list" className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                      {kthSpeechAudioProjects.map((project) => (
                        <Card as="li" key={project.name}>
                          <div className="flex items-center gap-2 mb-2">
                            <Card.Link href={`/projects/${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '')}`}>
                              <h4 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
                                {project.name}
                              </h4>
                            </Card.Link>
                          </div>
                          <div className="mt-2">
                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                              {project.course} • {project.period}
                            </p>
                            <span className="inline-block px-2 py-1 text-xs rounded-full mt-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                              {project.status}
                            </span>
                          </div>
                          {project.description && (
                            <div className="mt-4">
                              <Card.Description>{project.description}</Card.Description>
                            </div>
                          )}
                        </Card>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* EQ2330 Image and Video Processing Course Button */}
              <div>
                <button
                  onClick={() => setKthImageVideoExpanded(!kthImageVideoExpanded)}
                  className="w-full flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-700/50 transition-colors"
                >
                  <h3 className="text-xl font-semibold text-zinc-700 dark:text-zinc-200">
                    EQ2330 Image and Video Processing
                  </h3>
                  <ChevronDownIcon
                    className={`h-5 w-5 text-zinc-500 transition-transform ${
                      kthImageVideoExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {kthImageVideoExpanded && (
                  <div className="mt-4">
                    <ul role="list" className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                      {kthImageVideoProjects.map((project) => (
                        <Card as="li" key={project.name}>
                          <div className="flex items-center gap-2 mb-2">
                            <Card.Link href={`/projects/${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '')}`}>
                              <h4 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
                                {project.name}
                              </h4>
                            </Card.Link>
                          </div>
                          <div className="mt-2">
                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                              {project.course} • {project.period}
                            </p>
                            <span className="inline-block px-2 py-1 text-xs rounded-full mt-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                              {project.status}
                            </span>
                          </div>
                          {project.description && (
                            <div className="mt-4">
                              <Card.Description>{project.description}</Card.Description>
                            </div>
                          )}
                        </Card>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* EQ2310 Digital Communications Course Button */}
              <div>
                <button
                  onClick={() => setKthDigitalCommunicationsExpanded(!kthDigitalCommunicationsExpanded)}
                  className="w-full flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-700/50 transition-colors"
                >
                  <h3 className="text-xl font-semibold text-zinc-700 dark:text-zinc-200">
                    EQ2310 Digital Communications
                  </h3>
                  <ChevronDownIcon
                    className={`h-5 w-5 text-zinc-500 transition-transform ${
                      kthDigitalCommunicationsExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {kthDigitalCommunicationsExpanded && (
                  <div className="mt-4">
                    <ul role="list" className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                      {kthDigitalCommunicationsProjects.map((project) => (
                        <Card as="li" key={project.name}>
                          <div className="flex items-center gap-2 mb-2">
                            <Card.Link href={`/projects/${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '')}`}>
                              <h4 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
                                {project.name}
                              </h4>
                            </Card.Link>
                          </div>
                          <div className="mt-2">
                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                              {project.course} • {project.period}
                            </p>
                            <span className="inline-block px-2 py-1 text-xs rounded-full mt-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                              {project.status}
                            </span>
                          </div>
                          {project.description && (
                            <div className="mt-4">
                              <Card.Description>{project.description}</Card.Description>
                            </div>
                          )}
                        </Card>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* EQ1220 Signal Theory Course Button */}
              <div>
                <button
                  onClick={() => setKthSignalTheoryExpanded(!kthSignalTheoryExpanded)}
                  className="w-full flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-700/50 transition-colors"
                >
                  <h3 className="text-xl font-semibold text-zinc-700 dark:text-zinc-200">
                    EQ1220 Signal Theory
                  </h3>
                  <ChevronDownIcon
                    className={`h-5 w-5 text-zinc-500 transition-transform ${
                      kthSignalTheoryExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {kthSignalTheoryExpanded && (
                  <div className="mt-4">
                    <ul role="list" className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                      {kthSignalTheoryProjects.map((project) => (
                        <Card as="li" key={project.name}>
                          <div className="flex items-center gap-2 mb-2">
                            <Card.Link href={`/projects/${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '')}`}>
                              <h4 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
                                {project.name}
                              </h4>
                            </Card.Link>
                          </div>
                          <div className="mt-2">
                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                              {project.course} • {project.period}
                            </p>
                            <span className="inline-block px-2 py-1 text-xs rounded-full mt-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                              {project.status}
                            </span>
                          </div>
                          {project.description && (
                            <div className="mt-4">
                              <Card.Description>{project.description}</Card.Description>
                            </div>
                          )}
                        </Card>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* METU Projects Section */}
        <section>
          <button
            onClick={() => setMetuExpanded(!metuExpanded)}
            className="w-full flex items-center justify-between p-4 bg-white dark:bg-zinc-800 rounded-lg shadow-sm ring-1 ring-zinc-900/5 dark:ring-white/10 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors"
          >
            <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">
              METU Projects (B.Sc.)
            </h2>
            <ChevronDownIcon 
              className={`h-6 w-6 text-zinc-500 transition-transform ${
                metuExpanded ? 'rotate-180' : ''
              }`} 
            />
          </button>

          {metuExpanded && (
            <div className="mt-6 space-y-6">
              {/* Graduation Project Button */}
              <div>
                <button
                  onClick={() => setGraduationExpanded(!graduationExpanded)}
                  className="w-full flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-700/50 transition-colors"
                >
                  <h3 className="text-xl font-semibold text-zinc-700 dark:text-zinc-200">
                    Graduation Project
                  </h3>
                  <ChevronDownIcon 
                    className={`h-5 w-5 text-zinc-500 transition-transform ${
                      graduationExpanded ? 'rotate-180' : ''
                    }`} 
                  />
                </button>

                {graduationExpanded && (
                  <div className="mt-4">
                    <Card>
                      <Card.Link href={`/projects/${graduationProject.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '')}`}>
                        <h4 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
                          {graduationProject.name}
                        </h4>
                      </Card.Link>
                      <div className="mt-2">
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          {graduationProject.course} • {graduationProject.period}
                        </p>
                        <span className="inline-block px-2 py-1 text-xs rounded-full mt-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {graduationProject.status}
                        </span>
                      </div>
                      <div className="mt-4">
                        <Card.Description>{graduationProject.description}</Card.Description>
                      </div>
                    </Card>
                  </div>
                )}
              </div>

              {/* Term Projects Button */}
              <div>
                <button
                  onClick={() => setTermExpanded(!termExpanded)}
                  className="w-full flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-700/50 transition-colors"
                >
                  <h3 className="text-xl font-semibold text-zinc-700 dark:text-zinc-200">
                    Term Projects
                  </h3>
                  <ChevronDownIcon 
                    className={`h-5 w-5 text-zinc-500 transition-transform ${
                      termExpanded ? 'rotate-180' : ''
                    }`} 
                  />
                </button>

                {termExpanded && (
                  <div className="mt-4">
                    <ul role="list" className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                      {termProjects.map((project) => (
                        <Card as="li" key={project.name}>
                          <Card.Link href={`/projects/${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '')}`}>
                            <h4 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
                              {project.name}
                            </h4>
                          </Card.Link>
                          <div className="mt-2">
                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                              {project.course} • {project.period}
                            </p>
                            <span className="inline-block px-2 py-1 text-xs rounded-full mt-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                              {project.status}
                            </span>
                          </div>
                          <div className="mt-4">
                            <Card.Description>{project.description}</Card.Description>
                          </div>
                        </Card>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </SimpleLayout>
  )
}
