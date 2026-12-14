import { SimpleLayout } from '@/components/SimpleLayout'
import { DocumentViewer } from '@/components/DocumentViewer'

export default function Project() {
  return (
    <SimpleLayout
      title="Deep Learning for Joint Channel Estimation and Signal Detection in OFDM Systems"
      intro="EE436 Communications II • Spring 2025"
    >
      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">Project Overview</h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400">
            This project explored a deep learning receiver for joint channel estimation and signal detection in a QPSK-OFDM system. Working with Arda Denizci, I reproduced and studied the approach proposed by Ye et al., generating synthetic wireless channel data in MATLAB and training a neural network in Python with TensorFlow.
          </p>
          <p className="text-base text-zinc-600 dark:text-zinc-400">
            We evaluated bit error rate across signal-to-noise ratios and investigated reduced pilot availability, cyclic prefix removal, clipping noise, and differences between training and test channel conditions. The simulations used a WINNER II urban channel model.
          </p>
        </section>
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">Key Components</h2>
          <ul className="list-inside list-disc space-y-2 text-base text-zinc-600 dark:text-zinc-400">
            <li>QPSK-OFDM signal and synthetic dataset generation</li>
            <li>WINNER II wireless channel modeling in MATLAB</li>
            <li>Neural network training with Python and TensorFlow</li>
            <li>Bit error rate evaluation across SNR and channel conditions</li>
          </ul>
        </section>
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">Project Report</h2>
          <DocumentViewer src="/EE436_OFDM_Project_Report.pdf" title="EE436 OFDM Project Report" />
          <div className="mt-4 flex flex-wrap gap-4">
            <a href="/EE436_OFDM_Project_Report.pdf" target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">Open report in new tab</a>
            <a href="/EE436_OFDM_Project_Report.pdf" download className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">Download report</a>
          </div>
        </section>
      </div>
    </SimpleLayout>
  )
}
